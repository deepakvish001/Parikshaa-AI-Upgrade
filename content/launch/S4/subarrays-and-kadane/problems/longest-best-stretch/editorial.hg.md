## Samasya

**`n` dino ke profits `p[1..n]` diye hain (kuch negative ya 0 ho sakte hain). Lagaatar dino ke daur ka sabse bada total print karo, aur us total wale saare daur me sabse zyada din.**

```
Input:
7
2 -2 2 0 -5 1 1

Output:
2 4
```

Koi daur 2 se zyada ka nahi. Par 6 daur ka total theek 2 hai: akela din 1, akela din 3, din 1 se 3, din 3 se 4, din 6 se 7, aur din 1 se 4 (`2 - 2 + 2 + 0 = 2`). Inme sabse lamba din 1 se 4 hai, 4 dino ke saath. To hum `2 4` print karte hain.

## Samasya samjho

Turant code par mat koodo. Ye lesson wali maximum subarray samasya hai, 1 extra sawaal ke saath, aur saari saavdhaani usi extra sawaal me lagti hai.

**Daur** ek subarray hai: ek pehla din `lo`, ek aakhri din `hi` jahan `lo ≤ hi`, aur beech ka har din. Uska total un dino ka jod hai, aur uski **length** `hi - lo + 1` hai. Hume 2 cheezein chahiye:

1. **`S`**, kisi bhi daur ka sabse bada total.
2. **`L`**, un daur me sabse badi length jinka total theek `S` hai.

Same total wale kai daur kyun ho sakte hain? Kyunki 2 tarah ke din length badalte hain par total nahi:

- **0 wale din.** Daur me 0 jodne se total wahi rehta hai.
- **Cancel hone wale blocks.** 2 ka faayda phir 2 ka nuksaan, ya `-1, 1`, jodkar 0 hote hain. Aisa block daur se chipkaane par total wahi rehta hai aur din badhte hain.

Isi liye yahan ties asli hain, koi kona-case nahi. Example 1 me 6 daur 2 par tie hain.

Wo details jo output tay karti hain:

- **Daur me kam se kam 1 din hota hai.** Khaali daur allowed nahi, to jab har profit negative ho, `S` sabse bada akela profit hai, negative, aur `L` 1 hai.
- **`L` `S` ka hai.** Hume **sabse acche total wala** sabse lamba daur chahiye, na ki kul milaakar sabse lamba daur, aur na hi pehle mile best daur ki length.
- **Hum 2 numbers print karte hain:** `S`, phir `L`.

Hal ka dhaancha, hal jaanne se pehle:

```
read p -> largest total S -> longest run with total exactly S -> print S and L
```

> **Note:** Jab samasya jode "aur ties me sabse lamba (ya sabse chhota, ya sabse pehla)", to tie ka niyam algorithm ka hissa ban jaata hai, aakhri touch nahi. Jaldi poocho: **kaunse inputs ties banaate hain?** Yahan zeros aur cancel hone wale blocks. Phir pakka karo ki tareeke ka har kadam wo jaankari rakhe jo tie ke niyam ko chahiye.

### Input ke baare me sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Ek profit kitna bada? **-10^9 se 10^9 tak.** Negative, 0 aur positive sab allowed hain.
- Ek total kitna bada ho sakta hai? **Size me `2 · 10^5 · 10^9 = 2 · 10^14` tak.** Iske liye C++ me `long long` aur Java me `long` chahiye. Length zyada se zyada `n` hai, to uske liye `int` theek hai.

### Output ke baare me sawaal

- Kya `S` negative ho sakta hai? **Haan,** jab har din nuksaan hua.
- Kya `S` 0 ho sakta hai? **Haan,** jaise jab sabse accha jo mil sake wo 0 wala din ho.
- Kya output unique hai? **Haan.** `S` tay hai, aur total `S` wali sabse badi length tay hai. Hum ye print nahi karte ki kaunse din.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 7`, profits `2 -2 2 0 -5 1 1` → `2 4`.

**Kyun ye example?** Isme ek cancel hone wala block (`2, -2`) hai, ek 0 wala din hai, aur sabse accha total 2 pehle 1 din ke daur me aata hai. Jo program pehla best daur rakhta hai wo `2 1` print karta hai. Jo program running total 0 hote hi naya shuru karta hai wo din 1 aur 2 kaat deta hai aur `2 2` print karta hai. Sirf saavdhaan tie handling `2 4` deti hai.

**Example 2:** `n = 5`, profits `-3 -1 -4 -1 -6` → `-1 1`.

**Kyun ye example?** Har din nuksaan hai. Sabse accha daur 1 din hai, din 2 ya din 4 ka -1. Lambe daur sirf nuksaan jodte hain. Jo program apna best 0 se shuru karta hai wo `0 0` print karta hai, bina dino ka daur.

**Example 3:** `n = 6`, profits `0 3 0 -1 1 0` → `3 6`.

**Kyun ye example?** Sabse accha total 3 akele din 2 se milta hai, par dono taraf ke 0 aur `-1, 1` block poori list ke liye total 3 hi rakhte hain. Jawab wala daur 3 se pehle shuru hota hai aur uske baad khatam. Ye check karta hai ki hum shuruaat ke 0 se bhi aage badhte hain.

Chalo Example 1 par index 0 se shuru karte hain aur lesson ka idea use karte hain: har din ke liye, **us din khatam hone wala** sabse accha daur. Hum ye bhi likhte hain ki wo kitna lamba hai.

- Din 1, profit 2: daur akela din 1 hai. Total 2, length 1.
- Din 2, profit -2: din 1 se badhao: total 0, length 2. Ya naya shuru karo: -2. Badhana behtar hai.
- Din 3, profit 2: din 2 par khatam hone wale daur ka total 0 hai. Badhao: total 2, length 3. Naya shuru karo: total 2, length 1. **Total same, par badhana lamba hai.**
- Din 4, profit 0: badhao: total 2, length 4.
- Din 5, profit -5: badhao: -3, length 5. Naya shuru karo: -5. Badhao.
- Din 6, profit 1: din 5 par khatam hone wala daur -3 hai, nuksaan. Naya shuru karo: 1, length 1.
- Din 7, profit 1: badhao: 2, length 2.

Sabse accha total 2 hai, lengths 1 (din 1), 3 (din 3), 4 (din 4) aur 2 (din 7) ke saath. Sabse lambi 4 hai.

Observations:

- **Seedha Kadane `S` pehle hi dhoondh leta hai.** Sawaal sirf ye hai ki length sahi kaise rakhein.
- **Din 3 par Kadane ke andar hi ek tie tha:** "naya shuru karo" aur "badhao" ne same total diya. Badhane ne zyada din rakhe. To jab purana total theek 0 ho, hume **badhana** hai.
- **Dino ke beech bhi ek tie tha:** din 1, 3, 4 aur 7 ke totals sab 2 the. Hume **sabse lamba** rakhna hai, pehla nahi.
- **Best ko ek asli daur se shuru karna chahiye,** din 1, kyunki har total negative ho sakta hai.

### Brute force

Seedha tareeka: har pehle din `lo` ke liye, daur ko running total ke saath 1 din karke badhao, aur har daur ko best se compare karo.

```
best = p[1], bestLen = 1
for lo = 1 to n:
    total = 0
    for hi = lo to n:
        total = total + p[hi]
        len = hi - lo + 1
        if total > best or (total == best and len > bestLen):
            best = total, bestLen = len
print best, bestLen
```

Ye saaf taur par sahi hai: ye har daur ko theek ek baar dekhta hai aur 2 niyam seedhe lagaata hai. Running total har daur ko O(1) banaata hai, to ye `n(n + 1)/2` kadam hai.

Ye kitna dheema hai? `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^10` kadam hai. Tez C++ ko bhi kai second chahiye, aur limit 1 second hai. Chhote tests par ye perfect checker hai; ye hamara `brute.py` hai.

### Optimal

Kadane maujooda din `i` ke liye din `i` par khatam hone wale daur ka sabse accha total rakhta hai. Ise `cur` kaho, aur uski length `curLen`. Lesson ka niyam hai "naya shuru karo ya badhao":

```
cur(i) = max(p[i], cur(i - 1) + p[i])
```

Badhana tab jeet ta hai jab `cur(i - 1) > 0`. Naya shuru karna tab jeet ta hai jab `cur(i - 1) < 0`. Aur jab `cur(i - 1) = 0`, dono same total dete hain, `p[i]`. Yahi wo tie hai jo humne din 3 par dekha. Badhana `curLen(i - 1) + 1` din deta hai, naya shuru karna 1 din. To **0 par hum badhaate hain**:

```
if cur >= 0:  cur = cur + p[i], curLen = curLen + 1     // extend (also on exactly 0)
else:         cur = p[i],       curLen = 1               // start fresh
```

Phir jawab 2 hisson wale niyam se update hota hai:

```
if cur > best or (cur == best and curLen > bestLen):
    best = cur, bestLen = curLen
```

`cur` aur `best` dono din 1 se shuru hote hain: `cur = best = p[1]`, `curLen = bestLen = 1`.

Chalo Example 3, `0 3 0 -1 1 0`, chalaate hain:

- Din 1: `cur = 0`, length 1. `best = 0`, length 1.
- Din 2, profit 3: purana `cur` 0 hai, to badhao: `cur = 3`, length 2. Bada: `best = 3`, length 2.
- Din 3, profit 0: badhao: 3, length 3. Barabar aur lamba: `best = 3`, length 3.
- Din 4, profit -1: badhao: 2, length 4. Chhota, koi badlaav nahi.
- Din 5, profit 1: badhao: 3, length 5. Barabar aur lamba: length 5.
- Din 6, profit 0: badhao: 3, length 6. Barabar aur lamba: length 6.

Hum `3 6` print karte hain. Dhyaan do ki din 2 ne din 1 ke 0 se badhaaya. "0 par naya shuru karo" ke saath daur din 2 se shuru hota aur jawab `3 5` hota.

**Ye sahi kyun hai?** Prefix sums se ise saaf dekhne ka tareeka hai. Maano `pre[0] = 0` aur `pre[i] = p[1] + ... + p[i]`. Daur `lo..hi` ka total `pre[hi] - pre[lo - 1]` hai. Ek tay ant `hi` ke liye, sabse accha total `hi` par khatam hota hai aur `pre[0..hi - 1]` me **sabse chhote** prefix sum ke theek baad shuru hota hai. Kadane ka `cur` theek `pre[hi] - (that minimum)` hai: ye theek tab naya shuru karta hai jab running total 0 se neeche jaaye, yaani jab `pre[hi - 1]` purane minimum se **strictly** neeche gire. Jab `pre[hi - 1]` sirf purane minimum ke barabar ho (running total theek 0), to ye purani, pehle wali shuruaat rakhta hai. To `cur` hamesha **sabse pehle** sabse chhote prefix sum ke theek baad shuru hota hai, jo `hi` par khatam hone wala sabse acche total ka **sabse lamba** daur hai.

Ab, agar `hi` par khatam hone wale daur ka total global best `S` hai, to uski shuruaat ek sabse chhote prefix sum par honi chahiye (koi aur shuruaat bada total mumkin chhod deti). To `hi` par khatam hone wala total `S` ka sabse lamba daur theek wahi hai jo din `hi` par `cur` aur `curLen` batate hain. `cur = S` wale saare `hi` me sabse lamba lene se `L` milta hai. 2 hisson wala update yahi karta hai.

Ab lalchaane wale galat mod.

Pehla hai seedha Kadane update, `if (cur > best)`. Ye `S` ekdam sahi dhoondhta hai. Example 1 par ye din 1 par length 1 ke saath `best = 2` likhta hai, aur baad ke 2 total wale daur **bade** nahi, sirf barabar hain, to wo use kabhi nahi badalte. Ye `2 1` print karta hai. **Par ye galat jawab deta hai!** Sabak: tie ke niyam ko comparison me apni alag branch chahiye. Akela "bada" pehle wale ko rakhta hai; yahan hume "bada, ya barabar aur lamba" chahiye.

Doosra hai running total **positive na ho** to naya shuru karna, `if (cur > 0) extend else start fresh`. Kadane ke kai version aise likhe jaate hain, aur sirf total ke liye isse koi farak nahi padta. Par Example 1 par din 2 running total ko theek 0 par chhodta hai, to din 3 naya shuru karta hai aur din 1 aur 2 kho deta hai. Sabse accha total 2 phir lengths 1, 1, 2 aur 2 ke saath milta hai, aur program `2 2` print karta hai. Sabak: jab 2 choices us value par tie hon jise tum optimise kar rahe ho, to wo chuno jo tie ke niyam ke liye behtar ho. 0 ka total kuch kharch nahi karta, to uske din muft hain.

Teesra hai best ko 0 aur length 0 se shuru karna, "abhi kuch nahi mila". Kisi positive profit ke saath ye kismat se chal sakta hai. Example 2 par koi daur 0 tak nahi pahunchta, to program `0 0` print karta hai, ek khaali daur, jo statement mana karta hai. Poore chapter ka sabak: `best` ko ek asli daur se shuru karo, din 1, ya har mumkin total se neeche, jaise `LLONG_MIN` ya `Long.MIN_VALUE`.

> **Note:** "Sabse acche total wala sabse lamba daur" ke liye `cur >= 0` par badhao aur `cur > best || (cur == best && curLen > bestLen)` par update karo. "Sabse acche total wala sabse chhota daur" ke liye ulta karoge: `cur <= 0` par naya shuru karo aur chhoti length ko pasand karo. Operator tie ka niyam uthata hai.

**C++: lengths ke saath Kadane, `long long` totals.**

```cpp
long long cur = p[0], best = p[0];
int curLen = 1, bestLen = 1;
for (int i = 1; i < n; i++) {
    long long x = p[i];
    if (cur >= 0) { cur += x; curLen++; }
    else { cur = x; curLen = 1; }
    if (cur > best || (cur == best && curLen > bestLen)) {
        best = cur; bestLen = curLen;
    }
}
cout << best << " " << bestLen << "\n";
```

Update har din ke baad hota hai, din 1 ki values loop se pehle set hoti hain. Lengths `int` rehti hain kyunki wo kabhi `n = 2 · 10^5` se aage nahi jaati.

**Java: wahi `long` ke saath.**

```java
long cur = p[0], best = p[0];
int curLen = 1, bestLen = 1;
for (int i = 1; i < n; i++) {
    long x = p[i];
    if (cur >= 0) { cur += x; curLen++; }
    else { cur = x; curLen = 1; }
    if (cur > best || (cur == best && curLen > bestLen)) {
        best = cur; bestLen = curLen;
    }
}
System.out.println(best + " " + bestLen);
```

Profits ko `in.nextLong()` se `long[]` me padho. Java me 2 `long` variables par `cur == best` numbers compare karta hai, to ye safe hai; 2 `Long` objects par ye safe nahi hota, wahan references compare hote hain.

## Code likho

Agar tie ke 2 niyam saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya `cur`, `best` din 1 se length 1 ke saath shuru hote hain, 0 se nahi?
- Kya badhane ka test `cur >= 0` hai, taaki 0 ka total apne din rakhe?
- Kya update "bada" aur "barabar aur lamba" dono ko dhakta hai?
- Kya totals 64-bit hain?
- Kya pehle `S` print hota hai, phir `L`?

[[code-tabs]]

Saare 5 programs 1 pass karte hain, 4 values rakhte hain (`cur`, `curLen`, `best`, `bestLen`), non-negative running total par badhaate hain aur bade total par ya zyada dino wale barabar total par update karte hain. C++, Java aur C 64-bit totals use karte hain; JavaScript numbers 2^53 tak, lagbhag 9 · 10^15, exact hain, to 2 · 10^14 ke totals safe hain, aur `===` unhe exact compare karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki daur cancel hone wale block aur 0 ke beech se kaise badhta hai.

[[visual:longest-run-dry-run]]

Running total 2, 0, 2, 2, -3, 1, 2 chalta hai, lengths 1, 2, 3, 4, 5, 1, 2 ke saath. Sabse accha total 2 pehle 1 din ke saath dikhta hai, phir 3 din, phir 4 din; aakhir ka 2 din ka daur sirf tie karta hai, aur chhota hai. Program `2 4` print karta hai.

**Time complexity:** O(n). Har din kuch comparisons ke saath 1 pass. `n = 2 · 10^5` ke liye ye lagbhag 10^6 kadam hai, jabki brute force `2 · 10^10`.

**Space complexity:** profits rakhne ke liye O(n), ya O(1) agar padhte-padhte update karo, jaise C aur JavaScript programs karte hain.

Dilchasp observations:

- **Ties zeros aur cancel hone wale blocks se aate hain.** Aise kisi bhi input ko tie ka niyam chahiye, aur unse bhare tests.
- **Kadane ka apna ek tie `cur = 0` par hai.** "Badhao" aur "naya shuru karo" same total dete hain; tie ka niyam tay karta hai kaunsa.
- **Kadane bhes badla hua prefix-sum minimum hai.** `cur` = `pre[i]` minus pehle ka sabse chhota prefix sum; 0 par badhane ka matlab sabse pehla sabse chhota rakhna.
- **`S` aur `L` ko alag comparisons chahiye.** `S` ko sirf `>` se matlab hai, `L` ko barabar wala case chahiye.
- **Asli din se shuru karo.** Saare negative profits ke saath jawab 1 din hai, kabhi 0 din nahi.

Humne kaise test kiya:

- Brute force ne, har daur running total ke saath aazmaakar, har chhota test check kiya.
- Sirf -1..1 ke profits, aadhe zeros, `x, -x` jaisi jodiyan, aur cancel hone wale blocks se jude 1 acche block ki copies wale tests ties se bhare hain. Ye "pehla best daur rakho" aur "0 par naya shuru karo" dono ko pakadte hain.
- Jin tests me har profit negative hai wo `best = 0` ko pakadte hain.
- Jin tests me saare profits 0 hain wo jawab `0 n` check karte hain.
- 10^9 ke profits wale tests totals ko 2^31 ke paar le jaate hain.
- `n = 2 · 10^5` wale tests kuch bhi quadratic ko bahar karte hain.

Aam galtiyan:

- Sirf `cur > best` par update karna, jo pehle best daur ki length batata hai.
- `cur <= 0` par naya shuru karna, jo muft ke din phenk deta hai.
- `best` ko 0 aur `bestLen` ko 0 se shuru karna.
- Daur badhne par length update karna bhoolna.
- Totals ko `int` me rakhna.
- Total `S` wale sabse lambe daur ki jagah kul milaakar sabse lamba daur print karna.

Is chapter ki related samasyaayein: `pick-or-block-best` (sabse acchi subsequence ke saath Kadane), `cricket-best-spell` (sabse acche block ki jagah ke saath Kadane), aur `positive-stretches-count` (positive total wale daur ginna).

Interview follow-ups:

- **Agar us sabse lambe best daur ka pehla aur aakhri din print karna ho to?** `curStart` rakho, naya shuru karte waqt use `i` set karo, aur `bestLen` ke saath `curStart` aur `i` save karo.
- **Agar ties me sabse chhota daur chahiye to?** `cur <= 0` par naya shuru karo aur `cur == best && curLen < bestLen` par update karo. Tab daur **sabse aakhri** sabse chhote prefix sum ke baad shuru hota hai.
- **Agar `S` tak pahunchne wale daur ki ginti chahiye to?** Har ant ke liye gino ki pehle ke kitne prefix sums maujooda minimum ke barabar hain; minimum ke aane ka counter rakho, aur naya strict minimum aane par use reset karo.
- **Agar din ek gola banaayein to?** Tab sabse accha daur ghoom kar aa sakta hai. Circular trick use karo, total minus sabse chhota daur, aur wahan bhi lengths ka dhyaan rakho. Wo `circular-ring-best-sum` hai.
- **Agar daur me kam se kam `k` din hon to?** `pre[i - k]` ke running minimum ke saath prefix sums use karo. Wo `best-stretch-min-length-k` hai.

**Revision card:** din 1 se lengths ke saath Kadane; `cur >= 0` ho to badhao, `cur < 0` ho to naya shuru karo; `cur > best` ya `cur == best && curLen > bestLen` par update karo; kabhi 0 se shuru mat karo; O(n), 64-bit; ties zeros aur cancel hone wale blocks se aate hain.

**Jab kisi optimisation me tie ka niyam joda jaaye, to tareeke ke andar ke ties bhi dhoondho: Kadane me theek 0 ka running total "badhao" aur "naya shuru karo" ke beech tie hai, aur sabse lambe daur ka niyam kehta hai badhao.**
