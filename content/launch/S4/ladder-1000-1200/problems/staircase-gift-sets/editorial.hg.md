## Samasya

**Ek row me `n` positive keematein `p[1..n]` aur ek budget `b` diya hai. Padosi dabbon ka sabse lamba group dhoondho jiski keemat left se right kabhi na gire aur jiska total zyada se zyada `b` ho. Uski length print karo, ya 0 agar koi dabba fit na ho.**

```
Input:
6 10
2 3 3 1 4 6

Output:
3
```

Dabbe 1 se 3 ki keemat `2, 3, 3` hai: keemat kabhi nahi girti, aur total 8, 10 ke andar hai. Dabba 4 ki keemat 1 hai, ek girawat, to koi set dabba 3 aur dabba 4 dono nahi rakh sakta. Dabbe 5 aur 6 theek 10 ke hain, 2 ka set. Sabse lambe set me 3 dabbe hain.

## Samasya samjho

Ye ladder problem hai, to statement sirf ek kahani sunata hai. Pehle niyamon ki pakki list banate hain, phir tool dhoondhte hain.

Ek **set** padosi dabbon ka group `l..r` hai. 2 conditions ek saath sach honi chahiye:

1. **Seedhi ka niyam:** `p[l] ≤ p[l + 1] ≤ ... ≤ p[r]`. Barabar padosi chalenge; girawat nahi.
2. **Budget ka niyam:** `p[l] + p[l + 1] + ... + p[r] ≤ b`.

Hume un saare sets par sabse bada `r - l + 1` chahiye jo dono niyam maante hain.

Wo details jo output tay karti hain:

- **"Kabhi nahi girti" ka matlab `≤` hai, `<` nahi.** Sample 1 me dabbe `3 3` saath khade hain. Jo hal strict badhat chahta hai wo unhe alag kar deta hai.
- **"Zyada se zyada `b`" me `b` ke barabar total bhi shaamil hai.** Sample 1 me dabbe 5 aur 6 theek 10 ke hain aur wo fit hote hain.
- **Akela dabba hamesha seedhi hai**, to jawab kam se kam 1 hai jab bhi koi dabba `b` ya usse kam ka ho.
- **Jawab 0 ho sakta hai**, jab har dabba `b` se mehenga ho (sample 3).

Hal ka dhaancha, hal jaanne se pehle:

```
read p, b -> look at groups of neighbours -> keep those with no drop and total <= b -> print the longest length
```

### Input ke baare me sawaal

- Kitne dabbe? **1 se 2 · 10^5 tak.**
- Ek keemat kitni badi? **1 se 10^9 tak. Hamesha positive.** Ye bahut maayne rakhega.
- Budget kitna bada? **10^15 tak.** Ye `int` se bahut aage hai; `b` padhne ke liye bhi `long long` / `long` chahiye.
- Ek total kitna bada ho sakta hai? **`2 · 10^5 · 10^9 = 2 · 10^14` tak.** Ye bhi 64-bit.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan,** kam se kam 0.
- Kya kai sets sabse lambe ho sakte hain? **Haan,** par hum sirf length print karte hain, to farq nahi padta ki hum kaunsa dhoondhte hain.

> **Note:** Jis problem me ek saath 2 niyam hon, wo aasaan hoti hai jab tum har niyam ke liye akele pucho: "Agar ek group ye niyam todta hai, to kya usse bada har group jo use rakhta hai, wo bhi todta hai?" Yahan dono niyamon ke liye jawab haan hai. Ye nishaani hai ki ek window jo sirf right par badhti aur left par sikudti hai, kaam kar sakti hai.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `b = 10`, keematein `2 3 3 1 4 6` → `3`.

**Kyun ye example?** Isme dono tarah ki seemaayein hain. Pehla tukda `2 3 3` ek girawat se kat ta hai. Doosre tukde `1 4 6` ko budget kaat ta hai, aur hume left se dabba 4 hatana padta hai. Isme barabar padosi bhi hain.

**Example 2:** `b = 7`, keematein `1 2 3 4 5` → `3`.

**Kyun ye example?** Keemat kahin nahi girti, to sirf budget maayne rakhta hai. Ye window ko khiskte dikhata hai: `1 2 3` (6), phir `3 4` (7), phir akela `5`.

**Example 3:** `b = 3`, keematein `5 4 9 8` → `0`.

**Kyun ye example?** Koi dabba fit hi nahi hota. Jawab 0 hona chahiye, aur code ko sirf isliye length 1 ka set nahi batana chahiye ki "akela dabba hamesha seedhi hai".

Example 1 par index 0 se shuru karte hain aur har pehla dabba `l` haath se aazmate hain:

- `l = 1`: `2` (2), `2 3` (5), `2 3 3` (8). Agla 1 hai, ek girawat. Sabse lamba: 3.
- `l = 2`: `3`, `3 3` (6). Phir girawat. Sabse lamba: 2.
- `l = 3`: `3`. Phir girawat. Sabse lamba: 1.
- `l = 4`: `1`, `1 4` (5), `1 4 6` 11 > 10 hai. Sabse lamba: 2.
- `l = 5`: `4`, `4 6` (10). Sabse lamba: 2.
- `l = 6`: `6`. Sabse lamba: 1.

Jawab 3 hai. Yahi brute force hai. Is haath wale run me 2 cheezein dekho.

Pehli, **koi set dabba 3 aur dabba 4 ke beech ki girawat ko kabhi paar nahi karta.** To row har girawat par un tukdon me bant jaati hai jahan keemat kabhi nahi girti: `2 3 3 | 1 4 6`. Ek tukde ke andar seedhi ka niyam apne aap sach hai. Sirf budget bachta hai.

Doosri, **ek tukde ke andar har keemat positive hai.** To lamba set hamesha zyada mehenga hai. Agar `l..r` budget se upar hai, to `l..r + 1` bhi upar hai, aur agar `l..r` fit hota hai, to `l + 1..r` bhi fit hota hai. Yahi wo clue hai jo chapter "Sliding window of variable size: grow right, shrink left" ki **variable-size sliding window** ki taraf ishaara karta hai: positive values, padosi, sum ki seema, aur "sabse lamba".

Observations:

- **Dabba `r` par girawat (`p[r] < p[r - 1]`) row ko kaat deti hai.** Koi set `r - 1` aur `r` dono nahi rakhta.
- **Ek tukde ke andar total har dabbe ke saath badhta hai,** kyunki keematein positive hain.
- **Har right end `r` ke liye, sabse accha left end wo sabse chhota `l` hai jo total ko `b` ke andar rakhe**, aur wo `l` sirf right khiskta hai jaise `r` right khiskta hai.
- **Jawab dekha gaya sabse lamba `r - l + 1` hai.**

### Brute force

Seedha tareeka har pehla dabba aazmata hai aur use badhata hai.

```
best = 0
for l = 1 to n:
    total = 0
    for r = l to n:
        if r > l and p[r] < p[r - 1]: stop
        total = total + p[r]
        if total > b: stop
        best = max(best, r - l + 1)
print best
```

Ye sahi hai: ye har set aazmata hai, aur dono rukne ke niyam safe hain kyunki lamba set wahi niyam todta hai. Kitna slow hai? Bura case wo row hai jo kabhi nahi girti aur bahut bada budget, jaise `n = 2 · 10^5` sorted keematein `b = 10^15` ke saath. Tab andar wala loop har `l` ke liye end tak chalta hai: lagbhag `n^2 / 2 = 2 · 10^10` steps. Ye tez C++ me lagbhag 20 seconds hai, 1 second ki limit ke saamne. Hamara `brute.py` yahi idea hai, sirf chhote tests par use hota hai.

### Optimal

1 window `l..r` aur uska `total` rakho. `r` ko har dabbe par chalao, left se right:

1. **Agar `r` par keemat girti hai** (`r > 0` aur `p[r] < p[r - 1]`), koi set `r - 1` aur `r` nahi rakh sakta. Nayi window shuru karo: `l = r`, `total = 0`.
2. **Dabba `r` jodo:** `total += p[r]`.
3. **Jab tak `total > b`,** dabba `l` hatao: `total -= p[l]`, `l++`.
4. Window `l..r` ab `r` par khatam hone wala sabse lamba set hai. `best` ko `r - l + 1` se update karo.

Agar dabba `r` akela `b` se mehenga hai, to step 3 use bhi hata deta hai, to `l = r + 1`, `total = 0`, aur length `r - l + 1 = 0` hai. Ye sahi hai: `r` par koi set khatam nahi hota. Agla dabba bas khaali window me jud jaata hai.

Example 1 ko 0-based indices me chalte hain (dabbe `r + 1` hain):

- `r = 0`: 2 jodo, `total = 2`. Window dabbe 1..1, length 1. `best = 1`.
- `r = 1`: girawat nahi (3 ≥ 2). 3 jodo, `total = 5`. Length 2. `best = 2`.
- `r = 2`: girawat nahi (3 ≥ 3, barabar chalega). 3 jodo, `total = 8`. Length 3. `best = 3`.
- `r = 3`: girawat (1 < 3). Nayi window: `l = 3`, `total = 0`. 1 jodo, `total = 1`. Length 1.
- `r = 4`: girawat nahi. 4 jodo, `total = 5`. Length 2.
- `r = 5`: girawat nahi. 6 jodo, `total = 11 > 10`. Dabba 4 hatao (keemat 1): `total = 10`, `l = 4`. Length 2.

Hum 3 print karte hain. Har dabba ek baar joda gaya aur zyada se zyada ek baar hataya gaya.

Aur Example 2, `1 2 3 4 5` `b = 7` ke saath, jahan sirf budget kaam karta hai:

- 1, 2, 3 jodo: totals 1, 3, 6, lengths 1, 2, 3. `best = 3`.
- 4 jodo: `total = 10 > 7`. 1 hatao (9), 2 hatao (7). Window `3 4`, length 2.
- 5 jodo: `total = 12 > 7`. 3 hatao (9), 4 hatao (5). Window `5`, length 1.

Hum 3 print karte hain.

**Ye sahi kyun hai?** Ek right end `r` fix karo. `r` par khatam hone wala har valid set `r` wale tukde ke andar hai (andar koi girawat nahi), aur unme se jo budget me fit hote hain wo theek `l'..r` hain, `l'` kisi sabse chhoti value se `r` tak, kyunki left se dabbe hatana total ko sirf kam karta hai. Hamara loop `l` ko wahi sabse chhoti value rakhta hai: wo `l` ko kabhi aise dabbe se aage nahi le jaata jo abhi bhi `r` par khatam hone wala valid set shuru kar sake, kyunki wo dabbe sirf tab hatata hai jab total `b` se upar ho, aur jo set `r` par budget se upar hai wo usi tukde me har bade `r` ke liye upar hi rehta hai. To `r - l + 1` `r` par khatam hone wala sabse lamba set hai, aur saare `r` par sabse accha jawab hai.

Ab lalchaane wale galat mod.

Pehla hai seedhi ka niyam bhool jaana aur ise "sabse lamba group jiska total zyada se zyada `b` ho" ki tarah lena. Wo window mashhoor hai, aur hamare code ka budget wala hissa wahi hai. Example 1 par wo window ko girawat ke paar chalne deta hai: `2 3 3 1` ki keemat 9 hai, 10 ke andar, length 4. **Par ye galat jawab deta hai!** Dabba 4 dabba 3 se sasta hai, to `2 3 3 1` seedhi nahi hai. Seekh: jaana-pehchaana pattern ek extra niyam chhupa sakta hai. Statement ki har condition padho, aur har ek ko code ki ek line do.

Doosra galat mod girawat par comparison hai. "Keemat kabhi nahi girti" ko galti se "keemat har baar badhti hai" padha ja sakta hai, aur tab code `p[r] <= p[r - 1]` par dobara shuru karta hai. Example 1 par wo `3 3` ko alag kar deta hai, aur pehla tukda `2 3` ban jaata hai, length 2. Print hua jawab 2 hai. Jab statement "kabhi nahi girti" kehta hai, to restart ki condition ek **strict** girawat hai, `p[r] < p[r - 1]`. Barabar keematein saath rehti hain. Ye usi parivaar ka bug hai jaisa is stage ki 10 aam galtiyon ki list ka "`<=` wala comparator": 1 character tay karta hai ki tie par kya hoga.

Teesra galat mod aadha reset hai. Girawat par tum `l` ko `r` par le jaate ho, par `total` ko waapas 0 karna bhool jaate ho. Tab window sochti hai ki usme abhi bhi purane dabbe hain. `3 1 1 1` par `b = 5` ke saath: girawat ke baad `total` 1 ki jagah `3 + 1 = 4` hai, phir 5, phir 6 > 5, to loop dabba 2 (keemat 1) hata deta hai jabki 3 abhi bhi gina ja raha hai. Ye 3 ki jagah 2 print karta hai. Seekh: jab window dobara shuru karo, to uski state ka **har** hissa saath me reset karo: `l` aur `total`.

> **Note:** Window ki ek state hoti hai: uske ends aur jo bhi tum uske andar ke baare me rakhte ho (yahan total). Har baar jab tum ek end khiskao, pucho: "Kya maine state ko theek un dabbon ke liye update kiya jo aaye aur gaye?" Restart `l` ko ek saath kai steps khiskana hai, to state bhi restart honi chahiye.

Chautha jaal type hai. Budget 10^15 tak jaata hai, to use `long long` / `long` me padhna zaroori hai. Aur total bhi 64-bit hona chahiye: agar tum `b` ko `long` me padho par `total` ko `int` me rakho, to 10^9 ke 3 dabbe total ko `2^31 - 1` ke paar wrap kar dete hain. 10^9 ke 10 dabbon par `b = 5 · 10^9` ke saath, wrapped total "chhota" rehta hai, shrink loop kabhi nahi chalta, aur program 5 ki jagah 6 print karta hai. Ye is stage ki 10 aam galtiyon me galti 1 hai: overflow.

**C++: ek window, har girawat par reset, 64-bit total.**

```cpp
int l = 0, best = 0;
long long total = 0;
for (int r = 0; r < n; r++) {
    if (r > 0 && p[r] < p[r - 1]) { l = r; total = 0; }
    total += p[r];
    while (total > b) { total -= p[l]; l++; }
    best = max(best, r - l + 1);
}
cout << best << "\n";
```

Jab dabba `r` akela bahut mehenga hai, while loop `l = r + 1` aur `total = 0` par khatam hota hai; wo usse aage nahi chal sakta, kyunki 0 ka total kabhi `b` se upar nahi hota. To `p[l]` kabhi range ke bahar nahi padha jaata.

**Java: yahi `long` ke saath.**

```java
int l = 0, best = 0;
long total = 0;
for (int r = 0; r < n; r++) {
    if (r > 0 && p[r] < p[r - 1]) { l = r; total = 0; }
    total += p[r];
    while (total > b) { total -= p[l]; l++; }
    best = Math.max(best, r - l + 1);
}
System.out.println(best);
```

`b` ko `in.nextLong()` se padho aur keematein `long[]` me rakho.

## Code likho

Agar walk saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `b` aur `total` 64-bit hain?
- Kya restart ki condition strict girawat hai, `p[r] < p[r - 1]`?
- Kya restart `l = r` aur `total = 0` dono set karta hai?
- Kya shrink ki condition `total > b` hai, taaki `b` ke barabar total rakha jaaye?
- Kya akele `b` se mehenga dabba length 0 deta hai, 1 nahi?

[[code-tabs]]

Saare 5 programs right end ko har dabbe par chalaate hain, har girawat par restart karte hain, keemat jodte hain, budget se upar hone par left se sikodte hain, aur sabse lambi window rakhte hain. C, C++ aur Java `b` aur total ko 64 bits me rakhte hain. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to `b = 10^15` aur 2 · 10^14 ke totals safe hain.

## Jaancho aur seekho

Example 1 par code chalaate hain aur dekhte hain ki window kaise badhti, restart hoti aur sikudti hai.

[[visual:staircase-dry-run]]

Window total 8 ke saath `2 3 3` tak badhti hai, 1 wali girawat par restart hoti hai, total 11 ke saath `1 4 6` tak badhti hai, aur dabba 4 hatakar total 10 ke saath `4 6` paati hai. Best 3 hi rehta hai.

**Time complexity:** O(n). Right end har dabbe par ek baar jaata hai, aur left end sirf right chalta hai, kul zyada se zyada `n` baar, to andar wala while loop poore run me zyada se zyada `n` removals karta hai. `n = 2 · 10^5` par ye lagbhag 4 · 10^5 steps hain, brute force ke 2 · 10^10 ke saamne.

**Space complexity:** keematon ke liye O(n). Window ko khud sirf `l`, `total` aur `best` chahiye.

Dilchasp observations:

- **"Kabhi nahi girti" wala niyam array ko alag-alag tukdon me kaat deta hai.** Window bas har cut par restart hoti hai.
- **Positive values sum ki seema ko monotone banaati hain:** left se sikodna sirf madad karta hai, badhana sirf nuksaan. Isiliye 1 window kaafi hai.
- **Left end kabhi peeche nahi jaata**, O(n) yahin se aata hai.
- **Length 0 ek asli jawab hai** jab ek akela item budget se upar ho.

Humne kaise test kiya:

- Brute force ne, har pehla dabba badhakar, har chhota test check kiya.
- Random keematon wali rows me bahut chhote tukde hote hain; wahan sirf-budget wala hal girawaton ke paar bahut lambe "sets" paata hai.
- 1 repeat hoti keemat ke lambe runs wali rows `<=` wale restart ko pakadti hain.
- `3 1 1 1` `b = 5` ke saath, aur random rows ke bahut saare restarts, bhoole hue total reset ko pakadte hain.
- 10^9 ke paas ki keematon ke lambe runs, 10^9 ke kuch guna budget ke saath, `int` total pakadte hain.
- `b = 10^15` wali sorted rows poori row ko 2 · 10^5 dabbon ka 1 set bana deti hain, aur brute force se lagbhag 2 · 10^10 steps karwaati hain.

Aam galtiyan (tool S4 ke chapter "Sliding window of variable size: grow right, shrink left" se hai):

- Sirf budget check karna aur seedhi ka niyam nazarandaz karna.
- `p[r] <= p[r - 1]` par restart karna, jo barabar keematon ko alag karta hai.
- Girawat par `l` khiskana par `total` reset na karna.
- `total` ya `b` ko `int` me rakhna (overflow, is stage ki list ki galti 1).
- `total >= b` par sikodna, jo theek `b` ke sets ko phenk deta hai.

Is chapter ke related problems: `equal-ends-donation-boxes` (2 pointers jo dono siron se chalte hain), `march-past-house-pattern` (fixed length ki window), aur `three-tents-close` (ek left end jo sorted line par right end ke peeche chalta hai).

Interview follow-ups:

- **Agar bina budget ke kisi bhi seedhi wale set me sabse zyada dabbe chahiye to?** Tab jawab bas girawaton ke beech ka sabse lamba tukda hai, run counter ke saath 1 pass.
- **Agar sabse lamba set nahi, budget ke andar sabse bada total chahiye to?** Wahi window kaam karti hai: har `r` ke liye window `l..r` `r` par khatam hone wala sabse mehenga set hai jo abhi bhi fit hota hai, to sabse badi length ki jagah sabse bada `total` lo.
- **Agar set koi bhi dabbe ho sakein, padosi nahi?** Tab order ka niyam subsequence ke baare me hai, aur problem bahut mushkil ho jaati hai (weight limit ke saath longest non-decreasing subsequence), is stage ke bahar.
- **Agar keematein 0 ho sakein to?** Kuch nahi badalta: 0 kabhi total ko `b` se upar nahi dhakelta, aur window bas badhti hai. Negative keematein "sikodna sirf madad karta hai" wale fact ko tod deti hain, aur uske saath window wala idea bhi.
- **Kitne seedhi wale sets budget me fit hote hain?** Har `r` ke liye `l` se `r` tak har left end chalta hai, to ek 64-bit counter me `r - l + 1` jodo.

**Revision card:** strict girawat par restart (`l = r`, `total = 0`); `p[r]` jodo; jab tak `total > b`, `p[l]` hatao; best = max length; 64-bit `b` aur total; O(n).

**Jab values positive hon aur niyam "padosiyon ke sum par seema" ho, to right par badhao aur left par sikodo; jab statement ek aisa niyam jode jo array ko kaat de, to har cut par poori window restart karo.**
