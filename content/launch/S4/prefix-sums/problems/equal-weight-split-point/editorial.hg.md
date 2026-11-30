## Samasya

**`n` kamaaiyan `a[1..n]` di hain, jo negative ho sakti hain, sabse chhota `i` dhoondho jahan `a[1..i-1]` ka jod `a[i+1..n]` ke jod ke barabar ho. Value `a[i]` khud kisi side me nahi, aur khaali side ka jod 0 hai. Agar aisa `i` nahi, to `-1` print karo.**

```
Input:
6
4 -1 2 -3 7 2

Output:
5
```

Plot 5 ke liye paschim side plots 1 se 4 hai: `4 - 1 + 2 - 3 = 2`. Poorab side plot 6 hai: `2`. Dono 2 hain. Koi chhota plot kaam nahi karta, to jawab 5 hai.

## Samasya samjho

Turant code par mat koodo. Is samasya me 4 chhote niyam hain, aur har ek wo jagah hai jahan jaldi wala hal galat hota hai. Chalo unhe ek ek karke padhte hain.

Chune hue plot `i` ke liye zameen 3 hisson me batti hai:

- **Paschim:** plots 1 se `i - 1`. Ye bade bete ko jaate hain.
- **Plot `i`:** ye school ko jaata hai. **Ye kisi side me nahi.**
- **Poorab:** plots `i + 1` se `n`. Ye chhote bete ko jaate hain.

Batwara barabar hai jab `sum(west) = sum(east)`. Ab niyam:

- **Beech ka plot bahar hai.** Hum "plots 1 se `i`" ko "plots `i + 1` se `n`" se compare nahi karte. Ye zaroori hai; ye sabse aam galat padhaai hai.
- **Khaali side ka jod 0 hai.** `i = 1` ke liye paschim side me koi plot nahi, aur `i = n` ke liye poorab side me koi plot nahi. Unka total 0 hai, "undefined" nahi.
- **Kamaai negative ho sakti hai.** Nuksaan wala plot apni side ka total ghataata hai. To ek side ka total badhte hue bhi neeche ja sakta hai.
- **Hume sabse chhota barabar `i` chahiye.** Kai plots barabar ho sakte hain, aur hum paschim se pehla print karte hain. Agar koi barabar nahi, to `-1` print karte hain.

Hal ka dhaancha:

```
read n and a -> for i = 1, 2, ..., n: if sum(a[1..i-1]) == sum(a[i+1..n]) then print i and stop -> else print -1
```

Sawaal ye hai ki har `i` ke liye 2 jod jaldi kaise milein.

> **Note:** Jab statement kahe "`i` wala element kisi side ka nahi", to code se pehle 2 ranges unke theek siron ke saath likho: paschim `1..i-1`, poorab `i+1..n`. Phir unhe `i = 1` aur `i = n` par check karo, jahan ek range khaali hai.

### Input ke sawaal

- Kitne plots? **1 se 7 · 10^4 tak.**
- Ek kamaai kitni badi? **-10^9 se 10^9 tak.** Ek value `int` me aati hai.
- Kya kamaai 0 ya negative ho sakti hai? **Haan, dono.**
- Ek side ka total kitna bada ho sakta hai? **7 · 10^4 · 10^9 = 7 · 10^13 tak.** `int` sirf 2,147,483,647 tak rakhta hai, lagbhag 2.1 · 10^9. 10^9 ke teen plots hi use paar kar dete hain. To totals ko **64 bits** chahiye: C++ me `long long`, Java me `long`.

### Output ke sawaal

- Kya print karte hain? **1 integer:** 1 se `n` tak plot number, ya `-1`.
- Kya hamesha jawab hai? **Nahi.** Tab hum `-1` print karte hain.
- Agar kai plots barabar hon? **Sabse chhota.**
- `n = 1` ke saath? **Dono sides khaali, 0 = 0, to jawab 1 hai.**

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch pattiyan haath se aazmaate hain.

**Example 1:** `4 -1 2 -3 7 2` → `5`.

**Kyun ye example?** Isme negative kamaaiyan hain, aur jawab der se aata hai, 6 me se plot 5 par. Usse pehle ke har plot ko check karke rad karna padta hai, to dikhta hai ki seedha check kitna kaam karta hai.

**Example 2:** `3 0 0 3` → `2`.

**Kyun ye example?** Plot 2 aur plot 3 dono barabar hain. Ye test karta hai ki hum pehla, 2, print karein, aakhri, 3, nahi.

**Example 3:** `1 2 3` → `-1`.

**Kyun ye example?** Koi plot barabar nahi, to jawab `-1` hai. Ye dono khaali sides bhi dikhata hai: plot 1 0 ko 5 se compare karta hai, aur plot 3 3 ko 0 se.

Chalo index 0 se shuru karte hain aur Example 1 plot dar plot check karte hain. Code me array 0-based hai, to plot `i` `a[i - 1]` hai:

- Plot 1: paschim khaali, 0. Poorab `-1 + 2 - 3 + 7 + 2 = 7`. 0 ≠ 7.
- Plot 2: paschim `4`. Poorab `2 - 3 + 7 + 2 = 8`. 4 ≠ 8.
- Plot 3: paschim `4 - 1 = 3`. Poorab `-3 + 7 + 2 = 6`. 3 ≠ 6.
- Plot 4: paschim `4 - 1 + 2 = 5`. Poorab `7 + 2 = 9`. 5 ≠ 9.
- Plot 5: paschim `4 - 1 + 2 - 3 = 2`. Poorab `2`. 2 = 2. Barabar, ruko.

Jawab 5 hai. Paschim ke totals dekho: 0, 4, 3, 5, 2. Ye upar neeche jaate hain, negative kamaaiyon ki wajah se.

Observations:

- **Paschim side har step par 1 plot badhti hai.** Plot `i` se plot `i + 1` par jaate hue paschim side ko plot `i` milta hai. To uska total theek `a[i]` se badalta hai.
- **Poorab side har step par 1 plot khoti hai.** Plot `i` se plot `i + 1` par jaate hue poorab side plot `i + 1` kho deti hai.
- **Dono sides ranges hain.** Paschim ek prefix hai, `1..i-1`, aur poorab ek suffix, `i+1..n`. Suffix "sab kuch" minus ek prefix hai.
- **Hum pehle barabar plot par ruk sakte hain.** Uske baad kuch maayne nahi rakhta.

### Brute force

Seedha tareeka har plot ke liye dono sides dobara jodta hai.

```
for i from 1 to n:
    west = a[1] + ... + a[i - 1]
    east = a[i + 1] + ... + a[n]
    if west == east: print i and stop
print -1
```

Ye sahi hai: ye har plot ko order me theek niyam se check karta hai, aur pehle barabar par rukta hai.

Kitna kaam hai? Har plot ke liye 2 jod milkar `n - 1` values chhoote hain. Jab koi plot barabar na ho, ya pehla barabar plot poorab ke sire ke paas ho, to ye saare `n` plots ke liye hota hai: lagbhag `n · n = 7 · 10^4 · 7 · 10^4 = 4.9 · 10^9` jod. C++ program ko iske liye kai second chahiye, aur limit 1 second hai. Hamara `brute.py` ise chhote tests check karne ke liye use karta hai.

**Complexity ke dabbe.** Brute force O(n^2) hai. Behtar dabba O(n) hai: ek pass, aur har plot par O(1) kaam. Iske liye har side ka total ek table se O(1) me aana chahiye. Wo table lesson ka prefix sum hai.

> **Note:** "Range ka jod, bahut saari ranges ke liye" prefix sum ka ishaara hai. Yahan har `i` ke liye ranges ek prefix aur ek suffix hain, to hume `n` range sums chahiye, aur har ek O(1) ka hona chahiye.

### Optimal

Ek baar prefix sums banao:

```
pre[0] = 0
pre[i] = pre[i - 1] + a[i]      (pre[i] = total of plots 1..i)
```

Example 1 ke liye:

```
i:       0   1   2   3   4   5   6
a[i]:        4  -1   2  -3   7   2
pre[i]:  0   4   3   5   2   9  11
```

Ab har side ek lookup hai:

```
west(i) = pre[i - 1]            plots 1..i-1
east(i) = pre[n] - pre[i]       plots i+1..n
```

Poorab side "saare plots", `pre[n]`, minus "plots 1 se `i`", `pre[i]` hai. Ye plot `i` ko bhi hata deta hai, jo bilkul sahi hai, kyunki plot `i` school ko jaata hai. Ye lesson ka range sum `pre[r] - pre[l - 1]` hai, `l = i + 1` aur `r = n` ke saath.

Khaali sides check karo. `i = 1` ke liye `west = pre[0] = 0`. `i = n` ke liye `east = pre[n] - pre[n] = 0`. Slot `pre[0] = 0` aur formula bina special case ke 0 dete hain.

Chalo Example 1 table ke saath chalate hain:

- Plot 1: `pre[0] = 0` vs `pre[6] - pre[1] = 11 - 4 = 7`. Nahi.
- Plot 2: `pre[1] = 4` vs `11 - 3 = 8`. Nahi.
- Plot 3: `pre[2] = 3` vs `11 - 5 = 6`. Nahi.
- Plot 4: `pre[3] = 5` vs `11 - 2 = 9`. Nahi.
- Plot 5: `pre[4] = 2` vs `11 - 9 = 2`. Haan, 5 print karo.

Wahi numbers jo haath se aaye, par har check loop ki jagah 1 ghatav hai.

Aur Example 2, `3 0 0 3`: `pre = 0 3 3 3 6`. Plot 1: 0 vs `6 - 3 = 3`. Plot 2: 3 vs `6 - 3 = 3`. Barabar, to hum 2 print karke rukte hain. Hum plot 3 tak kabhi nahi pahunchte, jo bhi barabar hai, to rukne se "pehla" niyam muft me nibhta hai.

**Bina array ka version.** Hume sirf `pre[i - 1]` aur `pre[n]` chahiye. To ek chalta hua `west` aur `total` rakho: `west = 0` se shuru karo. Har plot ke liye `east = total - west - a[i]`. Compare karo, phir `a[i]` ko `west` me jodo. Ye O(1) extra jagah leta hai. Dono versions O(n) hain, aur reference array rakhta hai kyunki dry run me use dekhna aasan hai.

**Ye sahi kyun hai?** `pre` ki definition se `pre[i - 1]` theek plots `1..i-1` ka total hai, aur `pre[n] - pre[i]` theek plots `i+1..n` ka total, to har check khud barabari ka niyam hai. Hum `i = 1, 2, ..., n` order me check karte hain aur pehle paas hone wale par rukte hain, to print hua plot sabse chhota barabar plot hai. Agar koi paas nahi hota, to har plot check hua, to `-1` sahi hai.

Ab lalchaane wale galat raaste.

Pehla galat raasta plot `i` ko ek side me ginta hai: ye `pre[i]` ko `pre[n] - pre[i]` se compare karta hai. Ye "plots 1 se `i`" banaam "plots `i + 1` se `n`" hai, ek alag sawaal. **Lekin ye galat jawab hai!** Example 1 par `2 · pre[i]` ko `pre[6] = 11` ke barabar hona padega, jo odd hai, to ye 5 ki jagah `-1` print karta hai. Patti `2 0 2` par sahi jawab plot 2 hai (2 vs 2), par ye version plot 1 kehta hai, kyunki `pre[1] = 2` `4 - 2 = 2` ke barabar hai. Seekh: dono ranges unke siron ke saath likho, `1..i-1` aur `i+1..n`, aur har ek ko table par alag se map karo.

Doosra galat raasta totals `int` me rakhta hai. Chhote tests paas hote hain, kyunki unke totals chhote hain. 10^9 ke 5 plots ke saath paschim total 5 · 10^9 hai, jo 2,147,483,647 se zyaada hai. C++ me signed `int` overflow undefined behaviour hai. Java me ye 2^32 = 4,294,967,296 se ghoom jaata hai: 5 · 10^9 ban jaata hai 5,000,000,000 − 4,294,967,296 = 705,032,704. To patti `10^9 10^9 10^9 10^9 10^9 7 705032704` par plot 7 ka check theek hai, par plot 6 5 · 10^9 ko 705032704 se compare karta hai, aur `int` me wo barabar dikhte hain. Program 6 print karta hai, jabki sahi jawab `-1` hai. Ilaaj hai `pre` aur dono sides ke liye 64-bit type. `long long` lagbhag 9.2 · 10^18 tak rakhta hai, 7 · 10^13 se bahut upar.

> **Note:** `int` chunne se pehle sabse badi value ko sabse badi ginti se guna karo: 10^9 · 7 · 10^4 = 7 · 10^13. Agar ye lagbhag 2 · 10^9 se aage jaaye, to har jod ke liye C++ me `long long` aur Java me `long` use karo, aur us array ke liye bhi jo jod store karta hai.

Teesra galat raasta rukna bhool jaata hai. Ye saare plots par loop karta hai aur har barabar plot par `answer = i` likhta hai. Aakhir me `answer` me **aakhri** barabar plot hota hai. Example 2 par ye 2 ki jagah 3 print karta hai. Ya to pehle match par `break` karo, ya `answer = i` sirf tab likho jab `answer` abhi bhi `-1` ho.

Chautha galat raasta ek early stop hai jo chaalaak lagta hai: "paschim side badhti hai aur poorab side ghat-ti hai, to jab paschim poorab se bada ho jaaye, baad ka koi plot barabar nahi ho sakta". **Ye sirf tab sach hai jab saari kamaaiyan positive hon.** Example 1 me paschim total 0, 4, 3, 5, 2 jaata hai. Plot 4 par ye 9 ke saamne 5 hai, aur phir plot 5 par 3 ke nuksaan ki wajah se 2 par gir jaata hai. Negative values ke saath use karne layak koi order nahi, to pehle barabar plot tak har plot check karna padega.

Aakhri galat raasta khud brute force hai C++ ya Java me. Ye sahi hai aur saare chhote tests paas karta hai, par bina barabar plot wale 7 · 10^4 plots par ise lagbhag 4.9 · 10^9 jod chahiye, aur judge ise rok deta hai.

**C++: 64 bits me prefix sums.**

```cpp
vector<long long> pre(n + 1, 0);
for (int i = 1; i <= n; i++) {
    pre[i] = pre[i - 1] + a[i - 1];
}
int answer = -1;
for (int i = 1; i <= n; i++) {
    long long left = pre[i - 1];
    long long right = pre[n] - pre[i];
    if (left == right) {
        answer = i;
        break;
    }
}
```

`a` ek `vector<long long>` hai, to `pre[i - 1] + a[i - 1]` 64 bits me hota hai. Agar `a` `vector<int>` hota, to bhi yahan jod 64-bit hota, kyunki `pre[i - 1]` `long long` hai aur C++ doosri side ko chauda kar deta hai. Par jo bhi cheez jod me hissa le use `long long` rakhna sabse safe hai. `break` jawab ko pehla barabar plot banata hai.

**Java: wahi steps.**

```java
long[] pre = new long[n + 1];
for (int i = 1; i <= n; i++) {
    pre[i] = pre[i - 1] + a[i - 1];
}
int answer = -1;
for (int i = 1; i <= n; i++) {
    long left = pre[i - 1];
    long right = pre[n] - pre[i];
    if (left == right) {
        answer = i;
        break;
    }
}
```

Values `in.nextLong()` se ek `long[]` me padhi jaati hain. `answer` `int` rehta hai, kyunki ye 1 se `n` tak ka plot number hai, ya `-1`. Java 2 `long` values ko `==` se value ke hisaab se compare karta hai, to check exact hai.

**Python aur JavaScript.** Python ke integers ki koi limit nahi, to wahi code bina koi type chune sahi hai. JavaScript numbers ko 64-bit floating point me rakhta hai, jo 2^53 tak, lagbhag 9 · 10^15, har poora number exact rakhta hai. Hamare totals 7 · 10^13 se neeche rehte hain, to yahan saadhe numbers exact hain. Isse bade totals ke liye tum `BigInt` par jaoge.

## Code likho

Plan 2 loops ka hai. Submit se pehle sanity checks:

- Kya `pre` me `n + 1` slots hain, `pre[0] = 0` ke saath?
- Kya `pre` 64-bit array hai, aur dono sides 64-bit hain?
- Kya paschim side `pre[i - 1]` aur poorab side `pre[n] - pre[i]` hai, taaki plot `i` kisi me na ho?
- Kya `i` 1 se `n` tak chalta hai, dono shaamil, taaki dono khaali sides check hon?
- Kya loop pehle barabar plot par rukta hai?
- Kya koi plot barabar na hone par `-1` print hota hai?

[[code-tabs]]

C++ aur Java code line dar line milte hain: kamaaiyan padho, ek pass me `pre` banao, phir plots par chalo aur pehle barabar par ruko. C version padhte padhte `pre` banata hai, `scanf("%lld", ...)` se `long long` me. JavaScript version saadhe numbers use karta hai, jo 2^53 se neeche exact hain.

## Jaancho aur seekho

Chalo code ko Example 1, `4 -1 2 -3 7 2`, par chalate hain. Pehle hum `pre` ko bharte dekhte hain, phir har plot ka check 2 lookups ki tarah, jab tak plot 5 barabar na ho.

[[visual:split-dry-run]]

`pre` aakhir me `0 4 3 5 2 9 11` banta hai. Plots 1 se 4 0 ko 7 se, 4 ko 8 se, 3 ko 6 se aur 5 ko 9 se compare karte hain. Plot 5 2 ko 2 se compare karta hai, aur program 5 print karke ruk jaata hai.

**Time complexity:** `pre` banane me O(n), phir zyaada se zyaada `n` checks, har ek O(1), to kul O(n). n = 7 · 10^4 ke liye ye lagbhag 1.4 · 10^5 steps hain, brute force ke 4.9 · 10^9 ke saamne.

**Space complexity:** `pre` ke liye O(n), ya chalte total wale version me O(1) extra.

Dilchasp observations:

- **Suffix sum ek total minus ek prefix sum hai.** Poorab side ke liye kabhi doosra array nahi chahiye.
- **`pre[0] = 0` aur `pre[n] - pre[n] = 0` dono khaali sides sambhaalte hain**, bina special case ke.
- **Negative values koi bhi order khatam kar deti hain.** Positive numbers ke jod sirf badhte hain, jo two pointers ya early stop jaisi tricks deta hai. Data me nuksaan ho to har candidate check karna padta hai.
- **Yahi pattern kai problems me "balance point" dhoondhta hai**: seesaw ka beech, wo din jahan pehle aur baad ki bikri mile, ya string ko 2 barabar hisson me kaatne ki jagah.

Humne kaise test kiya:

- Brute force, har plot ke liye dono sides jodkar, ne har chhota test check kiya.
- Kai barabar plots wali pattiyan aakhri print karne ko pakadti hain.
- `2 0 2` jaisi pattiyan plot `i` ko paschim side me ginne ko pakadti hain.
- Theek 2^32 se alag totals `int` sums ko pakadte hain, jo ghoom kar ek hi value ban jaate hain.
- Sirf plot 1 par ya sirf plot `n` par barabar pattiyan dono khaali sides check karti hain.
- Nuksaan wali pattiyan check karti hain ki koi early stop na ho.
- 7 · 10^4 plots bina barabar plot ke, ya poorab ke sire ke paas barabar plot ke saath, O(n^2) brute force ko pakadte hain.

Aam galtiyan:

- `pre[i]` ko `pre[n] - pre[i]` se compare karna, taaki plot `i` paschim side me gina jaaye.
- `pre` ya 2 sides ke liye `int` use karna.
- `break` bhoolna, taaki aakhri barabar plot print ho.
- Paschim side bada hone par jaldi rukna, jo negative values ke saath galat hai.
- `pre` ko sirf `n` slots lamba banana aur plot 1 ke liye `pre[-1]` padhna.

Is chapter ki related problems: `rainfall-range-totals` (`pre[r] - pre[l - 1]` se range sums), `lowest-wallet-start` (chalta prefix jo negative ho sakta hai) aur `fair-removal-count` (hataaye gaye element ke dono taraf prefix sums, is samasya ka mushkil rishtedaar).

Interview follow-ups:

- **Agar har barabar plot chahiye, sirf pehla nahi?** `break` hatao aur har barabar `i` ikattha karo. Ye phir bhi O(n) hai.
- **Agar school ka plot ek side, paschim, ka ho?** Tab `pre[i]` ko `pre[n] - pre[i]` se compare karo. Ye upar wala "pehla galat raasta" hai, jo us doosre sawaal ke liye sahi hai. Statement do baar padho.
- **Agar saari kamaaiyan positive hon?** Tab paschim total sirf badhta hai aur poorab total sirf ghat-ta hai, to zyaada se zyaada ek barabar plot hai, aur jaise hi paschim poorab se bada ho tum ruk sakte ho. Wahi O(n), ek early exit ke saath.
- **Agar patti ek ek plot karke di jaaye aur tum use store na kar sako?** Total ke liye use ek baar padho, phir chalte paschim total ke saath dobara padho. Agar ise sirf ek baar padha ja sake, to prefix sums store karo, kyunki total aakhir tak pata nahi hota.
- **Agar 2 beton ki jagah 3 hon, aur pita 2 plots school ko dein?** Tab tum 3 barabar hisson wale 2 cut points `i < j` dhoondhte ho, jo ek kadam aage hai: prefix sums plus ginti, O(n) me.

**Revision card:** `pre[0] = 0`, `pre[i] = pre[i - 1] + a[i]` 64 bits me; plot `i` barabar hai jab `pre[i - 1] == pre[n] - pre[i]`; 1 se scan karo aur pehle par ruko; O(n); `a[i]` ko kabhi kisi side me mat gino, kabhi `int` me mat jodo, kabhi aakhri match print mat karo, aur jab values negative ho sakti hon to kabhi jaldi mat ruko.

**Pehle har side ko ek exact range ki tarah likho; phir ek total aur ek prefix array har side ko ek ghatav me badal dete hain.**
