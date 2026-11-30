## Samasya

**Rozana ke points `a[1..n]` (kuch negative) aur `q` din `r` diye hain. Har `r` ke liye `T[1], ..., T[r]` me sabse bada running total print karo, jahan `T[i] = a[1] + ... + a[i]`.**

```
Input:
6 3
5 -3 4 -8 6 -2
2
3
6

Output:
5
6
6
```

Running totals 5, 2, 6, -2, 4, 2 hain. Din 2 tak sabse bada 5 hai. Din 3 tak 6. Din 6 tak bhi 6 hi hai: din 6 par Pinky ka score sirf 2 hai, par din 3 par wo 6 tak pahunch chuka tha.

## Samasya samjho

Turant code par mat koodo. Pehle ek system: usse galti ke chhupne ki jagah kam hoti hai.

Is problem me **2 layers** hain, aur unhe naam dena madad karta hai:

- **Score:** `T[i]`, din `i` ke ant ka running total. Achhe din ye upar jaata hai aur bure din neeche.
- **Ab tak ka best score:** `T[1], T[2], ..., T[r]` me sabse bada. `r` badhne par ye sirf upar jaata hai ya wahi rehta hai.

Har sawaal din `r` par doosri layer maangta hai. To jawab `T[r]` (din `r` ka score) nahi hai, aur sabse achha single din `a[i]` bhi nahi. Ye score curve ka sabse ooncha point hai, din 1 se din `r` tak.

Wo details jo output tay karti hain:

- **Din 1 se pehle ka score nahi ginta.** Pinky 0 se shuru karti hai, par wo pal kisi din ka ant nahi. Agar `r` tak har running total negative hai, to jawab negative hai.
- **Din `r` khud shaamil hai.** Din 3 tak matlab din 1, 2 aur 3.

Hal pata nahi, par dhaancha pata hai:

```
read a -> build something once -> for each question r: read the answer in O(1) -> print
```

> **Note:** Interview me jab bhi problem running total ki baat kare, poochho "kya shuru wali value ginti hai?" Yahan jawab nahi hai, aur ye har all-negative input ka output badal deta hai. Poochhne me 5 second lagte hain; galat andaaze ki keemat poori problem hai.

### Input ke sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Rozana ke points kitne bade? **-10^9 se 10^9 tak.** Wo negative ya 0 ho sakte hain.
- Kitne sawaal? **1 se 5 · 10^4 tak.**
- Kya `r` hamesha asli din hai? **Haan,** `1 ≤ r ≤ n`. To har sawaal kam se kam din 1 leta hai.

### Output ke sawaal

- Kitni lines? **Theek `q`,** har sawaal ka ek jawab.
- Kya jawab negative ho sakta hai? **Haan,** jab `r` tak har score 0 se neeche ho.
- Jawab kitna bada ho sakta hai? **Size me 2 · 10^5 · 10^9 = 2 · 10^14 tak.** Ye 32-bit `int` se kahin aage hai, jo lagbhag 2.1 · 10^9 par ruk jaata hai. 10^9 points ke 3 din hi use tod dete hain. To `T` aur best C++ me `long long` aur Java me `long` me jaate hain.

Kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaalon ka jawab haath se dete hain.

**Example 1:** `a = 5 -3 4 -8 6 -2`, sawaal `2, 3, 6` → `5 6 6`.

**Kyun ye example?** Score 3 baar upar-neeche jaata hai, to best aur abhi ka score alag hain. Din 6 par score 2 hai, par jawab 6 hai. Sabse achha single din `a[5] = 6` hai, jo `r = 6` ke jawab ke sanyog se barabar hai, par `r = 3` ke liye sabse achha single din 5 hai aur jawab 6, to ye score ko dinon se alag bhi karta hai.

**Example 2:** `a = -4 -1 -6`, sawaal `1, 2, 3` → `-4 -4 -4`.

**Kyun ye example?** Har din haar hai, to har score negative hai. Best pehla score, -4, hai. Jo hal apna maximum 0 se shuru kare wo `0 0 0` print karta hai.

**Example 3:** `a = 1000000000 1000000000 1000000000 -1000000000`, sawaal `3, 4` → `3000000000 3000000000`.

**Kyun ye example?** 3 din ke baad score 3 · 10^9 hai, jo `int` me nahi aata. Din 4 use neeche laata hai, aur best purane peak par rehta hai.

Sochne ke liye hum Example 1 chunte hain. Isme jeet aur haar dono hain, best 2 baar badhta hai aur phir rukta hai, aur iske numbers itne chhote hain ki dimaag me jud jaayein.

Chalo index 0 se shuru karke Example 1 ke running totals likhte hain:

- `T[1] = 5`.
- `T[2] = 5 + (-3) = 2`.
- `T[3] = 2 + 4 = 6`.
- `T[4] = 6 + (-8) = -2`.
- `T[5] = -2 + 6 = 4`.
- `T[6] = 4 + (-2) = 2`.

Sawaal `r = 6` ke liye hum `5, 2, 6, -2, 4, 2` dekhte hain aur sabse bada lete hain, 6.

Observations:

- **Koi bhi hal saare din kam se kam ek baar padhta hai,** kyunki aakhri din `r = n` ka jawab badal sakta hai. To O(n) sabse kam hai jiski hum umeed kar sakte hain.
- **`r` ka jawab sirf din 1..r par tikta hai.** Sawaal dinon ko nahi badalte.
- **`r` badhne par jawab kabhi nahi girta.** Set me ek aur score jodna uska maximum sirf wahi rakhta hai ya badhata hai.

### Brute force

Seedha tareeka har sawaal ke liye din chalta hai:

```
for each question r:
    total = 0, best = -infinity
    for d = 1 to r:
        total += a[d]
        best = max(best, total)
    print best
```

Yahan `best` "minus infinity" se shuru hota hai, ek value jo kisi bhi asli score se chhoti hai, to pehla din use hamesha badal deta hai. "Jo set abhi dekha nahi uska max" kehne ka yahi imaandaar tareeka hai.

Ye saaf sahi hai. Kitna kaam hai? Aakhri din ke paas ka sawaal lagbhag `n` din chalta hai. `q = 5 · 10^4` aise sawaalon aur `n = 2 · 10^5` dinon ke saath ye lagbhag 5 · 10^4 · 2 · 10^5 = 10^10 steps hain. Lagbhag 10^9 simple steps prati second par ye C++ me 10 seconds hai, aur Python me kahin zyada. Sawaal ek-doosre ko dohraate bhi hain: sawaal `r = 6` din 1..3 chalta hai, jo sawaal `r = 3` pehle hi chal chuka. Brute force chhote tests ke liye hamara checker rehta hai.

### Optimal

Brute force 2 cheezein baar-baar nikaalta hai: running total aur uska maximum. Dono **ek baar** nikaali ja sakti hain, dinon par 1 pass me, aur har din ke liye store ki ja sakti hain.

**Layer 1, prefix sum:**

```
T[0] = 0
T[i] = T[i - 1] + a[i]
```

**Layer 2, `T` ka prefix maximum:**

```
best[1] = T[1]
best[i] = max(best[i - 1], T[i])      for i >= 2
```

Doosri line sahi kyun hai? `T[1..i]` ka sabse bada ya to `T[1..i - 1]` ka sabse bada hai ya naya score `T[i]`, jo bhi bada ho. Set me aur kuch nahi. To `best[i]` `best[i - 1]` se 1 comparison me aata hai.

Chalo Example 1 ke liye dono layers din 1 se bharte hain:

- Din 1: `T[1] = 5`; `best[1] = T[1] = 5`.
- Din 2: `T[2] = 2`; `best[2] = max(5, 2) = 5`.
- Din 3: `T[3] = 6`; `best[3] = max(5, 6) = 6`.
- Din 4: `T[4] = -2`; `best[4] = max(6, -2) = 6`.
- Din 5: `T[5] = 4`; `best[5] = max(6, 4) = 6`.
- Din 6: `T[6] = 2`; `best[6] = max(6, 2) = 6`.

To `best = 5 5 6 6 6 6`. Ab har sawaal 1 array read hai: `best[2] = 5`, `best[3] = 6`, `best[6] = 6`. Brute force wale wahi jawab.

**Ye sahi kyun hai?** `i` par induction se. `i = 1` ke liye `best[1] = T[1]` ek element wale set `{T[1]}` ka sabse bada hai. Agar `best[i - 1]` `T[1..i - 1]` ka sabse bada hai, to `max(best[i - 1], T[i])` `T[1..i]` ka sabse bada hai, kyunki wo set purana set plus `T[i]` hai. To har `best[r]` theek sawaal `r` ka jawab hai.

Chalo recurrence ko baaki 2 examples par bhi jaanchte hain, kyunki har ek uska alag hissa test karta hai.

Example 2, `a = -4 -1 -6`:

- Din 1: `T[1] = -4`; `best[1] = T[1] = -4`.
- Din 2: `T[2] = -5`; `best[2] = max(-4, -5) = -4`.
- Din 3: `T[3] = -11`; `best[3] = max(-4, -11) = -4`.

Jawab `-4 -4 -4` hain. Pehli line, `best[1] = T[1]`, hi ise chalaati hai: best ek asli score se shuru hota hai, 0 se nahi.

Example 3, `a = 10^9 10^9 10^9 -10^9`:

- `T = 10^9, 2 · 10^9, 3 · 10^9, 2 · 10^9`.
- `best = 10^9, 2 · 10^9, 3 · 10^9, 3 · 10^9`.

`r = 3` aur `r = 4` dono ke jawab 3000000000 hain. Yahan 64-bit type hi ise chalaata hai: `T[3]` already kisi bhi `int` se bada hai.

2 layers yaad rakhne ke liye ek tasveer madad karti hai. Scores `T[1], T[2], ...` ko ek pahadi raaste ki tarah banao jo upar-neeche jaata hai. `best` ab tak chadhe sabse oonche peak ki oonchai hai. Aage chalte hue ya to tum naye, oonche peak par pahunchte ho, aur `best` usse tak badhta hai, ya purane peak se neeche rehte ho, aur `best` nahi hilta. Ye kabhi neeche nahi jaata, tab bhi jab raasta Example 1 ke din 4 jaisi ghaati me gire.

Ab lalchaane wale galat raaste.

**Galat raasta 1: maximum ko 0 se shuru karna.** `best[0] = 0` likhna aur phir har `i` ke liye 1 se `best[i] = max(best[i - 1], T[i])` bahut natural hai, kyunki `T[0] = 0` prefix array me wahin hai. **Lekin ye galat jawab hai!** Ye din 1 se pehle ke 0 ko ek din maanta hai. Example 2 par `best[1] = max(0, -4) = 0`, aur output `-4 -4 -4` ki jagah `0 0 0` hai. Prefix **sum** ko neutral shuruaat ke liye `T[0] = 0` chahiye, kyunki 0 jodna kuch nahi badalta. Prefix **maximum** ko bhi neutral shuruaat chahiye, aur `max` ke liye neutral value "minus infinity" hai, 0 nahi. **Shuru ki value us operation ke liye neutral honi chahiye jo tum dohra rahe ho.**

> **Note:** Prefix sum ke liye 0 se shuru karo. Prefix product ke liye 1 se. Prefix maximum ke liye minus infinity se (ya khud pehla element lo). Prefix minimum ke liye plus infinity se. Har shuruaat wo value hai jo pehle element ko nahi badalti.

**Galat raasta 2: best score ki jagah best din.** "Sabse zyada points" jaldi me padhkar kuch log `a[i]` ka prefix maximum rakhte hain. Example 1 par `r = 3` ke saath best din 5 hai, par best score 6, kyunki din 1 se 3 milkar 5 - 3 + 4 = 6 dete hain. Aur dinon `3 -10 4 4` ke saath best din 4 hai jabki best score 3, to ye bahut bada bhi ho sakta hai aur bahut chhota bhi. **Maximum `T` par chalna chahiye, `a` par nahi.**

**Galat raasta 3: `int` total.** `int T` ke saath Example 3 ka teesra din 3 · 10^9 deta hai, jo 32 bits me ghoomkar -1294967296 ban jaata hai, aur best 3 · 10^9 ki jagah 2 · 10^9 ban jaata hai. 10^9 ki 2 · 10^5 values tak ke total ko 64 bits chahiye.

**Galat raasta 4: har sawaal ka jawab `T[r]` se dena.** Ye din `r` ka score hai, din `r` tak ka best nahi. Example 1 par `r = 6` 2 print karega.

Jo mila uska recap:

1. `T[i] = T[i - 1] + a[i]`, 64-bit me.
2. `best[1] = T[1]`, phir `best[i] = max(best[i - 1], T[i])`.
3. Har sawaal `best[r]` print karta hai.

Chalo ise C++ me likhte hain:

```cpp
vector<long long> T(n + 1, 0), best(n + 1, 0);
for (int i = 1; i <= n; i++) {
    T[i] = T[i - 1] + a[i];
    best[i] = (i == 1) ? T[i] : max(best[i - 1], T[i]);
}
while (q--) {
    int r;
    cin >> r;
    out += to_string(best[r]);
    out += '\n';
}
```

Aur wahi Java me:

```java
long[] T = new long[n + 1], best = new long[n + 1];
for (int i = 1; i <= n; i++) {
    T[i] = T[i - 1] + a[i];
    best[i] = (i == 1) ? T[i] : Math.max(best[i - 1], T[i]);
}
while (q-- > 0) {
    int r = in.nextInt();
    out.append(best[r]).append('\n');
}
```

`(i == 1) ? T[i] : ...` wali line "khud pehla element lo" wali shuruaat hai. Ek aur sahi tareeka C++ me `best[0] = LLONG_MIN` (Java me `Long.MIN_VALUE`) aur `i = 1` se seedha `max` hai. Ye yahan safe hai kyunki hum `best[0]` se sirf compare karte hain, usme kabhi jodte nahi, to wo overflow nahi ho sakta.

## Code likho

Agar 2 layers saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `T` aur `best` 64-bit hain?
- Kya `T` `T[0] = 0` se shuru hokar `i = 1` se `n` tak `a[i]` jodta hai?
- Kya `best[1] = T[1]` hai, kabhi 0 nahi?
- Kya `best[i]` `T[i]` se compare karta hai, `a[i]` se nahi?
- Kya har sawaal `best[r]` print karta hai, `T[r]` nahi?
- Kya jawab 1 string me bante hain aur ek baar print hote hain, fast input ke saath?

[[code-tabs]]

5 programs wahi ek pass karte hain, `T` aur `best` ko saath-saath bharte hue, aur phir har sawaal ka jawab 1 array read se dete hain. C reference sirf running total aur `best` array rakhta hai, kyunki `T[i]` sirf ek baar chahiye. JavaScript plain numbers use karta hai: har total size me 2 · 10^14 se neeche rehta hai, 2^53 se kahin kam, to wo exact hain. Python ke integers kabhi overflow hote hi nahi.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain. Hum `T` aur `best` ko din-ba-din badhte dekhte hain, phir 3 sawaal `best` padhte hain.

[[visual:peak-dry-run]]

`T` ban jaata hai `5 2 6 -2 4 2`, aur `best` ban jaata hai `5 5 6 6 6 6`. Sawaal `best[2] = 5`, `best[3] = 6` aur `best[6] = 6` padhte hain.

**Time complexity:** dono arrays banane ka O(n) ka 1 pass, phir har sawaal O(1), to O(n + q). n = 2 · 10^5 aur q = 5 · 10^4 ke liye ye lagbhag 2.5 · 10^5 steps hain, brute force ke 10^10 ke muqable.

**Space complexity:** `best` ke liye O(n) (aur `T`, jise sirf running total rakhkar hata sakte hain).

Dilchasp observations:

- **Prefix ideas ek ke upar ek lagte hain.** Prefix sum ka prefix maximum ek hi loop me bas 2 ek-line recurrences hai.
- **Shuru ki value recurrence ka hissa hai.** `+` ke liye 0 neutral hai, `max` ke liye minus infinity. Galat wala lagaana yahan sabse aam bug hai.
- **Best kabhi nahi girta.** `best` ek non-decreasing array hai, to badhte `r` ke jawab kabhi neeche nahi jaate.
- **Best din aur best score alag cheezein hain.** Din judte hain; ek shaandaar din ek bure din se mit sakta hai, aur kai achhe din milkar best single din ko hara sakte hain.
- **64 bits length guna size se aate hain.** 10^9 ki 2 · 10^5 values 2 · 10^14 banati hain.

Humne kaise test kiya:

- Brute force ne, har sawaal par din 1..r chalkar, har chhota test check kiya.
- Sirf haar wale inputs aur gehri shuruaat ke saath dheemi chadhaai (`-5 1 1 1 1`) 0 se shuru hua maximum pakadte hain.
- `3 -10 4 4` jaise inputs aur Example 1 `T` ki jagah `a` ka prefix maximum pakadte hain.
- 3 · 10^9 aur usse zyada ke totals, aur bade tests me 10^13 se zyada, `int` pakadte hain.
- 2 · 10^5 dinon ke ant ke paas 5 · 10^4 sawaal har sawaal par dobara scan pakadte hain.
- Saare zeros, ek din, aur sabse chhota aur sabse bada jawab kinaare check karte hain.

Aam galtiyan:

- Maximum ko 0 se shuru karna, to din 1 se pehle ka score ginta hai.
- Running totals ki jagah rozana ke points ka maximum lena.
- `best[r]` ki jagah `T[r]` print karna.
- Totals ko `int` me rakhna.
- Har sawaal ke liye din 1..r dobara chalna.

Is chapter ke related problems: `rainfall-range-totals` (akela prefix sum), `lowest-wallet-start` (running total ka prefix minimum, is problem ka aaina) aur `stock-days-queries` (mushkil sawaalon ke liye running extreme ko abhi ki value ke saath jodna).

Interview follow-ups:

- **Agar sawaal ye bhi poochhe ki best pehli baar kis din aaya?** Doosra array `bestDay[i]` rakho: `bestDay[i - 1]` copy karo, aur use `i` tabhi karo jab `T[i] > best[i - 1]` (strictly, taaki sabse pehla din bache).
- **Agar har sawaal `l` aur `r` de, aur din `l..r` me best score maange?** Prefix maximum sirf "din 1 se" ka jawab deta hai. Range maximum ko sparse table (O(n log n) setup ke baad har sawaal O(1)) ya segment tree chahiye.
- **Agar sawaal ab tak ka sabse kam score ho?** `max` ko `min` se badlo aur shuruaat plus infinity se, ya khud `T[1]` lo. Baaki sab wahi.
- **Agar pehle din se baad ke din tak sabse bada uchhaal chahiye, `i < j` ke saath `T[j] - T[i]`?** `j` ko left se right chalao aur `j` se pehle `T` ka prefix minimum rakho. Jawab sabse bada `T[j] - (prefix minimum)` hai.
- **Agar din ek-ek karke aayein, beech me sawaalon ke saath?** Tab arrays ki zaroorat bhi nahi: running total aur ab tak ka best rakho, aur din aane par dono update karo.

**Revision card:** `T[i] = T[i - 1] + a[i]`; `best[1] = T[1]`, `best[i] = max(best[i - 1], T[i])`; jawab `best[r]`; O(n + q), 64-bit. Jaal: best 0 se shuru, `T` ki jagah `a` ka max, `best[r]` ki jagah `T[r]`, `int`, dobara scan.

**Prefix ideas ek ke upar ek lagte hain: prefix sum ka prefix maximum 2 ek-line recurrences hai, aur har ek ko wo shuru ki value chahiye jo uske apne operation ke liye neutral ho.**
