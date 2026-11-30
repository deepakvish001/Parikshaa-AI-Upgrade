## Samasya

**Ek row me `n` seats hain, har ek par 0 laddoo. `m` round hain. Round `l..r` seat `l` ko `1` laddoo deta hai, seat `l + 1` ko `2`, aur aise hi aage, seat `r` ko `r - l + 1` tak. Saare rounds ke baad har seat ke laddoo print karo.**

```
Input:
6 2
2 4
3 6

Output:
0 1 3 5 3 4
```

Round `2..4` seats 2, 3, 4 ko 1, 2, 3 deta hai. Round `3..6` seats 3, 4, 5, 6 ko 1, 2, 3, 4 deta hai. Seat 3 ke ant me `2 + 1 = 3` hote hain, seat 4 ke `3 + 2 = 5`, aur seat 1 ke, jahan koi round nahi pahunchta, 0.

## Samasya samjho

Code se pehle saaf kar lo ki 1 round karta kya hai. Lesson me range update `l..r` ki har position me **same** number `x` jodta tha. Yahan round same number nahi jodta. Ye ek **badhta hua** number jodta hai: shuru me 1, phir har agli seat par 1 zyada. Ye amounts ek arithmetic progression banate hain, pehla term 1 aur step 1.

Chalo Sample 1 ko table me likhte hain. Har row 1 round hai, aur aakhri row jod hai.

| seat | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| round `2..4` | 0 | 1 | 2 | 3 | 0 | 0 |
| round `3..6` | 0 | 0 | 1 | 2 | 3 | 4 |
| jod | 0 | 1 | 3 | 5 | 3 | 4 |

Output aakhri row hai. Table me 2 cheezein dekho. Pehli, round ke andar har seat ko apne baayen wali seat se theek 1 zyada milta hai. Doosri, round khatam hote hi amount ek jhatke me 0 par gir jaata hai: round `2..4` seat 4 ko 3 deta hai aur seat 5 ko 0. Dono baatein kaam aayengi.

> **Note:** Difference array uthane se pehle khud se poochho "range ki har position me kya same hai?". Seedhe difference array ko har jagah same **amount** chahiye. Yahan amount badalta hai, par padosiyon ke beech ka **step** same hai. Poori problem ki chaabi yahi hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, m -> record each round in O(1) -> one O(n) pass (or two) -> print n numbers on 1 line
```

### Input ke sawaal

- Kitni seats? **1 se 2 · 10^5 tak.**
- Kitne round? **1 se 2 · 10^5 tak.**
- Kya hamesha `l ≤ r`? **Haan,** aur dono 1 aur `n` ke beech hain. Round 1 seat lamba bhi ho sakta hai, jab `l = r`.
- Kya round overlap ya repeat ho sakte hain? **Haan.** Saare rounds ke laddoo jud jaate hain.
- Kya round aakhri seat par khatam ho sakta hai? **Haan,** `r = n` allowed hai. Ye yaad rakho jab koi formula `r + 1` ya `r + 2` par kuch likhta hai.

### Output ke sawaal

- Kitne numbers? **Theek `n`, 1 line par,** ek-ek space se alag.
- Agar kisi seat tak koi na pahunche? **Wo 0 print karti hai.**
- Number kitna bada ho sakta hai? 1 round me seat `j` ko zyada se zyada `j` laddoo milte hain (jab `l = 1`). `m` rounds me ye zyada se zyada `m · j ≤ 2 · 10^5 · 2 · 10^5 = 4 · 10^10` hai. 32-bit `int` `2,147,483,647` par ruk jaata hai, lagbhag `2.1 · 10^9`. **Isliye gintiyon ko 64 bits chahiye:** C++ me `long long`, Java me `long`.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch examples haath se karte hain, seat 1 se shuru karke.

**Example 1:** Sample 1, `n = 6`, round `2..4` aur `3..6` → `0 1 3 5 3 4`.

**Kyun ye example?** 2 round seats 3 aur 4 par overlap karte hain, doosra aakhri seat par khatam hota hai (`r = n`), aur seat 1 tak koi nahi pahunchta. Ye round ke baad ki girawat bhi dikhata hai: seat 5 ko pehle round se 0 milta hai jabki seat 4 ko 3 mila tha.

**Example 2:** `n = 5`, round `1..5`, `1..5`, `2..2` → `2 5 6 8 10`.

**Kyun ye example?** Poora round do baar 1, 2, 3, 4, 5 ko double karta hai. Aur round `2..2` sabse chhota kism ka hai: 1 seat jise theek 1 laddoo milta hai, kyunki `r - l + 1 = 1`.

**Example 3:** `n = 4`, round `1..2` → `1 2 0 0`.

**Kyun ye example?** Ye clean-up ka jaal hai. Round seat 2 par rukne ke baad seats 3 aur 4 ko 0 par wapas aana chahiye. Jo solution badhna rok deta hai par laddoo wapas lena bhool jaata hai wo `1 2 2 2` print karta hai.

Chalo Example 1 ko dheeme tareeke se haath se chalaate hain, seat-ba-seat, 6 gintiyon ki ek list `a` rakhkar jo `0 0 0 0 0 0` se shuru hoti hai.

- Round `2..4`: seat 2 ko 1, seat 3 ko 2, seat 4 ko 3. Ab `a = 0 1 2 3 0 0`.
- Round `3..6`: seat 3 ko 1, seat 4 ko 2, seat 5 ko 3, seat 6 ko 4. Ab `a = 0 1 3 5 3 4`.

Ye milta hai. Ab har round ke liye alag se **padosiyon ke beech ke difference** dekho, `a[j] - a[j - 1]`, `a[0] = 0` ke saath:

| seat | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| round `2..4`, amounts | 0 | 1 | 2 | 3 | 0 | 0 | 0 |
| uske differences | 0 | 1 | 1 | 1 | -3 | 0 | 0 |
| round `3..6`, amounts | 0 | 0 | 1 | 2 | 3 | 4 | 0 |
| uske differences | 0 | 0 | 1 | 1 | 1 | 1 | -4 |

Seat 7 hai hi nahi, par use imagine karna kaam ka hai: doosre round ki girawat wahin hoti.

Observations:

- **Round ke andar, `l` se `r` tak har seat par difference 1 hai.** Seat `l` ko seat `l - 1` (jise 0 mila) se 1 zyada milta hai, aur har agli seat ko phir 1 zyada.
- **Round ke theek baad, `r + 1` par, difference `-(r - l + 1)` hai.** Amount ek step me `r - l + 1` se 0 par girta hai.
- **Uske baad difference 0 hai.** Kuch aur nahi badalta.
- **To 1 round ke differences hain "`l..r` par 1 jodo" plus "`r + 1` par `-(r - l + 1)` ka 1 point".** Aur "`l..r` par 1 jodo" theek lesson wala range update hai. Difference array ise likh sakta hai.

**Pehle ek galat mod.** Lesson ki chaal dimaag me taaza hai: `d[l] += x`, `d[r + 1] -= x`, phir 1 prefix pass. To haath har round ke liye `d[l] += 1`, `d[r + 1] -= 1` likh deta hai. Example 1 par ye `0 1 2 2 1 1` deta hai. **Par ye galat jawab deta hai!** Jawab `0 1 3 5 3 4` hai. Seedha difference array round ki har seat me same 1 jodta hai, to ye ginta hai ki har seat se kitne round guzre. Ye amounts ko badha nahi sakta. **Seekh: 1-level difference array ek constant jodta hai. Jab amounts ek fixed step se badhte hain, to constant cheez step hai, isliye difference array ko steps likhne chahiye, aur 1 prefix pass aur chahiye.**

**Doosra galat mod.** Ab hum steps likhte hain: `e[l] += 1` aur `e[r + 1] -= 1`, phir do baar prefix. Pehla prefix `l..r` par 1 ka step deta hai, aur doosra prefix steps ko 1, 2, 3, ... me badalta hai. Example 3 par, round `1..2`, steps `1 1 0 0` hain aur gintiyan `1 2 2 2`. **Par ye galat jawab deta hai!** Jawab `1 2 0 0` hai. `r + 1` par step cancel karna **badhna** rokta hai, par jo ginti ban chuki thi, `r - l + 1 = 2`, wo bachi rehti hai aur `r` ke baad har seat tak chali jaati hai. **Seekh: 2 levels ke saath range ke baad 2 cheezein saaf karni hoti hain: step (taaki badhna ruke) aur value (taaki wo 0 par gire).**

### Brute force

Seedha tareeka kahani ke saath chalta hai: har round ke liye seats `l` se `r` tak chalo aur `j - l + 1` jodo.

```
a = n zeros (64-bit)
for each round (l, r):
    for j = l .. r:
        a[j] += j - l + 1
print a[1..n]
```

Ye saaf taur par sahi hai: ye wahi karta hai jo Ramesh Chacha karte hain, laddoo-ba-laddoo.

Kitna dheema hai? Ek round saari `n` seats cover kar sakta hai. `n = 2 · 10^5` aur `m = 2 · 10^5` ke saath ye `4 · 10^10` tak additions hain. Hamare sabse bade tests me `8 · 10^4` seats aur `1.1 · 10^5` round hain jo lagbhag poori row cover karte hain, lagbhag `8.8 · 10^9` additions. Java version wahan 2 second ki limit ke saamne 8 second se zyada leta hai. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Har round apni range ki har seat ko ek-ek karke chhoota hai, jabki poora round sirf 2 numbers, `l` aur `r`, se describe hota hai. Hum har round ko O(1) me likhna chahte hain aur chalna sirf ek baar, ant me, saare rounds ke liye saath me.

### Optimal

Observations se, 1 round ke differences `d[j] = a[j] - a[j - 1]` hain:

- `l..r` ki har seat par `+1`,
- seat `r + 1` par `-(r - l + 1)`,
- baaki har jagah `0`.

Pehla hissa ek range update hai, to chalo differences **ek baar aur** lete hain. `e[j] = d[j] - d[j - 1]` kaho, difference ka difference. `len = r - l + 1` wale 1 round ke liye:

- `l` par: `d` 0 se 1 par koodta hai, to `e[l] = +1`.
- `l + 1..r` ke andar: `d` 1 par tikta hai, to `e` 0 hai.
- `r + 1` par: `d` 1 se `-len` par girta hai, to `e[r + 1] = -len - 1 = -(len + 1)`.
- `r + 2` par: `d` `-len` se 0 par wapas aata hai, to `e[r + 2] = +len`.

To har round **`e` me 3 badlaav** hai, uski lambai kuch bhi ho:

```
e[l]     += 1
e[r + 1] -= len + 1
e[r + 2] += len
```

Aur kyunki rounds ke jod ke differences unke differences ka jod hote hain, hum har round ke 3 badlaav ek hi array `e` me daal sakte hain. Ant me:

- **Pehla prefix pass:** `slope[j] = e[1] + ... + e[j]`. Ye differences ka 1 level hataata hai aur `d[j]` deta hai, seat `j` ko seat `j - 1` se kitna zyada milta hai.
- **Doosra prefix pass:** `a[j] = slope[1] + ... + slope[j]`. Ye doosra level hataata hai aur seat `j` ke laddoo deta hai.

Chalo Example 1 chalaate hain. Round `2..4` ka `len = 3`: `e[2] += 1`, `e[5] -= 4`, `e[6] += 3`. Round `3..6` ka `len = 4`: `e[3] += 1`, `e[7] -= 5`, `e[8] += 4`.

| j | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| e[j] | 0 | 1 | 1 | 0 | -4 | 3 | -5 | 4 |
| slope[j] | 0 | 1 | 2 | 2 | -2 | 1 | -4 | 0 |
| a[j] | 0 | 1 | 3 | 5 | 3 | 4 | 0 | 0 |

Seats 1 se 6 `0 1 3 5 3 4` dete hain, jawab. Seats 7 aur 8 row ke bahar hain: wo sirf us round ka clean-up rakhti hain jo `r = n = 6` par khatam hota hai, aur hum unhe kabhi print nahi karte. Dhyaan do ki `a[7]` aur `a[8]` 0 aate hain. Ye clean-up apna kaam kar raha hai: aakhri round ke baad sab wapas 0 par hai.

Example 3 bhi check karo, jisne doosra galat mod pakda tha. Round `1..2`, `len = 2`: `e[1] += 1`, `e[3] -= 3`, `e[4] += 2`. To `e = 1 0 -3 2`, `slope = 1 1 -2 0`, `a = 1 2 0 0`. `r + 1` par `-3` ek saath 2 kaam karta hai: `-1` badhna rokta hai, aur `-2` 2 laddoo wapas leta hai. Phir `r + 2` par `+2` girna rokta hai.

> **Note:** `e` ka size `n + 3` rakho (indexes 0 se `n + 2`). `r = n` wala round `e[n + 1]` aur `e[n + 2]` me likhta hai. Ye 2 extra cells kabhi print nahi hote, ye sirf clean-up sokhte hain. Size `n + 1`, ya `n + 2` bhi, ka array aise round par apne ant se aage chala jaata hai: C++ me ye undefined behaviour hai, Java me exception.

**Ek aur nazariya: 2 difference arrays.** Seat `j` ko use cover karne wale har round se `j - l + 1 = (j + 1) - l` milta hai. Seat `j` ko cover karne wale saare rounds par ise jodo:

```
a[j] = cnt[j] * (j + 1) - sumL[j]
```

jahan `cnt[j]` seat `j` ko cover karne wale rounds ki ginti hai, aur `sumL[j]` unke `l` ka jod. Dono seedhe range updates hain: ek round `l..r` par `cnt` me 1 aur `sumL` me `l` jodta hai. To 2 aam difference arrays, har ek 1 prefix pass ke saath, wahi jawab dete hain. Example 1 par seat 4 dono rounds se cover hai: `cnt = 2`, `sumL = 2 + 3 = 5`, aur `2 · 5 - 5 = 5`. Sahi. Ye nazariya tab kaam aata hai jab progression 1, 2, 3 nahi balki kuch `a + b · (j - l)` jaisa ho: har term ke liye ek seedha difference array.

Dono tareeke O(n + m) hain. Code me hum second-order array `e` use karte hain, kyunki ye is problem ka idea sabse saaf roop me dikhata hai: **jab amounts ek fixed step se badhein, differences do baar lo**.

**C++.**

```cpp
vector<long long> e(n + 3, 0);
for (int k = 0; k < m; k++) {
    int l, r;
    cin >> l >> r;
    long long length = r - l + 1;
    e[l] += 1;
    e[r + 1] -= length + 1;
    e[r + 2] += length;
}
vector<long long> slope(n + 1, 0), a(n + 1, 0);
for (int j = 1; j <= n; j++) {
    slope[j] = slope[j - 1] + e[j];
    a[j] = a[j - 1] + slope[j];
}
```

Saare 3 arrays `long long` hain. `e` ka har akela badlaav chhota hai, par bahut se round ek hi cell me jod sakte hain, aur phir values do baar jodi jaati hain: gintiyan `4 · 10^10` tak pahunchti hain.

**Java.**

```java
long[] e = new long[n + 3];
for (int k = 0; k < m; k++) {
    int l = in.nextInt(), r = in.nextInt();
    long length = r - l + 1;
    e[l] += 1;
    e[r + 1] -= length + 1;
    e[r + 2] += length;
}
long[] slope = new long[n + 1], a = new long[n + 1];
for (int j = 1; j <= n; j++) {
    slope[j] = slope[j - 1] + e[j];
    a[j] = a[j - 1] + slope[j];
}
```

`new long[n + 3]` zeros se bhara shuru hota hai, to koi extra loop nahi chahiye. Java me `int` overflow chupchaap wrap ho jaata hai, to galat type bina kisi error ke galat number deta hai.

**Ye sahi kyun hai?** Koi bhi 1 round lo. Humne dikhaya ki `e` me uske 3 badlaav, do baar prefix karne par, `l..r` par theek 1, 2, ..., `len` dete hain aur baaki har jagah 0 (seats `r + 1` aur `r + 2` samet). Prefix pass linear hai: jod ka prefix prefixes ka jod hai. To saare rounds ke badlaavon ke jod ko do baar prefix karna saare rounds ke amounts ka jod deta hai, jo theek wahi hai jo seats par hai. Rounds ka order maayne nahi rakhta, aur overlap ke liye koi khaas dhyaan nahi chahiye.

**Complexity ke dabbe.** Brute force O(n · m) hai. Kya sorting madad karegi? Round kisi bhi order me aa sakte hain, aur jawab us par nirbhar nahi. Binary search ko kuch monotone chahiye, aur gintiyan monotone nahi hain. O(n + m) ka matlab har round O(1) aur ant me O(n), jo theek wahi hai jo har round ke 3 badlaav aur 2 prefix pass dete hain. Isse behtar nahi ho sakta, kyunki `2m` numbers padhne aur `n` print karne hi hain.

## Code likho

Agar `e`, `slope` aur `a` ki table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `e` ka size `n + 3` hai, taaki `r = n` ke saath `e[r + 2]` andar rahe?
- Kya 3 badlaav `l` par `+1`, `r + 1` par `-(len + 1)` aur `r + 2` par `+len` hain, `len = r - l + 1` ke saath?
- Kya dono prefix pass hue, doosra pehle ke result par?
- Kya saare 3 arrays 64-bit hain, products aur jod me `len` samet?
- Kya prefix pass saare round padhne ke baad hue, har round ke baad nahi?
- Kya output `n` numbers ki 1 line hai, 1 string me bani?

**Input aur output ke size ke baare me.** Sabse bade tests me lagbhag 900 KB input aur lagbhag 870 KB output hai: rounds ki 1.1 · 10^5 lines, aur 10 digits tak ke 8 · 10^4 numbers. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`), aur har version poori line 1 string me banakar ek baar print karta hai.

**Brute force ke saamne test karo.** Stress test har difference trick ka sabse achha dost hai: ek chhota script `n` aur `m` 10 tak ke random inputs banata hai, fast solution aur brute force chalata hai, aur pehle farak par ruk jaata hai. Is problem me ye dono galat mod turant pakadta hai, kyunki lagbhag har random round aakhri seat se pehle khatam hota hai. Ye C++ me size `n + 1` wala `e` bhi jaldi pakadta hai jab tum `-fsanitize=address` ke saath build karo, kyunki chhote tests me `r = n` wala round aam hai. Ye `int` overflow nahi pakdega, kyunki chhote tests me gintiyan chhoti hain; uske liye jaan-boojhkar lambe rounds wala test chahiye, aur hidden tests me aise kai hain.

**Kisi bhi output par ek jhatpat check.** Lambai `len` ka round kul `1 + 2 + ... + len = len · (len + 1) / 2` laddoo baant-ta hai. To print hue numbers ka jod saare rounds par `len · (len + 1) / 2` ke jod ke barabar hona chahiye. Sample 1 par ye `3 · 4 / 2 + 4 · 5 / 2 = 6 + 10 = 16` hai, aur sach me `0 + 1 + 3 + 5 + 3 + 4 = 16`. Agar tumhara output ye check fail kare, to clean-up galat hai: ya to laddoo `r` ke aage risa rahe hain (total bahut bada) ya seat `r` ne kuch kho diye (total bahut chhota). Ye check jawab ko sahi saabit nahi karta, par 2 sabse aam bugs 1 line me pakad leta hai.

**Overflow kaisa dikhta hai.** Ek hidden test me 8 · 10^4 seats ki poori row par 1.05 · 10^5 round hain, aur aakhri seat ko `105000 · 80000 = 8,400,000,000` laddoo milte hain. `int` wala Java solution wahan `-189934592` print karta hai: asli value minus 2 baar 2^32. Kuch crash nahi hota, koi warning nahi.

[[code-tabs]]

C++ aur Java code step-dar-step milte hain: round padho aur har ek ke liye `e` me 3 badlaav daalo, phir 1 loop jo dono prefix pass karta hai, phir 1 output line. C version `slope` aur `a` ko arrays ki jagah 2 running variables me rakhta hai, kyunki har value sirf ek baar, agli seat dwara, use hoti hai. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag `9 · 10^15` tak har poora number theek rakhte hain; hamari gintiyan `4 · 10^10` se neeche rehti hain, to seedhe numbers safe hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhte hain ki har round `e` me apne 3 nishaan lagata hai, aur phir 2 prefix pass har seat ka step aur ginti banate hain.

[[visual:laddoo-rounds-dry-run]]

Steps 0, 1, 2, 2, -2, 1 aate hain aur gintiyan 0, 1, 3, 5, 3, 4. Seat 5 ka step negative hai: pehla round wahan 3 se 0 par girta hai, jabki doosra round abhi bhi 1 se badhta hai, to seat 5 ke paas seat 4 se 2 kam hain.

**Time complexity:** har round ko likhne ke liye O(1) aur 2 prefix pass ke liye O(n), to kul O(n + m). `n = m = 2 · 10^5` ke liye ye lagbhag `6 · 10^5` seedhe steps hain, brute force ke `4 · 10^10` tak ke saamne.

**Space complexity:** `e` ke liye O(n) (2 prefix values running variables ho sakti hain).

Dilchasp observations:

- **Difference array "range me same amount jodo" ko 2 point badlaav me badalta hai.** Second-order difference "range me badhta amount jodo" ko 3 point badlaav me badalta hai.
- **Prefix pass ki ginti badlaav ka level hai.** Constant ko 1 pass chahiye, seedhi line (1, 2, 3, ...) ko 2. Square (1, 4, 9, ...) ko 3 chahiye honge.
- **Har level ko `r` ke baad apna clean-up chahiye.** 2 levels ke saath 1 cell kaafi nahi: hum `r + 1` aur `r + 2` par likhte hain.
- **Row ke bahar ke clean-up cells asli hain.** Unhe array me hona hi chahiye, bhale wo kabhi print na hon.
- **`e` ka har badlaav chhota hai, par jod nahi.** Ek akela badlaav size me zyada se zyada `n + 1` hai, `slope` ka ek step size me zyada se zyada `m`, aur `a` ki ginti `m · n` tak jaati hai.

Humne kaise test kiya:

- Har round par chalne wale brute force ne har chhota test check kiya.
- Aakhri seat se pehle khatam hone wale round, jinke baad aisi seats hain jahan koi round nahi pahunchta, value ka chhoota clean-up pakadte hain (Example 3 ek sample hai).
- 1 seat ke round aur `r = n` par khatam hone wale round kinaaron par 3 badlaav check karte hain, aur bahut chhota `e` bhi.
- Pehla sample aur kai random tests seedha 1-level difference array pakadte hain.
- Poori row, `1..n`, par baar-baar round gintiyon ko lagbhag `8.4 · 10^9` tak le jaate hain, jo `int` pakadta hai.
- 8 · 10^4 seats aur lagbhag 10^5 lambe round round-dar-round chalna pakadte hain.

Aam galtiyan:

- `d[l] += 1`, `d[r + 1] -= 1` se constant jodna: ye round ginta hai, badhta nahi.
- Sirf step saaf karna, `r + 1` par `-1` se, to ginti `r` ke baad bachi rehti hai.
- Clean-up `r + 1` aur `r + 2` ki jagah `r` aur `r + 1` par rakhna, jo seat `r` ke laddoo chheen leta hai.
- Size `n + 1` ya `n + 2` ka `e`, to `r = n` ke saath `e[r + 2]` bounds ke bahar hai.
- `e`, `slope` ya `a` ko 32-bit `int` me rakhna.
- Har round ke baad prefix pass karna, jo O(n · m) time wapas le aata hai.

Is chapter ki related problems: `salary-hike-rounds` (seedha 1-level difference array, range par same amount), `paint-the-fence-layers` (har position ko kitni ranges cover karti hain, ye ginna) aur `bus-route-boarding` (range updates jinka asar `r` ke theek baad rukna chahiye, 1 level par wahi clean-up idea).

Interview follow-ups:

- **Agar round `s`, `s + t`, `s + 2t`, ... laddoo de?** 2 seedhe difference arrays lo, ek constant hisse `s - t · l` ke liye aur ek step `t` ki ginti ke liye, jaise `cnt` aur `sumL` wale nazariye me; ya `e` ke 3 badlaav scale karo aur shuruaat ke liye ek seedha range update jodo.
- **Agar amounts ulti ginti me hon, seat `l` par `r - l + 1` se seat `r` par 1 tak?** Step `-1` hai. Differences phir se likho: `e[l] += len`, `e[l + 1] -= len + 1`, `e[r + 2] += 1`. Ise `d` table se nikaalo, andaaza mat lagao.
- **Agar round squares de, 1, 4, 9, ...?** Squares ke differences 1, 3, 5, ... hain, jo fixed step se badhte hain, to differences ka teesra level kaam karta hai, `r + 1`, `r + 2` aur `r + 3` par clean-up ke saath.
- **Agar rounds ke beech akeli seats ke sawaal aayein?** Tab prefix pass live hone chahiye. `cnt` aur `sumL` ke difference arrays par 2 Fenwick trees har round aur har sawaal par O(log n) dete hain.
- **Agar `n` 10^9 tak ho par `m` chhota?** Sirf wo positions rakho jinhe `e` chhoota hai, unhe sort karo, aur unke beech ke gaps par prefix pass karo. Gap ke andar gintiyan seedhi line par chalti hain, to poore gap ek saath jode ja sakte hain.

**Revision card:** round `l..r` jo 1, 2, ..., `len` deta hai: `e[l] += 1`, `e[r + 1] -= len + 1`, `e[r + 2] += len`; do baar prefix; size `n + 3`; 64-bit; O(n + m).

**Jab range me amounts ek fixed step se badhein, to constant cheez step hai: differences do baar lo, aur range ke baad step aur value dono saaf karo.**
