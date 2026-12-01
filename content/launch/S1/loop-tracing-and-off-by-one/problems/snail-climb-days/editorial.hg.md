## Samasya

**Ek ghonghaa `h` metre gehre kuan ki tali se shuru karta hai. Har din wo `u` metre chadhta hai, aur har raat `d` metre fisalta hai, jahan `d < u`. Jis pal wo din me `h` tak pahunchta hai, wo bahar hai. Us din ka number chhapo jis din wo bahar nikalta hai.**

```text
Input:  10 4 2
Output: 4
```

Ye ek aisa loop sawaal hai jiske final program me koi loop hi nahi hai. Kahaani khud ek loop hai: din, raat, din, raat. Use chalane wala loop likhna aasaan hai aur us par bharosa karna bhi aasaan hai. Lekin kuan 10^18 metre gehra ho sakta hai, aur tab loop saalon tak chalega. Isliye hum wahi karte hain jo ye chapter sikhata hai: chhote cases par loop ko haath se trace karte hain, trace table ke numbers dekhte hain, aur pattern ko formula me badal dete hain. Raaste me hum is tarah ke sawaal ke sabse mashhoor off-by-one jaal se milte hain: aakhri din baaki dino jaisa nahi hota.

## Samasya samjho

**Input.** Ek line par 3 poore numbers: `h`, `u` aur `d`. Starter ne unhe pehle se 64-bit integers me padh liya hai.

- Ghonghaa kahan se shuru karta hai? **Height 0 se**, bilkul tali se, din 1 ki shuruaat me.
- Pehle kya hota hai, chadhna ya fisalna? **Chadhna.** Din 1 me chadhaai, phir raat 1 me fisalna, phir din 2 me chadhaai, aur aise hi aage.
- Wo bahar kab hai? **Jis pal kisi din ki chadhaai use `h` ya usse upar le jaaye.** Bilkul `h` tak pahunchna kaafi hai.
- Kya bahar nikalne ke baad wali raat wo fisalta hai? **Nahi.** Ek baar bahar, kahaani khatam.
- Kya `d` 0 ho sakta hai? **Haan.** Tab fisalna hota hi nahi, aur ghonghaa bas roz `u` chadhta hai.
- Kya `u`, `h` se bada ho sakta hai? **Haan.** Tab wo din 1 ko hi, kisi raat se pehle, bahar hai.
- Kya ghonghaa kabhi bahar na nikle, aisa ho sakta hai? **Nahi.** Kyunki `d < u`, har din aur raat milkar kam se kam 1 metre badhte hain.

**Output.** 1 poora number: din ka number. Din ke numbers 1 se shuru hote hain.

**Size.** `h` 10^18 tak ho sakta hai. Agar ghonghaa har din aur raat me sirf 1 metre badhe, to jawab 10^18 ke kareeb hai. Ye 2^31 - 1 se bahut aage hai, jo lagbhag 2.1 × 10^9 hai, isliye jawab ko C aur C++ me `long long`, Java me `long`, aur JavaScript me `BigInt` chahiye.

> **Note:** Kahaani ko usi kram me padho jisme wo hoti hai: chadho, check karo, fislo. Check chadhne aur fisalne ke beech me hai. Is sawaal ke zyadatar galat jawab check ko galat jagah rakhne se aate hain, ya ye bhoolne se ki aakhri din par bhi check hota hai.

## Hal tak pahuncho

Chalo loop se shuru karte hain, kyunki loop hi kahaani hai, aur us par bharosa kar sakte hain. Phir use trace karke pattern dhoondhte hain.

```text
height ← 0, day ← 0
REPEAT:
    day ← day + 1
    height ← height + u            (the climb)
    IF height >= h: the snail is out, stop
    height ← height - d            (the slip)
PRINT day
```

**Udaharan 1:** `10 4 2` → `4`

Ye rahi trace table. Har row ek din hai.

| Din | Subah | Chadhne ke baad | Bahar? | Fisalne ke baad |
|---|---|---|---|---|
| 1 | 0 | 4 | nahi | 2 |
| 2 | 2 | 6 | nahi | 4 |
| 3 | 4 | 8 | nahi | 6 |
| 4 | 6 | 10 | haan | kuch nahi |

Kyun ye example? Ye pehla sample hai, aur ye jaal ko saaf dikhata hai. Ghonghaa har din aur raat me 2 metre badhta hai. Jaldi me dimaag kehta hai "10 metre, 2 roz, to 5 din". Lekin din 4 ko wo 6 se shuru karta hai, 4 chadhta hai aur 10 chhoo leta hai. Use din 5 ki zaroorat hi nahi padti. Aakhri din poore 4 metre deta hai, 2 nahi.

**Udaharan 2:** `100 30 10` → `5`

| Din | Subah | Chadhne ke baad | Bahar? | Fisalne ke baad |
|---|---|---|---|---|
| 1 | 0 | 30 | nahi | 20 |
| 2 | 20 | 50 | nahi | 40 |
| 3 | 40 | 70 | nahi | 60 |
| 4 | 60 | 90 | nahi | 80 |
| 5 | 80 | 110 | haan | kuch nahi |

Kyun ye example? Yahan chadhaai `h` ke paar jaati hai: 110, 100 se zyada hai. Ye bhi "bahar" hai. Ye upar ki taraf round karna bhi dikhata hai: ghonghaa ko kisi din ki shuruaat 70 ya usse upar se karni hai, aur subah ki heights 0, 20, 40, 60, 80 hain. 70 ya usse upar wali pehli subah 80 hai, din 5 ki subah.

**Udaharan 3:** `5 5 4` → `1`

Kyun ye example? Chadhaai `u`, `h` ke barabar hai. Ghonghaa din 1 ko 5 tak pahunchta hai aur pehli raat se pehle bahar hai. Koi fisalna hai hi nahi. Jo bhi formula `h` ko roz ki badhat se divide karta hai, wo 5 / 1 = 5 din deta hai, jo bahut galat hai.

**Udaharan 4:** `13 4 2` → `6`

Kyun ye example? Ye ek aise case se 1 metre upar hai jo bilkul theek baith jaata hai. `12 4 2` ke liye subah ki heights 0, 2, 4, 6, 8 hain, aur din 5 ko ghonghaa 8 se 12 tak chadhta hai: din 5 ko bahar. `13 4 2` ke liye din 5 ko wo sirf 12 tak pahunchta hai, 10 tak fisalta hai, aur din 6 ko bahar nikalta hai. Neeche round karne wala formula yahan 5 deta hai. Input me aise chhote badlaav hi wo jagah hain jahan off-by-one bugs chhupte hain.

**Tables se observations.**

- Subah ki height har din utni hi badhti hai: `u - d`. Din `k` ki subah ghonghaa `(k - 1) × (u - d)` par hai.
- Ghonghaa din `k` ko bahar hai agar subah ki height plus chadhaai `h` tak pahunche: `(k - 1) × (u - d) + u >= h`.
- `u` ko doosri taraf le jao: `(k - 1) × (u - d) >= h - u`. Yaani subah ki height kam se kam `h - u` honi chahiye.
- Aakhri din se pehle ke poore din-raat ki ginti `k - 1` hai. Ye wo sabse chhota poora number hai jiske liye `(k - 1) × (u - d) >= h - u`. Wo hai `ceil((h - u) / (u - d))`.
- Isliye jawab hai `k = 1 + ceil((h - u) / (u - d))`, jab `u < h`. Jab `u >= h`, jawab seedha 1 hai.

Ise examples par check karo. `10 4 2` ke liye: 1 + ceil(6 / 2) = 1 + 3 = 4. `100 30 10` ke liye: 1 + ceil(70 / 20) = 1 + 4 = 5. `13 4 2` ke liye: 1 + ceil(9 / 2) = 1 + 5 = 6. Sab tables se milte hain.

> **Note:** Aakhri din ko ek alag tukda samjho. Aakhri ke alawa saare din "poore" din hain jo fisalne par khatam hote hain, aur har ek `u - d` badhata hai. Aakhri din "aadha" din hai jisme fisalna nahi, aur wo `u` badhata hai. Pehle poore din gino, phir aakhri din ke liye 1 jodo.

**Ise dekhne ka ek aur tareeka.** Socho kuan ki deewar par height `h - u` par chalk ki ek line kheechi hai. Jaise hi ghonghaa kisi din ki shuruaat us line par ya usse upar se kare, agli chadhaai use bahar le jaati hai. To asli sawaal ye hai: line tak pahunchne me kitne poore din aur raat lagte hain? Line `h - u` metre upar hai, aur har poora din aur raat `u - d` badhata hai. Ye seedha "itni doori kitne kadmon me" wala sawaal hai, jaise 6 metre kitne 2-metre kadmon me poore hote hain. Jawab 3 hai, aur ghonghaa agle din, din 4 ko, bahar nikalta hai.

**Poore numbers se upar round karna.** `ceil(a / b)` ka matlab hai "divide karo aur upar round karo". Poore numbers aur `b > 0` ke saath ise `(a + b - 1) / b` likh sakte ho, normal integer division se. Try karo: `(6 + 2 - 1) / 2` = 7 / 2 = 3, aur `(70 + 20 - 1) / 20` = 89 / 20 = 4. `b - 1` jodna kisi bhi bache hue hisse ko agle poore number ke paar dhakel deta hai, lekin exact multiple ko kabhi paar nahi dhakelta. Yahan floating-point `ceil` mat lo. Ek `double` me lagbhag 15 se 16 sahi digits hote hain, aur `h` me 19 digits ho sakte hain, isliye result 1 se galat ho sakta hai.

**Kya ye overflow ho sakta hai?** Sabse badi value jo hum banate hain wo `h - u + (u - d) - 1` hai, jo `h + u` se kam hai, yaani 10^18 + 10^9 se kam. Signed 64-bit integer lagbhag 9.2 × 10^18 tak rakh leta hai. Ye aaram se fit hota hai.

### Brute force

Brute force is section ki shuruaat wala loop hai: har din aur raat ko chalao.

```text
height ← 0, day ← 0
out ← false
WHILE NOT out:
    day ← day + 1
    height ← height + u
    IF height >= h: out ← true
    ELSE: height ← height - d
PRINT day
```

Ye har input ke liye sahi hai, aur chhote kuon par formula check karne ka sabse achha tareeka hai. Lekin ye har din ke liye 1 round karta hai. `h` = 10^18 aur har din-raat 1 metre ki badhat ke liye ye lagbhag 10^18 rounds hain. Computer ek second me lagbhag 10^9 simple rounds karta hai, isliye isme lagbhag 10^9 seconds lagenge, 30 saal se zyada. Judge ise 1 ya 2 second baad Time Limit Exceeded ke saath rok deta hai.

### Optimal

Observations wala formula lo. Ye `h` kitna bhi bada ho, tay ginti ke steps karta hai.

```text
READ h, u, d
IF u >= h:
    days ← 1
ELSE:
    rest ← h - u
    step ← u - d
    more ← (rest + step - 1) div step
    days ← 1 + more
PRINT days
```

**Ek galat mod: `ceil(h / (u - d))`.** Zyadatar log sabse pehle yahi sochte hain: "ghonghaa roz `u - d` badhta hai, to gehraai ko badhat se divide kar do". Ye har din ko poora din maanta hai jo fisalne par khatam hota hai, aakhri din ko bhi. Aakhri din ghonghaa fisalta nahi, isliye wo poora `u` badhta hai, `u - d` nahi. `10 4 2` ke liye ye ceil(10 / 2) = 5 deta hai, lekin table din 4 dikhati hai. `5 5 4` ke liye ye 5 deta hai, lekin jawab 1 hai. Kabhi kabhi ye kismat se sahi hota hai, jaise `100 30 10`, jahan dono 5 dete hain. Isiliye ek sample kaafi nahi hai.

**Ek aur galat mod: neeche round karna.** Seedhe integer division ke saath `1 + (h - u) / (u - d)` neeche round karta hai. Agar ghonghaa ko `h - u` tak pahunchne ke liye 3.5 poore din chahiye, to asal me 4 chahiye: din ka ek hissa use aakhri hissa upar nahi utha sakta. `100 30 10` ke liye seedha division 1 + 3 = 4 deta hai, lekin table din 5 dikhati hai.

**Teesra galat mod: `int` jawab.** Ho sakta hai tum `h` ko `long long` me padho aur phir bhi jawab `int` me rakho. `3000000000 1000 999` ke liye jawab 2999999001 hai, jo 2^31 - 1 se zyada hai. `int` uska sirf ek hissa rakhta hai, aur ek ajeeb number chhapta hai. Har variable jo gehraai ya din ki ginti rakhta hai, 64-bit hona chahiye.

> **Note:** Kisi formula par bharosa karne se pehle use kai chhote inputs par loop se milao. Brute dheema hai lekin imaandaar hai. Agar dono kabhi alag hon, to us input ko table me haath se trace karo, aur galat wala khud saamne aa jaata hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `u >= h` wala case sabse pehle sambhala hai, jawab 1 ke saath?
- Kya poore din ki badhat `u - d` hai, `u` nahi?
- Kya tum aakhri chadhaai pehle ghatate ho, taaki `h - u` ko divide karo, `h` ko nahi?
- Kya division upar round hota hai, `(rest + step - 1) / step` se?
- Kya tum aakhri din ke liye 1 jodte ho?
- Kya `h`, jawab aur beech ki har value 64-bit hai (`long long`, `long`, `BigInt`)?
- Kya kahin bhi koi `double` ya floating-point `ceil` nahi hai?

[[code-tabs]]

Python tab ko kuch khaas nahi chahiye, kyunki Python ke poore numbers ki koi size limit nahi hai. JavaScript tab 3 values ko `BigInt` ki tarah padhta hai. Normal JavaScript number sirf 2^53 - 1 tak, lagbhag 9 × 10^15 tak, exact hai, aur `h` 10^18 ho sakta hai. `BigInt` ke saath division `/` fraction phenk deta hai, bilkul C ke integer division ki tarah, isliye wahi `(rest + step - 1) / step` trick kaam karti hai. `BigInt` wale number 1 ke liye `1n` likho.

## Jaancho aur seekho

Chalo pehle sample `10 4 2` par formula ka dry run karte hain.

[[visual:snail-formula-dry-run]]

| Step | Value | Matlab |
|---|---|---|
| `u >= h`? | 4 >= 10: nahi | din 1 kaafi nahi |
| `rest` | 10 - 4 = 6 | aakhri din ke liye zaroori subah ki height |
| `step` | 4 - 2 = 2 | ek poore din aur raat ki badhat |
| `more` | (6 + 2 - 1) / 2 = 3 | 6 tak pahunchne ke poore din |
| `days` | 1 + 3 = 4 | poore din plus aakhri din |

Formula 4 deta hai, wahi jo Udaharan 1 ki din-ba-din table me tha. Wahan subah ki heights 0, 2, 4 aur 6 thi: 6 tak pahunchne me 3 poore din lage, aur din 4 aakhri din tha.

**Khud kaise test karo.** Brute aur formula ko saath saath har gehraai 1 se 30 tak chalao, kuch pairs ke liye jaise `u` = 4, `d` = 2 aur `u` = 7, `d` = 0. Ye sirf kuch sau chhote runs hain, aur un par brute turant chalta hai. Agar 2 programs sab par maante hain, un gehraaiyon samet jahan `h - u`, `u - d` ka exact multiple hai aur unke theek upar wali gehraaiyon samet, to tum 10^18 par bhi formula par bharosa kar sakte ho.

**Time complexity (samay) kya hai?** O(1): ek comparison, 2 subtractions, ek division aur ek addition, `h` kitna bhi bada ho. Brute O(answer) hai, aur jawab 10^18 ke kareeb ho sakta hai.

**Space complexity kya hai?** O(1): kuch 64-bit numbers.

**Dilchasp observations.**

- Formula `(rest + step - 1) / step` wahi upar round karne ki trick hai jo buses ya dabbe ginne me lagti hai: agar ek bus me 45 log aate hain, to 100 logon ko `(100 + 45 - 1) / 45` = 3 buses chahiye.
- Jab `d` 0 hai, formula `1 + ceil((h - u) / u)` ban jaata hai, jo `ceil(h / u)` ke barabar hai. Bina fisalne ke koi jaal nahi, aur seedha idea sahi hai.
- Jawab sirf kuch khaas gehraaiyon par badalta hai. `u` = 4 aur `d` = 2 ke liye, 9 aur 10 gehre kuon dono me 4 din lagte hain, aur 11 aur 12 dono me 5 din. Har naya din `u - d` metre ki pahunch jodta hai.
- Table ki 3 ya 4 rows trace karna pattern dekhne ke liye kaafi tha. Pehle algebra ki zaroorat nahi thi. Table ne formula diya, aur formula ne sirf wahi likha jo table ne dikhaya.

**Aam galtiyan.**

- `h` ko `u - d` se divide karna aur bhool jaana ki aakhri din fisalna nahi hota.
- Upar ki jagah neeche round karna.
- `u >= h` wala case bhool jaana. Tab `h - u` 0 ya usse kam hai, aur formula galat number de sakta hai, 1 se neeche wala bhi.
- Jawab ke liye, ya `h` ke liye, `int` lena.
- `Math.ceil` ya `double` lena, jo 19-digit number ke aakhri digits kho sakta hai.
- Din-ba-din wala loop rakhna aur umeed karna ki wo kaafi tez hoga.

> **Note:** Jab loop bahut dheema ho, to use phenko mat. Use brute ki tarah rakho, chhote inputs par apna formula check karne ke liye use karo, aur tabhi bade inputs par formula par bharosa karo.

**Related problems.** `fix-the-average-loop` me ek aisa loop trace karna hai jo 1 round kam chalta hai, aur exact line theek karni hai. `bus-peak-load` me bhi har round ke andar sahi kram chahiye: wahan log pehle utarte hain phir doosre chadhte hain, aur kram jawab badal deta hai.

**Interview follow-up.** Maan lo ghonghaa thak jaata hai: har din wo pichhle din se 1 metre kam chadhta hai. Ab badhat har din ek jaisi nahi, isliye seedha formula toot jaata hai. Poochho: kya ghonghaa ab bhi hamesha bahar nikalta hai? Agar uski chadhaai `d` se neeche gir jaaye to? Aise case me tum wapas trace table par jaate ho, naya pattern dhoondhte ho, aur shayad phir loop likhte ho, is baar aisa loop jo tez hai kyunki dino ki ginti chhoti hai.

**Kuch din table me trace karo, aakhri din ko alag tukda samjho, `(a + b - 1) / b` se upar round karo, aur har value 64 bits me rakho.**
