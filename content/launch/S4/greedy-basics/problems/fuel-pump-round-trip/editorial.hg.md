## Samasya

**`n` stations ek circle par hain. Station `i` `g[i]` kg gas deta hai, aur station `i` se agle tak ki sadak `c[i]` kg leti hai. Khaali tank se shuru karke wo sabse chhota station dhoondho jahan se poora chakkar bina tank ke kabhi 0 se neeche gaye chalaya ja sake, ya `-1` print karo.**

```
Input:
6
6 1 3 2 4 2
2 6 1 3 3 2

Output:
3
```

Station 3 se har sadak ke baad tank 2, 1, 2, 2, 6 aur 1 kg hai: kabhi 0 se neeche nahi, aur Salim wapas station 3 par hai. Station 1 ya 2 se shuru karna fail hota hai, to jawab 3 hai.

## Samasya samjho

Turant code par mat koodo. Pehle niyam pakke karte hain, kyunki ek shabd poore test group ko tay karta hai.

Salim ek station `s` par **khaali tank** ke saath shuru karta hai. Wo `g[s]` bharta hai, `s` ke baad ki sadak chalata hai jo `c[s]` leti hai, `s + 1` par pahunchta hai, `g[s + 1]` bharta hai, aur aise hi. Station `n` ke baad station 1 aata hai. Use saari `n` sadakein chalaani hain aur wapas `s` par pahunchna hai.

Akela niyam: **sadak par tank 0 se neeche nahi ja sakta.** To jab wo kisi station par pahunche, tank kam se kam 0 hona chahiye. **Theek 0 ke saath pahunchna allowed hai**; wo bharta hai aur aage chalta hai.

Station ke 2 numbers ko 1 me milana madad karta hai: `d[i] = g[i] - c[i]`, `i` par pahunchne se agle station par pahunchne tak tank ka badlaav. Example ke liye:

```
station:  1   2   3   4   5   6
d[i]:     4  -5   2  -1   1   0
```

Start `s` se har sadak ke baad pahunchne par tank `d` ka running sum hai, `d[s]` se shuru hokar circle ke chaaron taraf. Start tab kaam karta hai jab **har running sum kam se kam 0 ho**.

Hal ka dhaancha, hal jaanne se pehle:

```
read g, c -> d[i] = g[i] - c[i] -> find the smallest s whose running sums round the circle are all >= 0 -> s or -1
```

### Input ke baare me sawaal

- Kitne stations? **1 se 2 · 10^5 tak.** 1 station ke saath sadak station 1 se wapas usi par jaati hai.
- Numbers kitne bade? **0 se 10^9 tak.** Station 0 de sakta hai, aur sadak 0 le sakti hai.
- Tank kitna bada ho sakta hai? **`n · 10^9 = 2 · 10^14` tak.** Iske liye C++ me `long long` aur Java me `long` chahiye. 10^9 bachat gas ke 3 stations bhi 3 · 10^9 banate hain, 32-bit `int` ke paar.

### Output ke baare me sawaal

- Kya jawab na ho sakta hai? **Haan.** Tab `-1` print karo.
- Kya kai stations kaam kar sakte hain? **Haan,** jaise jab har station apni sadak se zyada deta hai. Statement **sabse chhota** station number maangta hai, to output unique hai.
- Kya jawab 1-based hai? **Haan,** stations 1 se gine jaate hain.

> **Note:** "Khaali tank ke saath pahunch sakta hai" code me `< 0` aur `<= 0` ka fark hai. Jab statement bataye ki theek 0 par kya hota hai, to use us comparison ke paas likh lo jo tum use karoge.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `g = 6 1 3 2 4 2`, `c = 2 6 1 3 3 2` → `3`.

**Kyun ye example?** Station 1 sabse aakarshak lagta hai, 4 kg bachat ke saath, par wo fail hota hai. Jawab beech me hai, ek failure ke baad.

**Example 2:** `g = 1 2 3`, `c = 2 3 2` → `-1`.

**Kyun ye example?** Stations kul 6 kg dete hain aur sadakein 7 leti hain. Chalne ka koi order gas paida nahi kar sakta, to koi start kaam nahi karta. Jo hal ye check bhool jaata hai wo yahan ek station print karta hai.

**Example 3:** `g = 2 2 2`, `c = 2 2 2` → `1`.

**Kyun ye example?** Har station par tank theek 0 hai. Ye allowed hai, to station 1 kaam karta hai. Jo hal khaali tank ko failure maanta hai wo har station chhod deta hai.

Chalo Example 1 par station 1 se shuru karte hain aur har start haath se aazmaate hain, `d = 4 -5 2 -1 1 0` ke saath:

- Start 1: tank 4, phir 4 + (-5) = -1. Station 2 ke baad ki sadak par **fail**.
- Start 2: turant tank -5. Apni pehli sadak par **fail**.
- Start 3: tank 2, 1, 2, 2, phir circle ghoom kar 2 + 4 = 6, 6 + (-5) = 1. Sab kam se kam 0. **Kaam karta hai.**

To jawab 3 hai. Yahi shabdon me brute force hai: har start aazmao, ghoom kar chalao, jo pehla kaam kare wo rakho.

Observations:

- **Agar saare `d` ka total negative hai, to kuch kaam nahi karta.** Poora chakkar har `d[i]` ko theek ek baar jodta hai, to aakhri tank total hai, start chahe jo ho.
- **Ek failure 1 se zyada starts ke baare me sikhata hai.** Start 1 station 2 ke baad fail hua, aur start 2 bhi fail hua. Kya ye sanyog tha?
- **Negative `d` wala station kabhi start nahi ho sakta.** Uski pehli sadak hi tank ko 0 se neeche le jaati hai.

### Lalchaane wala galat greedy

Lesson ne kaha tha: greedy par bharosa karne se pehle use ek chhote case se todne ki koshish karo. Yahan sabse natural greedy hai **"sabse ameer station se shuru karo"**, jiske paas sabse zyada bachat gas `g[i] - c[i]` hai, taaki safar poore cushion ke saath shuru ho. Example 1 me wo station 1 hai, 4 kg bachat ke saath.

**Par station 1 fail hota hai!** Station 2 ke baad ki sadak ko 6 kg chahiye, aur tank me sirf 4 + 1 = 5 hai. Sabse ameer station sabse buri sadak se theek pehle hai, to uska cushion turant khatam ho jaata hai. Sahi jawab station 3 hai, jiske paas sirf 2 kg bachat hai.

To counter-example khud Example 1 hai, aur ek chhota hai `g = 4 1 0 3`, `c = 1 3 2 1`: bachat gas `3 -2 -2 2` hai, sabse ameer station 1 hai, par 1 se tank 3, 1, -1 jaata hai. Sirf station 4 kaam karta hai: 2, 5, 3, 1. Seekh: matter ye nahi karta ki station kitna deta hai, balki **uske baad kya aata hai**. Jo greedy sirf ek station ke apne numbers dekhta hai wo ye chhod deta hai.

"Sabse zyada gas `g[i]` wala station" chunna bhi isi tarah fail hota hai, aur "sabse lambi sadak se pehle wala station" bhi. Har ek 1 ya 2 stations dekhta hai; jawab poore circle par depend karta hai.

### Brute force

Seedha tareeka har start ko order me aazmaata hai aur poora chakkar chalata hai:

```
for s = 1 to n:
    tank = 0, ok = true
    for k = 0 to n - 1:
        p = station number s + k, wrapping after n
        tank = tank + g[p] - c[p]
        if tank < 0: ok = false, stop
    if ok: print s, finish
print -1
```

Ye saaf sahi hai, aur starts ko 1 se upar aazmaana sabse chhota kaam karne wala deta hai. Yahi hamara `brute.py` hai.

Ye kitna dheema hai? Har start fail hone se pehle `n` sadakein tak chala sakta hai, to `n · n` kadam tak. `n = 2 · 10^5` par ye **4 · 10^10 kadam** hain. C++ bhi ise 1 second me nahi kar sakta. Aur ise dheema banana aasaan hai: agar akela accha start ant ke paas ho aur failures der se aayein, to lagbhag har start circle ka zyada hissa chalata hai.

> **Note:** Jab brute force bahut saare starts aazmaata hai aur har ek kahin fail hota hai, to poochho ki ek failure un starts ke baare me kya saabit karta hai jo abhi aazmaaye nahi. Aksar 1 failure starts ka poora block khatam kar deta hai, aur wo `O(n^2)` ko `O(n)` bana deta hai.

### Optimal

Chalo Example 1 ke failure ko phir dekhte hain. Start 1 se station 2 par pahunchne par tank 4 tha, aur station 2 ke baad ki sadak ne use -1 kar diya. Start 2 wahi safar hai **bina** pehli sadak ke. Us pehli sadak par tank 0 se 4 gaya, to use hatane se sirf gas kam hoti hai. Start 2 buri sadak par 4 kg kam ke saath pahunchta hai, aur aur bhi buri tarah fail hota hai.

Yahi mukhya baat hai, **skip rule**:

**Agar `s` se shuru karne par tank pehli baar station `i` ke baad ki sadak par 0 se neeche jaata hai, to `s < k ≤ i` wala har start `k` bhi us sadak tak fail hota hai.**

Kyun? `s` se shuru karke `s + 1` se `i` tak har station par pahunchne par tank kam se kam 0 tha, kyunki `i` pehla failure tha. Khaas kar `k` par pahunchne par wo kam se kam 0 tha: `s` se `k - 1` tak ke stations ka jod `≥ 0` tha. `k` se shuru karna wo hissa phenk deta hai aur `k, ..., i` khaali tank se chalata hai. Station `i` ke baad uska tank purana tank minus wo non-negative hissa hai, to wo zyada se zyada purana tank hai, jo 0 se neeche tha. To start `k` bhi fail hota hai.

To `i` par failure ke baad hum `s + 1`, `s + 2`, aur aage nahi aazmaate. Hum seedhe **khaali tank ke saath `i + 1` par** jaate hain. Yahi greedy hai: current start rakho, kabhi pehle wale par wapas mat jao, aur use sirf tab aage badhao jab uska fail hona saabit ho.

```
start = 1, tank = 0, total = 0
for i = 1 to n:
    tank = tank + d[i], total = total + d[i]
    if tank < 0: start = i + 1, tank = 0
answer = start if total >= 0, else -1
```

Chalo Example 1, `d = 4 -5 2 -1 1 0`, chalate hain:

- `i = 1`: tank 4. total 4.
- `i = 2`: tank -1 < 0. Start 3 par jaata hai, tank 0. total -1.
- `i = 3`: tank 2. total 1.
- `i = 4`: tank 1. total 0.
- `i = 5`: tank 2. total 1.
- `i = 6`: tank 2. total 1.

Total 1 ≥ 0 hai, to hum `start = 3` print karte hain. Ye haath wale run se milta hai.

Example 3, `d = 0 0 0`: tank 0, 0, 0 hai. Wo kabhi 0 se **neeche** nahi jaata, to start 1 par rehta hai, aur total 0 hai. Hum 1 print karte hain. Agar code `tank <= 0` par reset karta, to start 2, 3 aur phir 4 par jaata, ek station jo maujood hi nahi.

**Aakhri start sach me kaam kyun karta hai?** Loop ne sirf `start` se `n` tak ke stations check kiye. `n` se ghoom kar `start - 1` tak chalne ka kya? Yahan ek "stays ahead" jaisa argument hai. Maan lo `P(j)` running total `d[1] + ... + d[j]` hai, `P(0) = 0` ke saath. Har baar start isliye hila kyunki running total us jagah se neeche gira jahan wo start shuru hua tha; to start hamesha `P` ke **ab tak ke sabse neeche wale point** ke theek baad baithta hai. Aakhri baar hilne ke baad tank phir kabhi 0 se neeche nahi gaya, to `P` aur neeche nahi gaya. To `P(start - 1)` poore circle par `P` ki sabse chhoti value hai.

Ab `start` se chalo. Kisi bhi station `j ≥ start` ke baad pahunchne par tank `P(j) - P(start - 1) ≥ 0` hai, kyunki `P(start - 1)` sabse neeche hai. Ghoomne ke baad, station `j < start` par tank `total + P(j) - P(start - 1)` hai, aur `P(j) - P(start - 1) ≥ 0` phir se, to tank kam se kam `total ≥ 0` hai. Har pahunch theek hai. **Running total ke sabse neeche point ke baad wala start har doosre start se aage rehta hai.**

**Ye sabse chhota kyun hai?** Usse pehle ka har start skip rule ne khatam kiya: purane start se uske failure point tak ka har block poora fail hota hai. To greedy ka start pehla station hai jo kabhi khatam nahi hua.

**C++: 64-bit tank ke saath 1 pass.**

```cpp
int start = 1;
long long tank = 0, total = 0;
for (int i = 1; i <= n; i++) {
    long long d = g[i] - c[i];
    total += d;
    tank += d;
    if (tank < 0) {
        start = i + 1;
        tank = 0;
    }
}
cout << (total >= 0 ? start : -1) << "\n";
```

Agar reset `i = n` par ho, to `start = n + 1`. Ye sirf tab hota hai jab total negative ho, to hum `-1` print karte hain aur namumkin station kabhi print nahi hota.

**Java: wahi `long` ke saath.**

```java
int start = 1;
long tank = 0, total = 0;
for (int i = 1; i <= n; i++) {
    long d = g[i] - c[i];
    total += d;
    tank += d;
    if (tank < 0) {
        start = i + 1;
        tank = 0;
    }
}
System.out.println(total >= 0 ? start : -1);
```

`g` aur `c` ko `long[]` me rakho, ya kam se kam `g[i] - c[i]` `long` me nikaalo, taaki koi kadam 32 bits me na ho.

## Code likho

Agar skip rule saaf hai, to code kuch lines ka hai. Pehle sanity checks:

- Kya `tank` aur `total` 64-bit hain?
- Kya reset `tank < 0` par hai, `tank <= 0` par nahi?
- Reset ke baad kya naya start `i + 1` aur tank 0 hai?
- Kya print se pehle total check hota hai, negative hone par `-1` ke saath?
- Kya print hua station 1-based hai?

[[code-tabs]]

Saare 5 programs 1 pass karte hain, current start se tank aur circle ka total rakhte hue. Wo start sirf tab hilaate hain jab tank 0 se neeche jaaye, aur total negative ho to `-1` print karte hain. C, C++ aur Java 64-bit integers use karte hain; JavaScript numbers 2^53 tak exact hain, 2 · 10^14 se bahut upar. Java `In` reader se padhta hai kyunki `Scanner` se 4 · 10^5 numbers dheeme honge.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur start ko koodte dekhte hain.

[[visual:cng-dry-run]]

Tank 4 hota hai, phir station 2 ke baad -1, to start 1 se seedhe 3 par koodta hai. Wahan se tank 2, 1, 2 aur 2 par rehta hai, aur total 1 par khatam hota hai. Station 3 print hota hai.

**Time complexity:** O(n). 1 pass, har station par 2 jod aur 1 comparison. `n = 2 · 10^5` par ye lagbhag 2 · 10^5 kadam hain, jabki brute force me 4 · 10^10 tak.

**Space complexity:** `g` aur `c` store karne ke liye O(n). Tum unhe jode me padh kar sirf `tank`, `total` aur `start` bhi rakh sakte ho, par `g` aur `c` alag lines par aate hain, to store karna aasaan hai.

Dilchasp observations:

- **Total tay karta hai "mumkin hai ya nahi".** Start sirf ye tay karta hai ki kahan.
- **1 failure starts ka poora block khatam karta hai.** Isiliye start sirf aage badhta hai.
- **Jawab running total ke sabse neeche point ke theek baad wala station hai.** Ye wahi hai jo greedy ka aakhri start.
- **0 theek hai, 0 se neeche nahi.** Comparison `<` hai, theek jaise statement kehta hai.

Humne kaise test kiya:

- Brute force, har start aazmaate hue, ne har chhota test check kiya.
- Example 1 aur `4 1 0 3` / `1 3 2 1` jaise tests sabse ameer station ko fail karate hain.
- Jin tests me stations theek utna dete hain jitna sadakein leti hain, ya jahan bahut stations par tank 0 hai, wo `<= 0` par reset ko pakadte hain.
- Jo tests total me 1 kg kam hain wo gayab total check ko pakadte hain.
- Jin tests me tank 5 · 10^9 ya zyada tak chadhta hai wo 32-bit tank ko pakadte hain.
- Jin tests ka jawab aakhri station ya uske paas hai wo loop ka ant check karte hain.

Aam galtiyan:

- Sabse zyada bachat gas wale station se shuru karna.
- Tank ko `int` me rakhna.
- Tank theek 0 hone par reset karna.
- Total check kiye bina start print karna.
- Sirf `start` se `n` tak chalana aur fikr karna ki ghoomne wala hissa check nahi hua. Wo safe hai, sabse neeche point wale argument se.

Is chapter ke related problems: `stepping-stones-reach-end` (ek running number jo batata hai kab tum phans gaye), `most-balanced-slices` (ek running balance jiske zeros jawab hain), aur `chai-stall-change` (ek aur walk jahan running stock rakhna hai aur pehla failure pakadna hai).

Interview follow-ups:

- **Agar tank ki capacity ki seema ho to?** Tab skip rule toot sakta hai, kyunki seema se upar ki gas bharte waqt kho jaati hai, to baad ka start proof ki ijaazat se behtar kar sakta hai. Candidates ko zyada dhyaan se simulate karna padega.
- **Agar Salim kisi bhi disha me chala sake to?** Ulte circle par bhi wahi pass chalao, sadakein 1 se shift karke, aur chhota jawab lo.
- **Agar sirf sabse chhota nahi, har kaam karne wala start chahiye to?** Wo theek wo stations `s` hain jahan `P(s - 1)` `P` ki sabse chhoti value ke barabar hai, jab total kam se kam 0 ho. Minimum dhoondho aur unhe list karo.
- **Agar wo tank me pehle se `t` kg ke saath shuru kare to?** Tab start tab kaam karta hai jab har running sum kam se kam `-t` ho. Har candidate se minimum running sum isi tarah track karo.
- **Agar bahut saare sawaal "kya main station `s` se shuru kar sakta hoon?" ka jawab dena ho to?** `P` aur ek prefix minimum aur suffix minimum pehle se nikaalo, phir har jawab O(1) hai.

**Revision card:** `tank += g[i] - c[i]`; agar `tank < 0`: `start = i + 1`, `tank = 0`; agar total kam se kam 0 hai to `start` print karo, warna `-1`. O(n), 64-bit. Proof: `i` par failure `i` tak ke har start ko khatam karta hai, aur aakhri start running total ke sabse neeche point ke baad baithta hai.

**Sirf aage badhne wala greedy tab safe hai jab har failure saabit kare ki har chhoda gaya chunaav bhi fail hota: yahan 1 khaali sadak starts ka poora block khatam karti hai, aur sabse ameer station bas ek lalchaane wala jaal hai.**
