## Samasya

**`n` din ke daam diye hain jo kabhi neeche nahi jaate, aur `q` budgets. Har budget `b` ke liye wo aakhri 1-based din print karo jiska daam zyada se zyada `b` hai, ya `0` agar aisa koi din nahi.**

```
Input:
7 3
20 25 25 30 40 40 55
40 24 10

Output:
6
1
0
```

40 rupaye me din 1 se 6 theek hain (din 6 theek 40 ka hai) aur din 7 55 ka hai, to jawab 6 hai. 24 rupaye me sirf din 1 fit hota hai. 10 rupaye me koi din fit nahi hota, to hum 0 print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle seedhe shabdon me bolte hain ki "aakhri affordable din" kya hai.

Daam kabhi neeche nahi jaate: `p[1] ≤ p[2] ≤ ... ≤ p[n]`. To jaise-jaise din beette hain, crate utna hi ya usse zyada mehnga hota hai. Agar Kamla din 5 afford kar sakti hai, to din 1 se 4 bhi kar sakti hai, kyunki unka daam utna ya kam hai. Agar wo din 5 afford nahi kar sakti, to din 6, 7, ... bhi nahi. To **affordable din hamesha shuruaat ka ek block hain**: din 1 se `d`, aur uske baad kuch nahi. Jawab us block ka ant hai, `d`.

Teen baatein output tay karti hain:

- **Budget ke barabar daam affordable hai.** Statement yahi kehta hai. Sample 1 me budget 40 din 6 ko dhakta hai, jo theek 40 ka hai.
- **Kai dino ke barabar daam alag-alag gine jaate hain.** Din 5 aur 6 dono 40 ke hain. Jawab unme **aakhri**, 6, hai, pehla nahi.
- **Agar din 1 bhi mehnga hai, to 0 print karo.** -1 nahi, khaali line nahi: 0.

Ye sawaal "budget me sabse mehnga daam" jaisa nahi hai. Wo sawaal ek daam poochhta hai, aur yahan hum ek din poochhte hain. Dohraaye daamon ke saath farak asli hai: 40 ke andar sabse mehnga daam 40 hai, par hume wo aakhri din chahiye jisme wo daam hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read prices -> for every budget b: last day with p[d] <= b (or 0) -> print
```

> **Note:** Jab jawab "wo aakhri index jahan kuch sach hai" ho, to code se pehle 2 cheezein check karo: kya wo kuch monotone hai (true, phir false), aur jab wo kabhi sach na ho to kya print karte ho? Yahan: haan, aur 0.

### Input ke baare me sawaal

- Kitne din? **1 se 5 · 10^4 tak.**
- Kitne budgets? **1 se 5 · 10^4 tak.**
- Kya daam sorted hain? **Haan, non-decreasing.** Barabar padosi allowed hain.
- Daam ya budget kitna bada? **1 se 10^9 tak.** `int` dono rakhta hai.
- Kya budget har daam se neeche ho sakta hai? **Haan.** Tab jawab 0 hai.

### Output ke baare me sawaal

- Kitni lines? **Theek `q`.**
- Sabse bada jawab? **`n`,** jab budget aakhri din dhake.
- Kya 2 jawab sahi ho sakte hain? **Nahi.** Aakhri affordable din unique hai.

Chhote sawaal, par har ek code badalta hai: `<=` aur `<` nahi, aakhri copy aur koi bhi copy nahi, aur kuch fit na ho to `0`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** daam `20 25 25 30 40 40 55`, budgets `40 24 10` → `6 1 0`.

**Kyun ye example?** Budget 40 ek run ke ant par 2 daamon ke barabar hai, budget 24 2 daamon ke beech padta hai, aur budget 10 sabse neeche hai. Ek chhoti list par teen alag tarah ke budget.

**Example 2:** daam `50 50 50 50 50`, budgets `50 49 100` → `5 0 5`.

**Kyun ye example?** Poori garmi ka 1 daam hai. Theek 50 ka budget din 5 tak, run ke ant tak, pahunchna chahiye. Jo search pehle dikhe match par rukta hai wo beech ka din print karta hai.

**Example 3:** daam `3 6 9 12 15 18`, budgets `18 17 3 1` → `6 5 1 0`.

**Kyun ye example?** Har daam alag hai, aur budgets 2 siron ko chhoote hain: 18 aakhri daam hai, 3 pehla, 1 usse neeche. Yahin pehle aur aakhri din ki off-by-one galtiyan dikhti hain.

Chalo Example 1 par budget 40 ke saath index 0 se shuru karte hain aur bas chalte hain:

- din 1: 20 `<= 40`, theek.
- din 2: 25, theek.
- din 3: 25, theek.
- din 4: 30, theek.
- din 5: 40, theek (barabar allowed hai).
- din 6: 40, theek.
- din 7: 55, **mehnga.** Aakhri theek din 6 tha.

Ye chaal brute force hai. Budget 24 ke saath wo din 2 par rukti hai (25 > 24), to aakhri theek din 1 hai. 10 ke saath wo din 1 par rukti hai, to jawab 0 hai.

Observations:

- **`p[d] <= b` dino ke ek prefix par true hai aur uske baad false.** Ye monotone predicate hai: true, true, ..., true, false, ..., false.
- **Jawab last true hai.** Lesson ka last-true template use dhoondhta hai.
- **Prefix khaali ho sakta hai** (budget din 1 se neeche) **ya poori list** (budget kam se kam aakhri daam). Template ko dono sambhaalne hain.
- **Din 1 se chalna har budget par O(n) hai,** aur bada budget chaal ko poora le jaata hai.

### Brute force

Seedha tareeka har budget ke liye har din check karta hai.

```
for each budget b:
    day = 0
    for d = 1 to n:
        if p[d] <= b: day = d
    print day
```

Ye saaf taur par sahi hai: ye har din dekhta hai aur aakhri fit hone wala yaad rakhta hai. (Kyunki daam sorted hain, ye pehle na fit hone wale din par ruk sakta tha, par isse worst case nahi badalta.)

Ye kitna dheema hai? Har budget `n` checks leta hai, to saare budgets `n · q`. Limits par ye `5 · 10^4 · 5 · 10^4 = 2.5 · 10^9` checks hain. Ye C++ me bhi kai second hai, aur limit 1 second hai. Jaldi rukne wala version bhi utna hi dheema hai jab har budget bada ho, kyunki tab chaal hamesha din `n` tak pahunchti hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

### Optimal

Hum lesson ka **last-true template** condition `p[mid] <= b` ke saath use karte hain.

```
ans = -1                       // -1 means "no day fits"
lo = 0, hi = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if p[mid] <= b: ans = mid, lo = mid + 1
    else:           hi = mid - 1
print ans + 1
```

Jab `p[mid] <= b` true ho, din `mid + 1` fit hota hai, aur shayad baad ke din bhi, to hum use likhte hain aur right dekhte hain. Jab false ho, din `mid + 1` mehnga hai, aur har baad wala din bhi, to jawab left me hai.

Default `ans = -1` "koi din fit nahi" wale case ko `-1 + 1 = 0` print karwata hai, theek wahi jo statement chahta hai. Koi alag `if` nahi chahiye.

Chalo Example 1 par budget 40 ke saath chalte hain. 0-based indexes me daam:

```
index: 0  1  2  3  4  5  6
price: 20 25 25 30 40 40 55
```

- `lo = 0, hi = 6`, `mid = 3`, daam 30 `<= 40`: true. `ans = 3`, `lo = 4`.
- `lo = 4, hi = 6`, `mid = 5`, daam 40 `<= 40`: true. `ans = 5`, `lo = 6`.
- `lo = 6, hi = 6`, `mid = 6`, daam 55: false. `hi = 5`.
- `lo = 6 > hi = 5`: ruko. `5 + 1 = 6` print karo.

Budget 24:

- `mid = 3`, daam 30: false. `hi = 2`.
- `lo = 0, hi = 2`, `mid = 1`, daam 25: false. `hi = 0`.
- `lo = 0, hi = 0`, `mid = 0`, daam 20: true. `ans = 0`, `lo = 1`.
- Ruko. 1 print karo.

Budget 10: har look false hai (30, 25, 20), `hi` -1 tak girta hai, `ans` -1 rehta hai, aur hum 0 print karte hain.

Aur Example 2 budget 50 ke saath: `mid = 2` true, `ans = 2`, `lo = 3`; `mid = 3` true, `ans = 3`, `lo = 4`; `mid = 4` true, `ans = 4`, `lo = 5`; ruko. 5 print karo. Search run ke ant tak chala kyunki match use nahi rokta.

Example 3 list ke 2 sire check karta hai. Daam `3 6 9 12 15 18` hain, to `n = 6`.

- Budget 18: `mid = 2` (9) true, `lo = 3`; `mid = 4` (15) true, `lo = 5`; `mid = 5` (18) true, `ans = 5`, `lo = 6`. Ruko. 6 print karo, aakhri din. Loop index `n - 1` tak pahuncha kyunki `hi` `n - 1` se shuru hota hai, `n - 2` se nahi.
- Budget 17: wahi pehle 2 looks, phir `mid = 5` (18) false hai, to `hi = 4`, aur 15 wale look se `ans = 4`. 5 print karo.
- Budget 1: `mid = 2` (9) false, `hi = 1`; `mid = 0` (3) false, `hi = -1`. `ans = -1` ke saath ruko. 0 print karo.

To 1 loop, bina kisi special case ke, `n`, beech ka ek din aur 0 deta hai.

**Ye sahi kyun hai?** Kyunki daam sorted hain, `p[i] <= b` `i = 0, ..., d - 1` ke liye true hai aur `i = d, ..., n - 1` ke liye false, kisi `d` ke liye jo 0 se `n` tak hai. Loop 2 vaade nibhaata hai: `lo` ke left ka har index true hai, `hi` ke right ka har index false hai, aur `ans` ab tak dekha sabse right true index hai. Har round ya to `lo` ko ek true index ke aage le jaata hai ya `hi` ko ek false ke pehle, to range chhoti hoti hai. Jab `lo > hi`, true hissa aur false hissa milte hain, aur `ans` aakhri true index hai, `d - 1`, ya -1 agar `d = 0`. Hum `d` print karte hain.

Ab lalchaane wale galat raaste.

Pehla hai **strict comparison**, `p[mid] < b`. Zyaadatar tests me ye same dikhta hai, kyunki random budget kabhi-kabhi hi kisi daam ke barabar hota hai. **Lekin ye galat jawab hai!** Example 1 par budget 40 tab din 5 aur 6 chhod deta hai, jo theek 40 ke hain, aur 4 print karta hai. Statement kehta hai budget ke barabar daam affordable hai. Seekh: **"zyada se zyada" ko `<=` padho aur "se kam" ko `<`, aur aise budget se test karo jo kisi daam ke barabar ho.**

Doosra galat raasta hai **plain search dobara use karna** aur `p[mid] == b` par rukna. Example 1 par ye sanyog se chal jaata hai, kyunki 40 ke barabar pehla look index 5 hai, aakhri 40. Example 2 par ye fail hota hai: pehla look, index 2, me 50 hai, aur ye 5 ki jagah 3 print karta hai. Boundary search barabari par kabhi nahi rukta; wo candidate likhta hai aur boundary ki taraf chalta rehta hai.

Teesra galat raasta hai **galat boundary dhoondhna aur khiskaana bhool jaana**. Kuch log pehla mehnga din dhoondhte hain (`p[mid] > b` ka first true) aur use print karte hain. Wo din jawab se 1 baad hai: Example 1 par budget 40 ke liye wo 7 print karta hai, aur har din dhakne wale budget ke saath `n + 1`. Dono searches theek hain, par alag sawaalon ke jawab dete hain. Pehla mehnga din, 0-based me, theek affordable dino ki ginti hai. 1-based me tumhe 1 ghataana padta hai.

> **Note:** C++ me `upper_bound(p.begin(), p.end(), b) - p.begin()` `b` se upar wale pehle daam ka 0-based index hai, jo affordable dino ki ginti hai, jo hamara jawab hai. Python me ye `bisect_right(p, b)` hai. Ye hamare loop jaise hi jawab dete hain. Hum phir bhi closed `lo <= hi` loop haath se likhte hain, kyunki agle problems ko aisi conditions chahiye jo kisi library call me nahi.

**C++: 1 budget ka aakhri affordable din.**

```cpp
int ans = -1;
int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (p[mid] <= b) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
out += to_string(ans + 1) + "\n";
```

**Java: wahi.**

```java
int ans = -1;
int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (p[mid] <= b) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
out.append(ans + 1).append('\n');
```

Daam aur budgets zyada se zyada 10^9 hain, to `int` me aate hain, aur `mid = lo + (hi - lo) / 2` kabhi overflow nahi hota. Agar daam 10^18 tak ja sakte, to dono ko `long` chahiye hota, aur template wahi rehta.

## Code likho

Agar example aur loop saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya condition `p[mid] <= b` hai, `<=` ke saath?
- True par kya `ans = mid; lo = mid + 1` hai, aur false par `hi = mid - 1`?
- Kya `ans` -1 se shuru hota hai, taaki "koi din nahi" 0 print kare?
- Kya print hua din `ans + 1` hai?
- Kya loop `p[mid] == b` par kabhi jaldi nahi rukta?
- Kya `5 · 10^4` lines ke liye output 1 buffer me jama hota hai?

[[code-tabs]]

Saare 5 programs daam ek baar padhte hain, phir har budget ke liye default -1 ke saath `p[mid] <= b` par last-true search chalaate hain aur `ans + 1` print karte hain. C++ `ios::sync_with_stdio(false)` use karta hai, Java `In` class se padhta hai aur 1 `StringBuilder` print karta hai, aur Python har token ek baar me padhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur 3 budgets dekhte hain.

[[visual:affordable-day-dry-run]]

Budget 40 ke liye search din 4 aur din 6 ko budget me aur din 7 ko mehnga dekhta hai, aur din 6 par rukta hai. 24 ke liye wo din 4 aur din 2 ko mehnga aur din 1 ko theek dekhta hai. 10 ke liye jo bhi din dekhta hai wo mehnga hai, to `ans` -1 rehta hai aur 0 print hota hai.

**Time complexity:** O((n + q) · log n). Padhna O(n + q) hai, aur har budget lagbhag `log2 n` ka 1 binary search hai, to `n = 5 · 10^4` ke liye lagbhag 16 looks. Kul milakar lagbhag `5 · 10^4 · 16 = 8 · 10^5` looks, brute force ke `2.5 · 10^9` checks ke saamne.

**Space complexity:** daamon ke liye O(n).

Dilchasp observations:

- **Sorted values "budget me fit" ko prefix bana deti hain.** Jawab wahan hai jahan prefix khatam hota hai.
- **Last true first false minus 1 hai.** Isiliye `upper_bound` seedha affordable dino ki ginti deta hai.
- **Default value khaali case sambhaalti hai.** `ans = -1` bina alag `if` ke print hue 0 me badal jaata hai.
- **Bugs barabari me rehte hain.** `<` banaam `<=`, aur `==` par rukna, dono sirf tab fail hote hain jab budget kisi daam ke barabar ho.
- **Din, daam nahi.** Dohraaye daamon ke saath "budget me sabse mehnga daam" aur "budget me aakhri din" alag sawaal hain.

Humne ise kaise test kiya:

- Har din check karne wale brute force ne har chhota test check kiya.
- Run ke ant par kisi daam ke barabar budgets `<` aur `==` par rukne ko pakadte hain.
- Pehle daam se neeche ke budgets 0 wala jawab check karte hain.
- Kam se kam aakhri daam wale budgets jawab `n` check karte hain, `n + 1` print karne wale pehle-mehnge-din ke khiskaav ko pakadte hain, aur din 1 se chalne ko dheema banate hain.
- Sabse bade tests me `5 · 10^4` din aur `5 · 10^4` budgets hain.

Aam galtiyan:

- `<=` ki jagah `<` use karna.
- `p[mid] == b` par ruk jaana.
- Budget se upar wala pehla din print karna.
- `ans + 1` ki jagah `ans` print karna, to har din 1 pehle aata hai aur "koi din nahi" -1 print karta hai.
- `ans` 0 se shuru karna, to din 1 se neeche ka budget 1 print karta hai.
- Har budget ke liye din 1 se chalna.

Is chapter ke related problems: `first-and-last-roll-call` (ek hi value ke liye first true aur last true), `doubling-search-probes` (sorted list me value kahan jaati hai, ye dhoondhne ka ek alag tareeka), aur `rate-card-on-date` (kisi din par ya usse pehle aakhri badlaav, dates ki list par wahi last true).

Interview follow-ups:

- **Agar daam upar-neeche ho sakte to?** Predicate ab monotone nahi. Daamon ka running maximum rakho; "din `d` tak har din affordable tha" us par monotone hai, aur wahi search chalta hai.
- **Agar tumhe wo pehla din chahiye jo wo afford nahi kar sakti?** Wo `p[mid] > b` ka first true hai, jo hamara jawab plus 1 hai (ya "kabhi nahi" jab wo `n + 1` ho).
- **Agar har budget 2 crates ke liye ho to?** `2 · p[mid] <= b` compare karo. C++ aur Java me 64-bit product use karo agar daam bade ho sakte hain.
- **Agar budgets bhi sorted aayen to?** Tab sirf aage badhne wala 1 pointer sabka jawab O(n + q) me deta hai, bina binary search ke.
- **Agar tumse poochha jaaye ki ek budget dino ki range `l..r` me kitne din dhakta hai?** Wahi search chalao aur clamp karo: ginti `max(0, min(ans + 1, r) - l + 1)` hai, kyunki affordable din hamesha ek prefix hain.
- **Agar garmi ke dauraan ant me din jude to?** Aakhri se kam se kam utna daam jodne par list sorted rehti hai, to lambi list par bhi wahi search chalta hai.

**Revision card:** `p[mid] <= b` ka last true (`ans = mid`, `lo = mid + 1`, warna `hi = mid - 1`), default `ans = -1`, `ans + 1` print karo; barabar affordable hai; `upper_bound` jaisa.

**Sorted list par "aakhri jo fit ho" ek last-true search hai: khaali case ke liye default value ko bolne do, aur har comparison ko barabar value se test karo.**
