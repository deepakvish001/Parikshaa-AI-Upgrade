## Samasya

**Har km mark `0 .. n - 1` par ek pump hai, km `t` ka pump `c[t]` litre bechta hai, scooter har km 1 litre jalata hai, tank `k` litre rakhti hai, aur trip khaali tank se shuru hoti hai. Km `n` tak pahunchne ka sabse kam total kharcha print karo.**

```text
Input          Output
6 2            17
5 3 4 6 1 7
```

2 litre ki tank ke saath ek accha plan hai: km 0 par 1 litre (5), km 1 par 2 litre (har ek 3), km 2 par 1 litre (4), km 3 par kuch nahi, aur km 4 par 2 litre (har ek 1). Ye `5 + 3 + 3 + 4 + 1 + 1 = 17` hai, aur koi plan isse sasta nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me "har stop par kitna khareedna hai" wali samasya aksar tumhari use ki hui **har unit** ke baare me ek saada sawaal chhupaati hai. Tank plan karne ki jagah poochho: "ye ek litre, is ek km par jala, ye kahan se aa sakta tha?" Poore plan se chhoti units par sochna aasaan hai.

Chalo statement ko uske **key hisson** me todte hain:

- `n` km chalna hai, km 0 se km `n` tak. Km `t` se `t + 1` theek **ek litre** jalata hai.
- Har km ke **shuru** me pump hai, marks `0` se `n - 1` tak. Km `n` par pump ki zaroorat nahi.
- Tank me kabhi **`k` litre** se zyada nahi.
- Km 0 par tank **khaali** hai, to pehla litre km 0 par khareedna padega.
- Pump par koi bhi poore litre khareed sakte hain. Hume **sabse kam total kharcha** chahiye.
- `100000` tak km aur `100000` tak keemat. Total `10^10` tak ja sakta hai.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
long long cheapestTrip(const vector<long long>& c, int k);  // smallest total cost
```

### Input ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan.** Tab use har pump par theek 1 litre khareedna padega, aur jawab saari keematon ka jod hai.
- Kya `k` `n` se bada ho sakta hai? **Haan.** Tab tank kabhi rok nahi lagaati, aur har litre ab tak ke sabse saste pump se aa sakta hai.
- Kya keematein dohra sakti hain? **Haan.** Total ke liye farak nahi padta.
- Kya ant me tank khaali honi chahiye? **Nahi**, par bacha petrol bekaar paisa hai, to best plan me kabhi nahi bachta.

### Output ke baare me sawaal

- Ek number? **Haan**, total.
- Kya ye 32 bits me fit hota hai? **Nahi.** `k = 1` ke saath `100000` km `100000` litre ke `10^10` hain.

### Speed ke baare me sawaal

- Kitne km? **`100000` tak.**
- Kya saare plans try kar sakte hain? **Nahi.** Litre pumps me baantne ke tareeke bahut zyada hain.
- Kya har km `k` pumps peeche dekh sakta hai? **Nahi.** `n = 100000` aur `k = 50000` ke saath ye lagbhag `5 · 10^9` steps hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
k = 2, c = 5 3 4 6 1 7   ->  17
```

**Kyun ye example?** Ye pehla sample hai. Km 1 ka pump sasta hai, par tank sirf 2 litre rakhti hai, to uska petrol km 1 aur km 2 cover kar sakta hai, aur nahi. Km 3 ko km 2 ya km 3 ka petrol use karna padega. Jo plan har km ke liye "ab tak ke sabse saste pump par bharo" kare, wo km 3 ke liye bhi 3 deta hai aur 16 paata hai, jo mumkin nahi.

```text
k = 5, c = 4 2 9   ->  8
```

**Kyun ye example?** Ye doosra sample hai. Tank poori trip se badi hai. Pehla litre km 0 par 4 me khareedna padega, kyunki tank khaali hai. Uske baad km 1 ka pump baad ke sab se sasta hai, to baaki dono litre wahin se aate hain. Km 2 ka pump kabhi use nahi hota.

```text
k = 2, c = 1 9 9 9 9   ->  29
```

**Kyun ye example?** Shuru me ek bahut sasta pump lubhaata hai, par wo sirf 2 litre de sakta hai, km 0 aur km 1 ke liye. Har baad wala km 9 me khareedta hai. Jawab `1 + 1 + 9 + 9 + 9 = 29` hai. Ek litre zyada allow karna, jaise petrol `k + 1` km chal sake, `1 + 1 + 1 + 9 + 9 = 21` deta hai.

### Ek baar me ek litre

Km `t` se `t + 1` par jalne wale litre ko "**litre `t`**" kehte hain. Litre `t` kahan khareeda ja sakta hai?

- Use km `t` par ya **usse pehle** kisi pump par khareedna hoga, warna us km par scooter sookha hai.
- Use **bahut pehle** nahi khareed sakte. Dekhte hain kyun.

Saare litre ek hi petrol hain, to farak nahi padta ki kaun si boond kab jali. Hum maan sakte hain ki tank ek **queue** hai: litre usi kram me jalte hain jisme khareede gaye. Isse kharche me kuch nahi badalta.

Ab maan lo litre `t` pump `s` par khareeda gaya. `s` par khareedne ke theek baad tank me har wo litre hai jo khareeda gaya par abhi jala nahi. Queue kram me isme litre `s` (hum km `s` par hain, wo abhi nahi jala), litre `s + 1`, ..., litre `t` tak shaamil hain: inme se har ek litre `t` se der se nahi khareeda gaya, to har ek pehle se tank me hai. Ye kam se kam `t - s + 1` litre hai. Tank zyada se zyada `k` rakhti hai, to `t - s + 1 <= k`, yaani **`s >= t - k + 1`**.

To litre `t` sirf window **`t - k + 1 .. t`** ke pump se aa sakta hai (aur km 0 se pehle nahi). Wo koi bhi plan maane, litre `t` ke liye kam se kam **us window ki sabse kam keemat** deti hai.

### Ye neechli seema hamesha mil sakti hai

Ab ulta. Plan: har `t` ke liye litre `t` ko uski window ke **sabse saste** pump `s(t)` par khareedo. Kya ye plan jaayaz hai?

- Litre `t` `s(t) <= t` par khareeda gaya, to km `t` chalne se pehle tank me hai. Scooter kabhi sookha nahi hota.
- Pump `s` par khareedne ke theek baad tank me kaun se litre hain? Litre `t >= s` (abhi nahi jale) jinke liye `s(t) <= s` (pehle se khareede). Kyunki `s(t) >= t - k + 1`, hume `t <= s(t) + k - 1 <= s + k - 1` milta hai. To tank me sirf litre `s .. s + k - 1` ho sakte hain: zyada se zyada `k`. Tank kabhi nahi chhalakti.

To sabse sasti trip ka kharcha theek ye hai:

```text
answer = sum over t = 0 .. n - 1 of  min(c[max(0, t - k + 1) .. t])
```

Kuch observations:

- Jawab **window minimums ka jod** hai: har km ke liye size `k` ki ek window (shuru me chhoti).
- Jaise `t` ek badhta hai, window ek daayen khisakti hai: pump `t` judta hai, pump `t - k` jaata hai.
- Ye lesson ka **sliding window minimum** hai, har step ek jod ke saath.
- Tank ka size `k` window ka size hai. `k` ko theek-theek sahi rakhna, `k + 1` nahi, formula ki poori mushkil hai.

### Brute force

Formula pehle se ek sahi dheema program deta hai: har km ke liye uski window scan karo.

```python
total = 0
for t in range(n):
    total += min(c[max(0, t - k + 1):t + 1])
print(total)
```

Ye `O(n · k)` hai: `n = 100000` aur `k = 50000` ke liye lagbhag `5 · 10^9` steps. Hamare anti tests me bilkul aise size hain, badhti keematon ke saath, taaki sabse sasta pump hamesha bahut peeche ho.

Chhote tests par khud formula jaanchne ke liye hum ek alag brute force use karte hain jo windows ke baare me kuch nahi jaanta: "km aur tank me litre" par ek DP. Har pump par wo khareedne ki har maatra try karta hai, aur har tank level ke liye sabse sasta kharcha rakhta hai. Ye dheema hai, ek chhoti trick ke saath `O(n · k)`, par statement ke niyam seedhe maanta hai, to jab dono programs sau-on chhote tests par milte hain, hum formula par bharosa kar sakte hain.

### Optimal

Hum **pumps ka ek deque** rakhte hain jinki keemat front se back tak **badhti** hai. Har km `t` ke liye:

1. **Back se pop karo** jab tak `c[back] >= c[t]`. Jo pump pump `t` se sasta nahi aur purana hai, wo kabhi sabse sasta nahi ban sakta.
2. **`t` push karo**.
3. **Front hatao** agar wo `<= t - k` hai: uska petrol km `t` tak nahi pahunch sakta.
4. Litre `t` ke liye `c[front]` **do**.

```python
def cheapest_trip(c, k):
    total = 0
    dq = deque()
    for t in range(len(c)):
        while dq and c[dq[-1]] >= c[t]:
            dq.pop()
        dq.append(t)
        if dq[0] <= t - k:
            dq.popleft()
        total += c[dq[0]]
    return total
```

Chalo pehle sample par haath se chalaate hain, index 0 se, `k = 2` ke saath:

```text
t  c[t]  pops at back   deque after push  front old?    pay   total
0  5     -              [0]               no            5     5
1  3     0 (5 >= 3)     [1]               no            3     8
2  4     -              [1, 2]            no            3     11
3  6     -              [1, 2, 3]         1 <= 1: drop  4     15
4  1     3, 2           [4]               no            1     16
5  7     -              [4, 5]            no            1     17
```

Jawab 17 hai. Row `t = 3` dekho. Pump 1 ab tak ka sabse sasta hai, 3 par, par wo `3 - 1 = 2` km peeche hai. 2 litre ki tank ke saath wahan ka petrol sirf km 1 aur km 2 cover karta hai. To wo front se jaata hai, aur km 3 pump 2 par 4 deta hai. Row `t = 5` dekho. Pump 4 1 km peeche hai, to uska petrol ab bhi allowed hai, aur km 5 1 deta hai jabki uska apna pump 7 maangta hai.

> **Note:** Program kabhi tay nahi karta ki "pump `s` par kitne litre khareedne hain". Wo bas km dar km tay karta hai ki har litre kis pump se aaya. Plan usse wapas padha ja sakta hai: pump `s` utne litre bechta hai jitne km ne usse `c[s]` diya. Sample me: pump 0 1 bechta hai, pump 1 2, pump 2 1, pump 4 2.

Chalo doosra sample bhi chalaate hain, jahan tank trip se badi hai, `k = 5` aur keematein `4 2 9`:

```text
t  c[t]  pops at back   deque after push  front old?    pay   total
0  4     -              [0]               no            4     4
1  2     0 (4 >= 2)     [1]               no            2     6
2  9     -              [1, 2]            no            2     8
```

Koi front kabhi nahi hatta, kyunki har `t` ke liye `t - k` negative hai. Har km ab tak ki sabse sasti keemat deta hai: 4, phir 2, phir 2. Km 0 km 1 ka sasta pump use nahi kar sakta, kyunki shuru me tank khaali hai aur scooter ko pehle chalna hai. Formula ise khud sambhaalta hai: km 0 ki window me sirf pump 0 hai.

### Wrong turns

Pehla wrong turn hai tank bhoolna: "har km ab tak ki sabse kam keemat deta hai". Pehle sample par ye km 3 ke liye 3 deta hai aur 16 print karta hai. Us plan ko 2 litre ki tank me km 1 se 3 litre le jaane padte. **Seekh: statement ki har seema formula me kahin dikhni chahiye. Yahan tank ka size window ka size hai.**

Doosra wrong turn window me off-by-one hai: front sirf tab hataana jab wo `< t - k` ho. Tab window `t - k .. t` hai, `k + 1` pumps, jaise bhari tank uske baad wale km ka litre bhi le ja sake. `1 9 9 9 9` par `k = 2` ke saath ye 29 ki jagah 21 print karta hai. **Seekh: window ko sabse chhoti tank se jaancho. `k = 1` par har km ko apna pump dena hoga, to window theek `t .. t` honi chahiye.**

Teesra wrong turn total ka type hai. `k = 1` aur `100000` ke paas keematon ke saath `100000` km ka kharcha lagbhag `10^10` hai, `2147483647` se bahut aage. **Seekh: `int` chunne se pehle sabse badi ginti ko sabse badi value se guna karo.**

Chautha wrong turn ek greedy hai jo tank plan karta hai: "har pump par, agar wo nazar me sabse sasta hai to bhar lo, warna agle saste pump tak pahunchne bhar khareedo". Ise sahi banaaya ja sakta hai, par galti aasaan hai, aur iska proof window wale tark se lamba hai. Window ka nazariya poore plan ko har km ke ek saade niyam se badal deta hai. **Seekh: jab plan par sochna mushkil ho, sabse chhoti unit dhoondho, yahan ek litre, aur poochho ki har unit kya kar sakti hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya deque back se `>=` ke saath pop karta hai? Haan. `>` ke saath bhi sahi hai.
- Kya front tab hatta hai jab wo `<= t - k` ho? Haan, to window theek `t - k + 1 .. t` hai.
- Kya pump `t` km `t` ka paisa dene se **pehle** push hota hai? Haan: litre `t` khud pump `t` se aa sakta hai.
- Kya total 64-bit hai? Haan.
- Kya `k > n` ko khaas dhyaan chahiye? Nahi. Front bas kabhi nahi hatta.

Languages par kuch notes:

- **C++**: keematon aur total ke liye `vector<long long>`, pumps ke liye `deque<int>`.
- **Java**: total ke liye `long`, `head` aur `tail` ke saath `int[]` deque.
- **Python**: integers kabhi overflow nahi hote.
- **C**: `long long` aur `%lld`.
- **JavaScript**: total `10^10` se neeche rehta hai, `2^53` se bahut kam, to saade numbers exact hain.

[[code-tabs]]

Proof ke baad code lesson ka window minimum hai ek chalte jod ke saath.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har km apna pump push karta hai, poori tank peeche ka pump front se jaata hai, aur us km ke liye front ki keemat di jaati hai.

[[visual:scooter-petrol-dry-run]]

### Time complexity kya hai?

Har pump ek baar push aur zyada se zyada ek baar pop hota hai. To time complexity **O(n)** hai.

| version | work per km | worst test |
|---|---|---|
| DP over tank levels | `O(k)` or more | far too slow for large `k` |
| scan the window of `k` pumps | `O(k)` | about `5 · 10^9` steps |
| deque of pumps | amortized `O(1)` | about `2 · 10^5` pushes and pops |

Chalo badhti keematon wala anti test ginte hain, `n = 100000` aur `k = 50000`. Jab keematein badhti hain, har window ka sabse sasta pump sabse purana hai, to scan ko har baar poora peeche dekhna padta hai: zyaadatar km ke liye lagbhag `50000` steps, kul `3.75 · 10^9` ke kareeb. Deque zyada se zyada `100000` push aur `100000` pop karta hai.

### Space complexity kya hai?

Keematein `O(n)` leti hain, aur deque zyada se zyada `min(n, k)` pumps rakhta hai: **O(n)**.

### Queue kram kyun allowed hai

Proof ne maana ki litre khareed ke kram me jalte hain. Asli petrol mil jaata hai, to kya ye cheating hai? Nahi. Har litre ek hi petrol hai, aur plan ka kharcha sirf is par nirbhar hai ki har pump par kitne litre khareede gaye. Har pal tank ka level bhi wahi hai, chahe kisi bhi litre ko "jala hua" kaho. To har asli plan ko same kharche aur same tank levels wale queue plan ki tarah dobara naam diya ja sakta hai, aur queue plans ke liye sabit ki hui seema har plan par laagu hoti hai. Ye dobara naam dena ek aam proof trick hai: jab items ek jaise hon, to wo kram chun sakte ho jo tark aasaan banaye.

### Sirf kharcha nahi, plan bhi jaancho

Kharche par bharosa karna aasaan hai jab uske peeche ka plan dikhe. Pehle sample ke liye program ke chunaav ye plan dete hain, har khareed ke theek baad ke tank level ke saath:

```text
km  buy here       tank after buying   burnt on this km   tank after the km
0   1 litre at 5   1                   1                  0
1   2 litres at 3  2                   1                  1
2   1 litre at 4   2                   1                  1
3   nothing        1                   1                  0
4   2 litres at 1  2                   1                  1
5   nothing        1                   1                  0
```

Tank me kabhi 2 litre se zyada nahi, km shuru hote waqt kabhi khaali nahi, aur ant me khaali. Kharcha `5 + 6 + 4 + 2 = 17` hai. Aisa plan ek baar haath se likhna proof par yakeen karne ka sabse accha tareeka hai. Agar tumhara version alag number print kare, to uska plan bhi likho: `k` se upar ya 0 se neeche ka tank level bug turant dikha deta hai.

### Code ko ek baar phir padho

Loop ko chaar sentences me padho. "Yahan ka pump har us purane pump ko bekaar bana deta hai jo sasta nahi." "Main un pumps ki list me judta hoon jo baad ke km ko bech sakte hain." "Jo pump poori tank peeche hai wo is km ko nahi bech sakta." "Is km ka litre bache hue sabse saste pump se aata hai." Sirf teesra sentence tank ke baare me jaanta hai, aur wo bhi sirf number `k` ke zariye. Baaki sab lesson ka window minimum hai.

### Dilchasp observations

- `k = 1` par jawab saari keematon ka jod hai. `k >= n` par ye **prefix minimums** ka jod hai: har km ab tak ki sabse sasti keemat deta hai.
- Tank badi hone par jawab kabhi nahi badhta: badi window ka minimum sirf chhota ho sakta hai.
- Agar keematein road ke saath **girti** hain, to tank se bilkul farak nahi padta: har km ka apna pump uski window me sabse sasta hai. Hamare tests me aisi roads hain taaki code zaroori pumps na hataaye.
- Agar keematein road ke saath **badhti** hain, to tank sabse zyada maayne rakhti hai: har km sabse purana pump chahta hai, aur sirf tank ka size use rokta hai.
- Yahi formula "hostel mess ke liye chawal khareedne ka sabse sasta tareeka, jo roz 1 bori khaata hai, `k` boriyon ke store room ke saath" ka jawab deta hai, ya koi bhi "har step ek unit, seemit storage" samasya.

### Tank-level DP, shabdon me

Hamara brute force window idea bilkul use nahi karta, isiliye wo acchi jaanch hai. Wo `best[f]` rakhta hai: abhi ke km par tank me `f` litre ke saath khade hone ka sabse sasta kharcha, 0 se `k` tak har `f` ke liye. Keemat `p` wale pump par khareedna allowed hai, to `best[f]` saare `g <= f` par `best[g] + (f - g) · p` me sabse chhota ban jaata hai. Ek running minimum ise `f` par ek pass bana deta hai. Phir ek km chalna har level ko ek neeche le jaata hai: `best[f]` purana `best[f + 1]` ban jaata hai, aur level 0 chal nahi sakta. Aakhri km ke baad jawab sabse chhota `best[f]` hai. Ye dheema hai, bade constants ke saath `O(n · k)`, par iski har line statement ka ek niyam hai.

### Hamare anti tests kaise bane hain

Window scan tabhi dheema hai jab use bahut peeche dekhna pade. Badhti keematein ye karwaati hain: har window ka sabse sasta pump sabse purana hai, `k` steps peeche. To do anti tests me 50000 aur 60000 ke `k` ke saath badhti ya random keematein hain. `k = 1` aur har keemat `100000` wala test total ko `int` ke khilaaf `10^10` tak le jaata hai. Door-door kuch bahut saste pumps wala test ek pump zyada chaudi window pakadta hai, kyunki tab sasti keemat har saste pump ke baad ek extra km me rees jaati hai.

### Apna code kaise test karo

Submit karne se pehle ye chhote cases haath se try karo:

- `6 2` ke saath `5 3 4 6 1 7`: `17` print hona chahiye. Tank bhoolne par 16.
- `5 2` ke saath `1 9 9 9 9`: `29` print hona chahiye. `k + 1` ki window 21 deti hai.
- `5 1` ke saath `3 1 4 1 5`: `14` print hona chahiye, jod.
- `3 5` ke saath `4 2 9`: `8` print hona chahiye. Tank trip se badi hai.
- `k = 1` aur har keemat `100000` wala bada test: `10000000000` print hona chahiye.

Phir `n` 9 tak, `k` 10 tak, aur 1 se 9 tak ki keematon wale kuch sau random tests par tank-level DP se compare karo. Wo DP statement ke niyam seedhe maanta hai, to wahan milna tumhare code aur formula dono ko jaanchta hai.

### Asli duniya me ye kahan dikhta hai

Har wo business jo seemit storage ke saath ek sthir dar se use hone wala resource khareedta hai, ye samasya jhelta hai. Hostel mess chawal khareedta hai jo roz ek bori khaaya jaata hai aur `k` boriyan store kar sakta hai. Factory ek machine ke liye kachcha maal khareedti hai jo har ghante ek unit use karti hai, chhote store ke saath. Power company fixed tank wale plant ke liye fuel rakhti hai. Har case me keematein din dar din badalti hain, aur sabse sasta plan hai: tumhari use ki har unit pichhle `k` dinon ki sabse kam keemat par di jaati hai. Sliding window minimum us niyam ko tez program me badal deta hai.

### Aam galtiyan

Yahan zyaadatar galat jawab window ke kinaaron se aate hain, deque se nahi. Pehle `k = 1` aur `k >= n` test karo: agar dono sahi hain, to kinaare aam taur par sahi hote hain.

- Tank nazarandaaz karke har km ke liye ab tak ki sabse sasti keemat dena.
- `k` ki jagah `k + 1` pumps ki window use karna.
- Pump `t` push karne se pehle km `t` ka paisa dena, jisse uska apna pump allowed nahi rehta.
- `int` total.
- Tank level aur khareedne ki maatra simulate karna, aur cases me kho jaana.
- Har km ke liye window scan karna: sahi, par bahut dheema.

### Hamare tests ke edge cases

Ek km, 1 litre ki tank, trip se badi tank, girti keematein (tank se farak nahi), badhti keematein (tank sabse zyada maayne rakhti hai), shuru me ek sasta pump jo sirf `k` km serve kar sakta hai, door-door saste pumps, saari keematein barabar, `10^10` ke totals, aur window scan ke khilaaf `k = 50000` aur `k = 60000` wale anti tests.

### Interview follow-ups

- "Ye bhi print karo ki har pump par kitne litre khareedne hain." Nikaalte waqt har km ke liye `bought[front]` me 1 jodo. Array hi plan hai.
- "Priya badi tank khareed sakti hai. Kya ek litre zyada jagah ka faayda hai?" Code `k` aur `k + 1` ke liye chalao aur compare karo. Bachat kabhi negative nahi ho sakti, kyunki badi window ka minimum sirf chhota ho sakta hai.
- "Pumps har km par nahi hain: pump `i` doori `x[i]` par hai." Tab har km ki window doori se "`t - k + 1` aur `t` ke beech ke pumps" hai, index se nahi. Deque pump list par two pointers ke saath ab bhi chalta hai.
- "Har pump zyada se zyada `m[s]` litre bechta hai." Ab window ka sabse sasta pump khatam ho sakta hai. Jo pump khatam ho jaaye use window ke **beech** se jaana padega, jo deque nahi kar sakta. Stock wale pumps ka heap ya balanced tree agla natural tool hai, aur proof ko zyada dhyaan chahiye.
- "Kuch pumps band hain." Band pump kabhi push nahi hota. Agar kisi km ki window khaali ho, to trip namumkin hai: `-1` print karo.

**Reflection: ek baar me ek litre dekh kar planning ki samasya ek formula ban gayi: har km pichhle `k` pumps me sabse kam keemat deta hai. Tank ka size window ka size hai, aur sliding window minimum un sabko O(n) me jod deta hai.**
