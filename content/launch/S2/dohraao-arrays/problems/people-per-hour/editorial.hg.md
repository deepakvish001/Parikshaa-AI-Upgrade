## Samasya

**Hume museum ke `n` visitors milte hain. Har ek ghante `s` me andar aaya aur ghante `e` me bahar gaya, aur `s` se `e` tak ke har ghante me andar hai, dono shaamil. Print karna hai ki 24 ghanton me se har ghante me kitne log andar the, sabse vyast ghanta (barabari par sabse chhota), aur kitne ghanton me koi nahi tha.**

```text
Input          Output
4              0 0 0 0 0 0 0 0 0 1 2 2 2 1 1 0 0 0 0 0 1 1 0 0
9 12           10
10 10          16
11 14
20 21
```

Ghante 10, 11 aur 12 me se har ek me 2 log hain, isliye sabse vyast ghanta unme sabse chhota, 10, hai. Sirf 8 ghanton me koi andar hai, isliye `24 - 8 = 16` ghante khaali hain.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Ye ek kahani hai jisme teen sawaal chhupe hain. Kahani ko code me badalne ka matlab hai wo ek dhaancha dhoondhna jo teeno ka jawab de.

Chalo statement ko uske **key parts** me todte hain:

- Din me theek **24 ghante** hain, **0 se 23** tak numbered. Ye ek chhoti, tay range hai.
- Visitor `s e` **`s` se `e` tak ke har ghante me andar hai, dono shaamil**. Ye zaroori hai: `9 11` matlab ghante 9, 10 **aur 11**, aur `14 14` matlab ghanta 14.
- **Jawab 1:** 24 numbers, ghante 0, 1, ..., 23 me andar log.
- **Jawab 2:** sabse vyast ghanta. **Barabari** par **sabse chhota** ghanta.
- **Jawab 3:** **24** me se kitne ghanton me koi nahi tha. Saare gine jaate hain, pehle visitor se pehle wale aur aakhri ke baad wale bhi.
- `n` `10^5` ho sakta hai, aur har visitor zyada se zyada 24 ghante gherta hai.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain. Teen sawaal, teen chhote helper functions, sab ek hi array padhte hain:

```cpp
vector<int> hourCounts(const vector<int>& starts, const vector<int>& ends);  // 24 boxes
int busiestHour(const vector<int>& cnt);                                    // max with index
int emptyHours(const vector<int>& cnt);                                     // count zeros

int main() {
    // read n, then n pairs s e
    // cnt = hourCounts(...)
    // print cnt on one line, then busiestHour(cnt), then emptyHours(cnt)
    return 0;
}
```

Bodies abhi nahi hain, par ye dikh raha hai ki poori samasya 24 boxes ke ek array par tiki hai.

### Visitors ke baare me sawaal

- Kya koi visitor na ho, aisa ho sakta hai? **Nahi**. `n` kam se kam 1 hai.
- Kya `s` `e` ke barabar ho sakta hai? **Haan**. Tab visitor ek ghante andar hai.
- Kya `s` `e` se bada ho sakta hai? **Nahi**. Yahan koi aadhi raat ke paar nahi rukta.
- Kya visitors kisi kram me hain? **Nahi**. Wo kisi bhi kram me aa sakte hain.
- Kya kai visitors ke `s` aur `e` same ho sakte hain? **Haan**.

### Numbers ke baare me sawaal

- Ek ghante ki ginti kitni badi ho sakti hai? Zyada se zyada `n = 10^5`. Ye aaraam se `int` me aata hai.
- Kitne boxes chahiye? **Theek 24**, 0 se 23 tak numbered. Ghanta 23 ek asli ghanta hai, isliye box 23 maujood hona chahiye.

### Output ke baare me sawaal

- Line 1: single spaces ke saath 24 numbers, chahe kai 0 hon.
- Line 2: 0 se 23 tak ka ek ghanta. Kam se kam ek visitor hai, isliye sabse badi ginti kam se kam 1 hai.
- Line 3: 0 se 23 tak ka ek number. Ye 0 ho sakta hai jab har ghante me koi tha. Ye kabhi 24 nahi ho sakta, phir se kyunki ek visitor hai.

> **Note:** "Dono shaamil" aur "barabari par sabse chhota" do chhote shabd hain jo jawab badal dete hain. Jab statement aisa niyam saaf likhta hai, to aksar isliye ki seedha code use galat kar deta hai. Kuch bhi likhne se pehle in shabdon ko underline karo.

Ab humare paas ek achhi buniyadi tasveer hai. Chalo hal ki taraf badhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1 visitor:  9 11       ->  hours 9, 10, 11 have 1; busiest 9; empty 21
```

**Kyun ye example?** Ye sabse seedha case hai, aur ye "dono shaamil" jaanchta hai: teen ghante, do nahi. Phir sabse vyast ghanta teen barabar ghanton me pehla, 9, hai.

```text
2 visitors: 5 5, 5 5   ->  hour 5 has 2; busiest 5; empty 23
```

**Kyun ye example?** Dono visitors ka `s = e` hai. Jo loop `e` se pehle ruk jaata hai, wo kisi ko bhi nahi ginta, aur tab har ghanta khaali dikhta hai.

```text
2 visitors: 6 8, 10 12 ->  hours 6-8 and 10-12 have 1; busiest 6; empty 18
```

**Kyun ye example?** Visitors ke **beech** ek khaali ghanta hai (ghanta 9) aur unke **bahar** kai (0 se 5 aur 13 se 23). Khaali ghante sirf pehle aur aakhri vyast ghante ke beech ginne se 18 ki jagah 1 aata hai. Isme sabse vyast ghante ke liye chhe-taraf barabari bhi hai.

```text
4 visitors: 9 12, 10 10, 11 14, 20 21   ->  busiest 10; empty 16
```

**Kyun ye example?** Isme sab kuch mila hua hai: overlap hote stays, ek ghante ka stay, ghante 10, 11 aur 12 ke beech barabari, aur din ke dono siron par aur beech me khaali ghante. Phir bhi itna chhota hai ki haath se chala sakein. Isi example ko hum chalayenge.

Kuch observations:

- Ghante ek **chhoti tay range** hain, 0 se 23. Jis chhoti range par ginna ho, wo **count array** ki taraf ishaara hai: har ghante ka ek box, `cnt[h]`.
- Ek visitor **ek** box me nahi judta, jaise ek vote judta. Wo boxes ki ek **run** me judta hai, `s` se `e` tak. Ye har visitor ke liye bas ek chhota loop hai, zyada se zyada 24 kadam.
- 24 boxes bhar jaane ke baad baaki do jawabon ko sirf boxes chahiye, visitors nahi. Jawab 2 **index ke saath max** wala pattern hai, aur jawab 3 **ginti** wala pattern.
- `n = 10^5` visitors aur har ek ke zyada se zyada 24 ghante ke saath, boxes bharna zyada se zyada `2.4·10^6` kadam hai. Ye chhota hai.

### Brute force

Chalo ghante 0 se jawab 1 ke sabse seedhe matlab ke saath shuru karte hain: "ghante `h` me kitne visitors andar hain?" Har ghante ke liye saare visitors par chalo aur wo gino jinke liye `s <= h <= e`:

- Ghanta 0: kya `9 <= 0 <= 12`? Nahi. `10 <= 0`? Nahi. Aur aise hi: ginti 0.
- ...
- Ghanta 9: `9 <= 9 <= 12` haan, `10 <= 9` nahi, `11 <= 9` nahi, `20 <= 9` nahi: ginti 1.
- Ghanta 10: `9 <= 10 <= 12` haan, `10 <= 10 <= 10` haan, baaki nahi: ginti 2.

```python
cnt = []
for h in range(24):
    inside = 0
    for s, e in visits:
        if s <= h <= e:
            inside += 1
    cnt.append(inside)
```

Ye sahi hai aur, sirf 24 ghanton ke saath, dheema bhi nahi hai: `24 · n` jaanch. Par iske do kharche hain. Ise pehle saare `n` visitors **rakhne** padte hain, kyunki ye unhe 24 baar padhta hai. Aur ye samasya ko ulta kar deta hai: ye har ghante se har visitor ke baare me poochhta hai, jabki zyadatar visitors ka zyadatar ghanton se koi lena-dena nahi.

### Optimal

Ise doosri taraf ghumao. Ek visitor padho, aur turant us har ghante me 1 jodo jise wo visitor gherta hai:

```python
for h in range(s, e + 1):
    cnt[h] += 1
```

`e + 1` dhyaan se dekho: Python ka `range` apne end se **pehle** rukta hai, isliye ghanta `e` shaamil karne ke liye `e + 1` tak jaana padta hai. C++ aur Java me yahi baat `h <= e` likhi jaati hai.

Ab har visitor ek baar sambhala jaata hai, padhte hi, aur phir kabhi nahi chahiye. Kaam saare stays ki kul lambai hai, zyada se zyada `24 · n`, aur memory sirf 24 boxes.

Phir baaki do jawab:

- **Sabse vyast ghanta.** `best = 0` se shuru karo. `h = 1 .. 23` ke liye, agar `cnt[h] > cnt[best]`, to `best = h` karo. Jaanch **strictly** bada hai, isliye **barabar** ginti wala baad ka ghanta `best` ko nahi badalta, aur barabari par sabse chhota ghanta rehta hai. Hume theek yahi niyam chahiye.
- **Khaali ghante.** Saare 24 boxes par chalo aur 0 wale gino.

Chalo apne chune hue example par haath se chalate hain, visitor 0 se shuru karke, saare 24 boxes 0 par:

- Visitor 0 `9 12` hai: boxes 9, 10, 11 aur 12 1 ban jaate hain.
- Visitor 1 `10 10` hai: box 10 2 ban jaata hai. Sirf ek box, kyunki `s = e`.
- Visitor 2 `11 14` hai: boxes 11 aur 12 2 ban jaate hain, boxes 13 aur 14 1 ban jaate hain.
- Visitor 3 `20 21` hai: boxes 20 aur 21 1 ban jaate hain.
- Boxes ab `0 0 0 0 0 0 0 0 0 1 2 2 2 1 1 0 0 0 0 0 1 1 0 0` padhte hain.
- Sabse vyast: `best = 0` (ginti 0). Ghante 9 me 1 > 0, to `best = 9`. Ghante 10 me 2 > 1, to `best = 10`. Ghante 11 aur 12 me 2 hai, jo 2 se **bada nahi**, isliye `best` 10 hi rehta hai. Baad me koi 2 ko nahi harata. Jawab 10 hai.
- Khaali: 1 ya 2 wale boxes ghante 9 se 14, 20 aur 21 hain, yaani 8 boxes. Baaki 16 0 hain. Jawab 16 hai.

Teeno expected output se mel khaate hain.

Chalo doosra sample bhi jaldi jaanch lete hain, kyunki wo doosre chhor par hai: visitors `0 23`, `0 5` aur `18 23`.

- Visitor `0 23` har box me 1 daalta hai. Visitors `0 5` aur `18 23` boxes 0 se 5 aur 18 se 23 me 1 aur jodte hain.
- Boxes `2 2 2 2 2 2 1 1 1 1 1 1 1 1 1 1 1 1 2 2 2 2 2 2` padhte hain.
- Sabse vyast: ghante 0 me pehle se 2 hai, aur baad me koi **strictly** bada nahi, isliye jawab 0 hai, chahe ghante 23 me bhi 2 hai.
- Khaali: koi box 0 nahi, isliye jawab 0 hai.

Is sample me koi khaali ghanta nahi hai aur din ke pehle aur aakhri ghante ke beech barabari hai. `>=` ke saath jawab 23 hota.

Jo mila uska recap:

1. 24 boxes ka ek **count array** teeno sawaalon ka jawab deta hai.
2. Ek visitor boxes ki ek **run** bharta hai, `s` se `e` tak, **`e` shaamil**.
3. Max loop me **strict `>`** barabari par sabse chhota ghanta deta hai.
4. Khaali ki ginti **saare 24** boxes par chalti hai.

Ab teen galat mod dekhte hain. Har ek kuch tests pass kar leta hai, aur yahi use khatarnaak banata hai.

**Galat mod 1: half-open loop.** Python me `for h in range(s, e):` natural lagta hai, kyunki hum array par aksar aise hi loop karte hain. Par ye `e - 1` par ruk jaata hai. Humare example par visitor `10 10` kuch bhi nahi jodta, aur visitor `9 12` ghanta 12 chhod deta hai. Ginti `... 1 1 2 1 1 0 ...` ban jaati hai aur sabse vyast ghanta 11 ho jaata hai. **Seekh: jab range "dono shaamil" ho, to loop ko Python me `e + 1` ya C++ aur Java me `<= e` chahiye. Har loop ke end ko statement ke shabdon se milao.**

**Galat mod 2: max loop me `>=`.** `if (cnt[h] >= cnt[best])` ke saath ghante 11 aur 12 dono `best` ko badal dete hain, aur jawab 12 ban jaata hai. Zyadatar random tests me maximum ek hi hota hai, isliye ye bug chhup jaata hai. **Seekh: tulna ka nishaan barabari ka niyam tay karta hai. Strict `>` pehla rakhta hai, `>=` aakhri. Soch samajh kar chuno.**

**Galat mod 3: khaali ghante sirf "din ke andar".** Pehla vyast ghanta (9) aur aakhri vyast ghanta (21) dhoondh kar unke beech ke zero ginna lalchaata hai. Isse 16 ki jagah 5 (ghante 15 se 19) aata hai. Museum aadhi raat se subah 9 baje tak bhi khaali tha. **Seekh: jab statement "24 ghanton me se" kehta hai, to saare 24 par chalo. Range ko sirf isliye chhota mat karo kyunki wo dilchasp hissa "dikhta" hai.**

> **Note:** Jab ek problem ke kai jawab hon, to ek kaam ki aadat: har jawab ko uske apne example se jaancho. Humare examples aise chune gaye ki har galat mod ek alag jawab par fail ho: `5 5` ginti todta hai, barabari sabse vyast ghanta todti hai, aur `6 8, 10 12` khaali ki ginti todta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya count array me 24 boxes hain, 0 se 23 tak numbered? Haan.
- Kya andar wala loop `e` shaamil karta hai (`h <= e`, ya `range(s, e + 1)`)? Haan.
- Kya `s = e` wala visitor theek ek box me theek 1 jodta hai? Haan.
- Kya `best` 0 se shuru hota hai, aur kya loop strict `>` use karta hai? Haan.
- Kya khaali ki ginti saare 24 boxes par chalti hai? Haan.
- Kya line 1 theek 24 numbers single spaces ke saath hai, aur uske baad baaki do lines? Haan.
- Kya har ginti `int` hai? Haan, zyada se zyada `10^5`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har visitor boxes ki ek run bharta hai, sabse vyast ghante ki walk sirf strictly badi ginti par hilti hai, aur aakhir me zero gine jaate hain.

[[visual:people-per-hour-dry-run]]

### Time complexity kya hai?

Har visitor zyada se zyada 24 boxes me jodta hai, aur boxes par do walks me se har ek 24 kadam leti hai, isliye Time complexity `O(24 · n)` hai, zyada se zyada lagbhag `2.4·10^6` kadam. 24 ek constant hai, isliye ye `O(n)` hai.

> **Note:** Spaced practice is pattern ko tikaane me madad karti hai. Kuch dinon baad `hourCounts` ko yaad se dobara likhne ki koshish karo aur in examples se milao. Agar `e + 1` ya strict `>` phisle, to wahi hissa dohraana hai.

### Space complexity kya hai?

Agar har visitor padhte waqt jod dein to boxes ke liye `O(24)`. Humara reference helper functions ko seedha rakhne ke liye pehle visitors rakhta hai, jo `O(n)` hai.

### Dilchasp observations

- Count array sirf "ek value, ek box" ke liye nahi hai. Yahan ek visitor boxes ki poori run bharta hai. Array wahi hai; bas update ek loop hai.
- Ek array, teen sawaal: dhaancha ek baar banao, aur har jawab uspar ek chhoti walk ban jaata hai.
- Barabari ka niyam ek akshar me rehta hai, `>` banaam `>=`. Isiliye barabari ko apna alag test milna chahiye.
- Jab boxes ki range chhoti aur tay ho, to uske **saare** hisse par loop karna surakshit hai. Pehle aur aakhri use hue box ko track karne ki zaroorat nahi.

### Related problems

Humare apne bank se: `warehouse-restock` (ids ko boxes bana kar count array, ek-ek record se bharta hua), `odd-one-out-id` (parity jaanch ke saath count array), `merge-attendance` (ek aur kahani jahan kram aur "har ek ek baar" ka niyam maayne rakhte hain), aur `top-scorer-per-house` (phir se index ke saath max, groups ke andar).

### Aam galtiyan

- Andar wale loop ko `e - 1` par rokna, jisse bahar jaane ka ghanta aur har ek ghante ka stay kho jaata hai.
- `>=` use karna aur sabse bada barabar ghanta print karna.
- Khaali ghante sirf pehle aur aakhri vyast ghante ke beech ginna.
- Array ko 23 boxes ka banana, jisse ghante 23 ka box nahi hota.
- `best` ko 0 ke alawa kisi ghante se shuru karna, ya `cnt[h]` ko rakhe hue maximum se milana par us maximum ko update karna bhool jaana.

### Hamare tests kin edge cases ko jaanchte hain

Ghante 0 me, ghante 23 me, ya poore din andar ek akela visitor; `s = e` wale visitors; ghanton ke teen barabar blocks; do alag akele ghanton ke beech barabari; lagbhag poore din par barabari; din ke dono siron par vyast ghante aur khaali beech; sirf visitors ke bahar khaali ghante; aur poore size ke tests me `10^5` visitors, unme wo bhi jahan jaan-boojh kar har ghanta barabar hai.

### Interview follow-ups

- "Din me 24 ghanton ki jagah `10^9` seconds hain." Har visitor par loop bahut dheema hai. Difference array me `s` par `+1` aur `e + 1` par `-1` jodo, phir chalte hue jod lo: `O(n + range)`.
- "Sirf sabse chhota nahi, saare sabse vyast ghante print karo." Pehle maximum dhoondho, phir dobara chalo aur us ginti wala har ghanta print karo.
- "Vyast ghanton ki sabse lambi run dhoondho." Boxes par ek baar chalo aur non-zero boxes ki chalti run track karo, longest-streak problem jaisa.

**Reflection naye idea ko purane se jodta hai: ye frequency chapter ka count array hai, ek-ek box ki jagah ek range par bhara hua, aur uske baad traversal ke max-with-index aur ginti wale patterns.**
