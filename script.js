/* 技能條動畫 */
window.addEventListener("scroll", () => {
    document.querySelectorAll(".skill-value").forEach(bar => {
        const rect = bar.getBoundingClientRect().top;
        if(rect < window.innerHeight - 50){
            bar.style.width = bar.dataset.percent + "%";
        }
    });
});

/* 課外活動圖片滑動與文字 */
let actIndex = [0,1,2,3,4];
let actTexts = [
  ["第一張照片為新生茶會，我擔任組長，負責讓學弟妹更了解學生會運作模式，並讓他們更熟悉學生會的業務，帶領破冰遊戲讓他們可以更自在。",
    "第二張圖片同為新生茶會，這場茶會有約50人參加，滿意度達90%!",
    "第三張是部門幹部合照，我是行政秘書部部長，旁邊是次長。我們兩個一起合作，教導新部員業務內容。",
    "第四張是學生會幹部合照！裝可愛版",
    "第五張也是學生會幹部合照~正經黑西裝34屆!!"],
  ["第一張是我在返服中最正常的照片了，其他張都看起來很狼狽，因為是隊輔組的需要一直對小朋友提供情緒價值。",
    "第二張我在帶領小朋友一起唸對呼，隊輔喊的最認真了，小朋友們超可愛的！",
    "第三張是我在雄屏辦的第一場活動！學長姐們給我們的考驗，這場活動也是順利結束~",
    "第四張是新生茶會，已經正式當幹部了，學弟妹們很熱情！",
    "第五張是上學期的期初社大，每個人都有到場~是第一個全部人都有到場的活動~"],
  ["第一張是女核心同工們！大家當天穿粉白色跟母親節很適配。",
    "第二張是全部的核心同工們！",
    "第三張是我們在練習合唱彩排，很多契友來幫忙！真的很感謝大家~",
    "第四張是獻詩的照片，因為是副協所以站在很中間！",
    "第五張是大合照！有很多參賽隊伍這裡超過100人吧，還有評審老師們。缺誰這個比賽都沒辦法順利進行啊！"],
  ["這個比賽是要做探測車，探測火星坑坑洞洞的地形，比賽場地也有模擬地形的模型。這是我們組的車。",
    "另外一面：前面有紅外線探測儀，可以探測距離以便閃躲。",
    "每個人都有名牌！兩天的活動都要帶著它，不然沒辦法自由進出。",
    "第我們組在討論ppt內容，成員涵蓋各學院，大家的想法都很不一樣。",
    "唯一一張完整正面合照！"],
  ["在岸邊的我超級緊張，每個人看起來都很強，甚至還有泳隊的。",
    "我比了自由式跟仰式，自由式初賽發揮的筆記好，因為是第一趟，後面游到仰式複賽已經是第四趟了，沒有力氣了…",
    "仰式第一趟也沒有甚麼問題！非常開心兩項都有進到決賽。",
    "仰式最後拿到了第五名！對我而言真的是很大的鼓勵，明年會再來比的。",
    "自由式也有第七名喔！！"],
];

function updateActText(n){
    const p = document.getElementById("act-text"+n);
    p.style.opacity = 0;
    setTimeout(()=>{p.innerText = actTexts[n][actIndex[n]]; p.style.opacity =1;}, 250);
}

function nextPic(n){
    const slider = document.getElementById("act-slider"+n);
    actIndex[n] = (actIndex[n]+1)%5; // 5 張圖
    slider.style.transform = `translateX(-${actIndex[n]*100}%)`;
    updateActText(n);
}

function prevPic(n){
    const slider = document.getElementById("act-slider"+n);
    actIndex[n] = (actIndex[n]-1+5)%5; // 5 張圖
    slider.style.transform = `translateX(-${actIndex[n]*100}%)`;
    updateActText(n);
}

/* 工作經驗圖片滑動與文字 */
let workIndex = [0, 0];  // 每個 slider 的目前索引
let workTexts = [
  ["我在高中畢業後第一份正職工作：擔任夏令營老師。我非常喜歡小朋友也很擅長領導小朋友。",
    "我除了是夏令營帶班老師外，我同時是科學課程的老師，",
    "小朋友的理解能力比較差，加上有很多年齡段的小朋友，每次準備課程都要想很久，每個禮拜有兩堂課，這兩個月總共想了20個課程。",
    "為了加深小朋友們的科學知識，我在課堂準備裡自製了學習單，讓他們可以為自己的學習紀錄，也可以加深印象。",
    "這段工作經驗讓我耐心增加，也更懂得怎麼跟不同階段的小朋友溝通，我們班甚至有外國小朋友，我都用英文跟他們溝通，還提升了英文能力。"],
  ["我在2024年6月考取游泳教練證，開始了我的游泳教學之路。",
    "我在2024年同時是YMCA老師也同時是游泳教練。剛開始教課我非常緊張但到2025的暑假我已經如魚得水了。", 
    "2025的暑假我教導超過20位學生，並且收到了學生家長的正面回饋，很多家長希望我明年暑假再繼續。",
    "有證照不夠也要夠會教。有自己的教學口碑才是最重要的！"]
];

// 文字淡入淡出更新
function updateWorkText(n){
    const p = document.getElementById("work-text" + n);
    p.style.opacity = 0;

    setTimeout(()=>{
        p.innerText = workTexts[n][workIndex[n]];
        p.style.opacity = 1;
    }, 250);
}

function nextWork(n){
    const slider = document.getElementById("work-slider" + n);
    const total = slider.children.length;

    workIndex[n] = (workIndex[n] + 1) % total;
    slider.style.transform = `translateX(-${workIndex[n] * 100}%)`;
    updateWorkText(n);
}

function prevWork(n){
    const slider = document.getElementById("work-slider" + n);
    const total = slider.children.length;

    workIndex[n] = (workIndex[n] - 1 + total) % total;
    slider.style.transform = `translateX(-${workIndex[n] * 100}%)`;
    updateWorkText(n);
}

