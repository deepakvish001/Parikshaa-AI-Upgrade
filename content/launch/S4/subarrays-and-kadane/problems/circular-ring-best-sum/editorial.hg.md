## Samasya

**Ring me khadi `n` dukaanon ke munafe `v[1..n]` diye hain, jahan dukaan `n` dukaan 1 ke bagal me hai. 1 se `n` padosi dukaanon ke block ka sabse bada total print karo. Block dukaan `n` se dukaan 1 par ja sakta hai, aur koi dukaan do baar use nahi ho sakti.**

```
Input:
7
4 -2 -6 3 -1 -5 6

Output:
10
```

Agar dukaanein ek seedhi line me hoti, to sabse achha block akeli dukaan 7 hota, 6 ke saath. Par market ek ring hai: dukaan 7 ke aage clockwise chalo to dukaan 1 aati hai. To block "dukaan 7, dukaan 1" allowed hai, aur ye `6 + 4 = 10` deta hai. Koi doosra block isse behtar nahi karta.

## Samasya samjho

Turant code par mat koodo. Is chapter ke lesson ne humein seedhi line ke liye Kadane diya. Ye problem line ko mod kar circle bana deta hai, aur ye ek badlaav naye blocks, naye jaal aur ek mashhoor edge case laata hai. To chalo statement dheere padhte hain.

- **Dukaanein ek ring banati hain.** Dukaan 1, dukaan 2, ..., dukaan `n`, aur phir dukaan 1. Array me hum inhe `v[0..n-1]` rakhte hain, is extra niyam ke saath ki index `n - 1` index 0 ke bagal me hai.
- **Block padosiyon ki ek run hai, clockwise.** Ye kisi dukaan se shuru hota hai aur agli dukaanein ek-ek karke leta hai. `n = 7` par dukaan 6, 7, 1, 2 ek block hain. Dukaan 2, 4 nahi: dukaan 3 chhoot gayi.
- **Kam se kam 1 dukaan.** Company ko kuch to kiraye par lena hai. Khaali block, jiska total 0 hai, allowed nahi. **Ye zaroori hai:** jab har dukaan ghaate me ho tab jawab yahi tay karta hai.
- **Zyada se zyada `n` dukaanein, har dukaan zyada se zyada ek baar.** Block poora ring ho sakta hai, par ghoom kar dukaan 1 dobara nahi le sakta. **Ye bhi zaroori hai:** isi wajah se "bas array do baar copy kar do" khatarnaak hai.
- **Jawab block ke munafon ka jod hai.** Hum sirf wo jod print karte hain, kaunsa block ye deta hai wo nahi.

Asal me **blocks ki 2 kism** hain:

| kism | line `v[0..n-1]` par kaisa dikhta hai | `n = 7` ka example |
|---|---|---|
| seedha | ek run `v[a..b]` jo ant ko paar nahi karti | dukaan 4, 5, 6 |
| wrap | ant ki ek run plus shuru ki ek run: `v[a..n-1]` aur `v[0..b]`, `b < a - 1` ke saath | dukaan 6, 7, 1, 2 |

Seedhi kism plain maximum subarray problem hai: Kadane ise hal karta hai. Poora sawaal ye hai ki wrap kism ko har ek check kiye bina kaise sambhalein.

> **Note:** Interview me 2 cheezein ek saath poochho: "Kya block khaali ho sakta hai?" aur "Kya block ek dukaan do baar le sakta hai?". Yahan jawab hain nahi aur nahi. Har jawab code badalta hai, aur har ek ek classic galat jawab ki wajah hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and v[0..n-1] -> 1 pass over the shops, keeping a few numbers -> print 1 number
```

### Input ke sawaal

- Kitni dukaanein? **1 se 2 · 10^5 tak.** 1 dukaan ka ring allowed hai: uska akela block wahi dukaan hai.
- Munafa kitna bada? **-10^9 se 10^9 tak.** Ye 0 ho sakta hai aur negative bhi.
- Kya har munafa negative ho sakta hai? **Haan.** Sample 2 aisa hi hai.
- Kya har munafa positive ho sakta hai? **Haan.** Tab sabse achha block poora ring hai, ek baar liya hua.
- Kya dukaanein clockwise kram me di gayi hain? **Haan,** pehle dukaan 1 aur aakhir me dukaan `n`, aur dukaan `n` dukaan 1 ke bagal me hai.

### Output ke sawaal

- Kitne numbers? **Theek 1.**
- Kya ye negative ho sakta hai? **Haan,** jab har dukaan ghaate me ho. Ye 0 bhi ho sakta hai.
- Ye kitna bada ho sakta hai? Block me zyada se zyada `2 · 10^5` dukaanein hain, har ek zyada se zyada `10^9`, to total size me zyada se zyada `2 · 10^14` hai. `int` sirf `2,147,483,647` tak rakhta hai, aur `10^9` ki 3 dukaanein hi use paar kar jaati hain. **Har sum ko 64 bits chahiye:** C++ me `long long`, Java me `long`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch rings haath se hal karte hain.

**Example 1:** Sample 1, `v = 4 -2 -6 3 -1 -5 6` → `10`.

**Kyun ye example?** Sabse achha seedha block sirf 6 hai, aur sabse achha block wrap hota hai: dukaan 7 phir dukaan 1. Jo hal dukaanon ko seedhi line maanta hai wo 6 print karta hai. Isme beech me ghaate ki ek lambi run bhi hai, jo aage chal kar poore tareeke ki chaabi banegi.

**Example 2:** Sample 2, `v = -3 -1 -4 -2` → `-1`.

**Kyun ye example?** Har dukaan ghaate me hai. Sabse achha block wo akeli dukaan hai jiska ghaata sabse chhota hai. Jo hal kabhi bhi khaali block allow karta hai wo 0 print karta hai, aur hum dekhenge ki sabse aam circular tareeka galti se theek yahi karta hai.

**Example 3:** Sample 3, `v = 5 -1 5` → `10`.

**Kyun ye example?** Poora ring 9 deta hai, par 1 ghaate ke chaaron taraf wrap karna `5 + 5 = 10` deta hai. Ye "koi dukaan do baar nahi" niyam bhi dikhata hai: aage `-1` aur `5` dobara lena 14 deta, jo allowed nahi.

**Example 4:** `v = 1 2 3 4` → `10`.

**Kyun ye example?** Har dukaan munafe me hai, to sabse achha block saari 4 dukaanein hain. Ye length limit ka sabse saaf test hai: 4 se zyada dukaanon ka block koi dukaan dohrayega, to 10 chhat hai, 20 nahi.

Chalo Example 1 haath se hal karte hain, index 0 se shuru karke. Pehle seedhe blocks. Kadane "yahan khatam hone wala sabse achha block" rakhta hai:

- Dukaan 1 (`v[0] = 4`): yahan khatam hone wala sabse achha block `4` hai.
- Dukaan 2 (`v[1] = -2`): extend `4 - 2 = 2` ya naye sire se `-2`. Extend: `2`.
- Dukaan 3 (`v[2] = -6`): extend `2 - 6 = -4` ya naya `-6`. Extend: `-4`.
- Dukaan 4 (`v[3] = 3`): extend `-4 + 3 = -1` ya naya `3`. Naya: `3`.
- Dukaan 5 (`v[4] = -1`): extend `3 - 1 = 2`.
- Dukaan 6 (`v[5] = -5`): extend `2 - 5 = -3` ya naya `-5`. Extend: `-3`.
- Dukaan 7 (`v[6] = 6`): extend `-3 + 6 = 3` ya naya `6`. Naya: `6`.

Inme sabse achha `6` hai. To sabse achha seedha block 6 hai.

Ab wrap blocks. Chalo kuch likhte hain jo dukaan 7 aur dukaan 1 dono use karte hain:

- dukaan 7, 1: `6 + 4 = 10`.
- dukaan 7, 1, 2: `6 + 4 - 2 = 8`.
- dukaan 6, 7, 1: `-5 + 6 + 4 = 5`.
- dukaan 4, 5, 6, 7, 1: `3 - 1 - 5 + 6 + 4 = 7`.

Sabse achha 10 hai. Sabko likhna dheema hai, to chalo dekhte hain ki wrap block kya chhodta hai. "Dukaan 7, 1" dukaan 2 se 6 chhodta hai: `-2 - 6 + 3 - 1 - 5 = -11`. Ring ka total `4 - 2 - 6 + 3 - 1 - 5 + 6 = -1` hai. Aur `-1 - (-11) = 10`. Ye sanyog nahi hai.

Observations:

- **Wrap block aur uski chhodi hui dukaanein milkar poora ring banati hain.** To `wrapped total = ring total - left-out total`.
- **Wrap block ki chhodi hui dukaanein ek seedha block banati hain.** Wo line ke beech me baithti hain, ant ki run aur shuru ki run ke beech, aur kisi bhi ant ko nahi chhooti.
- **To sabse achha wrap block sabse bura seedha block chhodta hai.** Chhoda hua hissa jitna chhota, baaki utna bada.
- **Sabse bura seedha block `max` ki jagah `min` wala Kadane hai.** "Extend karo ya naye sire se shuru karo", par chhota choice rakho.
- **Sabse achha seedha block aur sabse bura seedha block ek hi pass me mil sakte hain,** ring ke total ke saath.

**Pehle ek galat mod.** Rings ke liye ek mashhoor trick hai "array do baar likho aur maan lo ki line hai": `4 -2 -6 3 -1 -5 6 4 -2 -6 3 -1 -5 6`. Ab ring ka har block doubled line ka ek seedha block hai. To 14 numbers par plain Kadane chalao. Example 1 par ye 10 dhoondhta hai, sahi jawab. Ab Example 4 try karo, `1 2 3 4`. Doubled line `1 2 3 4 1 2 3 4` hai, aur Kadane khushi se saare 8 numbers le leta hai: 20. **Par ye galat jawab deta hai!** Jawab 10 hai. Doubled line me `n` se lambe blocks hain, aur wo dukaanein do baar lete hain. Kadane ko pata hi nahi ki block `n` dukaanon ke baad rukna chahiye. Example 3 bhi aise hi fail hota hai: `5 -1 5 5 -1 5` 18 deta hai, sahi 10 ke saamne. **Seekh: doubling har ring block ko line block bana deti hai, par nakli blocks bhi jod deti hai. Ya to length `n` tak limit karo (jo plain Kadane nahi kar sakta), ya aisa tareeka lo jo ring se lamba block kabhi banata hi nahi.**

**Doosra galat mod.** Ab hamare paas saaf formula hai: jawab = `max(best straight block, ring total - worst straight block)`. Example 2 try karo, `-3 -1 -4 -2`. Sabse achha seedha block `-1` hai. Sabse bura seedha block poori line hai, `-10`. Ring ka total bhi `-10` hai. To formula deta hai `max(-1, -10 - (-10)) = max(-1, 0) = 0`. **Par ye galat jawab deta hai!** Jawab `-1` hai. Kis block ka total 0 hai? Ring minus poora ring: khaali block. Formula ne chupchaap 0 dukaanon ka block chun liya, jise statement mana karta hai. **Seekh: complement trick tabhi sahi hai jab chhoda hua hissa poora ring na ho. Jab har dukaan ghaate me ho, sabse bura seedha block poora ring hai, aur "wrap" option khaali block hai. Us case me jawab sabse achha seedha block hai.**

Ye theek kab hota hai? Wrap option khaali block se 0 tabhi hota hai jab sabse bura seedha block poora ring ho. Agar sabse achha seedha block 0 ya zyada hai, to sahi jawab kam se kam utna hai, to nakli 0 kabhi asli jawab se bada nahi ho sakta, aur koi nuksaan nahi karta. Agar sabse achha seedha block 0 se neeche hai, to har akeli dukaan 0 se neeche hai, aur tab kisi bhi kism ka koi block sabse achhi akeli dukaan ko nahi hara sakta. To niyam chhota hai: **agar sabse achha seedha block negative hai, use print karo; warna 2 options me se bada print karo.**

### Brute force

Seedha tareeka statement ke peeche chalta hai: har shuruaati dukaan aur 1 se `n` tak har lambai try karo, clockwise chalte hue jodte jao.

```
best = -infinity
for s = 0 .. n - 1:
    run = 0
    for len = 1 .. n:
        run += v[(s + len - 1) mod n]
        best = max(best, run)
print best
```

Ye saaf taur par sahi hai. Ye ring ka har block theek ek baar dekhta hai: har shuruaat, har lambai. Ye kabhi `n` se zyada dukaanein nahi leta, to koi dukaan do baar nahi ginti, aur kabhi 0 dukaanein nahi leta, kyunki `best` pehli dukaan judne ke baad hi update hota hai. `best` ko minus infinity se shuru karna (0 se nahi) sab-negative ring ko sahi rakhta hai.

Ye kitna dheema hai? `n` shuruaatein guna `n` lambaiyan `n^2` steps hain. `n = 2 · 10^5` ke liye ye `4 · 10^10` steps hain. C++ program second me shayad `10^9` simple steps karta hai, to isko 1 second ki limit ke saamne 30 second se kaafi zyada chahiye. Hamare tests me C++ brute force sabse bade ring par lagbhag 50 second leta hai. Kuch hazaar dukaanon ke rings ke liye ye achha checker hai.

Barbaadi kahan hai? Har shuruaat ke liye brute force wo sums dobara banata hai jo wo doosri shuruaaton se pehle dekh chuka hai. Seedhi line par Kadane ne theek yahi barbaadi hataayi thi, "yahan khatam hone wala sabse achha block" ek index se agle tak le jaakar. Ring par complement trick humein wahi carry dobara use karne deti hai.

### Optimal

Index 0 se `n - 1` tak 1 pass me, 5 numbers rakho:

- `hi`: current dukaan par **khatam hone wale** seedhe block ka sabse bada sum.
- `lo`: current dukaan par khatam hone wale seedhe block ka sabse chhota sum.
- `bestHi`: ab tak dekha sabse bada `hi`: sabse achha seedha block.
- `bestLo`: ab tak dekha sabse chhota `lo`: sabse bura seedha block.
- `total`: ab tak ki saari dukaanon ka jod.

Dukaan 0 ke liye sab `v[0]` se shuru hote hain. Har agli dukaan ke liye:

```
hi = max(v[i], hi + v[i])
lo = min(v[i], lo + v[i])
bestHi = max(bestHi, hi)
bestLo = min(bestLo, lo)
total += v[i]
```

Aakhir me:

```
if bestHi < 0: answer = bestHi
else:          answer = max(bestHi, total - bestLo)
```

Chalo Example 1 ek table ke saath chalate hain. Har column us dukaan ke baad ki state hai.

| dukaan | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| v | 4 | -2 | -6 | 3 | -1 | -5 | 6 |
| hi | 4 | 2 | -4 | 3 | 2 | -3 | 6 |
| lo | 4 | -2 | -8 | -5 | -6 | -11 | -5 |
| bestHi | 4 | 4 | 4 | 4 | 4 | 4 | 6 |
| bestLo | 4 | -2 | -8 | -8 | -8 | -11 | -11 |
| total | 4 | 2 | -4 | -1 | -2 | -7 | -1 |

Aakhir me `bestHi = 6`, jo negative nahi, to jawab `max(6, -1 - (-11)) = max(6, 10) = 10` hai. Sabse bura seedha block, `-11`, dukaan 2 se 6 hai, aur ring minus wo dukaanein theek "dukaan 7, dukaan 1" hai.

Dukaan 4 par `lo` row dekho: ye `-5` hai, `3` nahi. `-8` ko `3` se extend karna `-5` deta hai, jo `3` se naye sire se shuru karne se chhota hai, to min wala version extend karta hai. Min Kadane max wale ka aaina hai: wo running block tab tak rakhta hai jab tak block use neeche rakhe.

Ab Example 3, `5 -1 5`: `hi` `5, 4, 9` chalta hai, to `bestHi = 9`. `lo` `5, -1, 4` chalta hai, to `bestLo = -1`. `total = 9`. Jawab `max(9, 9 - (-1)) = 10` hai, wrap block "dukaan 3, dukaan 1". Ye tareeka kabhi `n` se zyada dukaanon ka block nahi banata, kyunki wrap block ring minus kam se kam 1 dukaan ka block hai.

Aur Example 2, `-3 -1 -4 -2`: `bestHi = -1`, jo negative hai, to hum turant `-1` print karte hain aur `total - bestLo = 0` ko dekhte hi nahi.

Example 4, `1 2 3 4`: `bestHi = 10` (poori line ek seedha block hai), `bestLo = 1`, `total = 10`, aur `max(10, 10 - 1) = 10`. Sabse chhoti dukaan chhodna 9 deta hai; sab rakhna 10. Poora ring ek seedha block hai, to Kadane max use cover karta hai.

> **Note:** Poora ring ek seedha block ginta hai: dukaan 1 se `n`. To `bestHi` pehle se "sab le lo" cover karta hai, aur wrap option ko sirf 1 se `n - 1` dukaanon ke blocks cover karne hain. Isiliye kam se kam 1 dukaan chhodna, jaisa `total - bestLo` karta hai, kuch nahi khota.

**Ye sahi kyun hai?** Ring ka har block 3 me se ek cheez hai. (1) Ek seedha block, poore ring samet: Kadane se `bestHi` inme sabse achha hai. (2) `n` se kam dukaanon ka wrap block: uska chhoda hua hissa kam se kam 1 dukaan ka seedha block hai jo kisi ant ko nahi chhoota, to uska total `total - (that block)` hai, jo zyada se zyada `total - bestLo` hai. (3) Aur kuch nahi: jo block ant paar kare aur `n` se chhota na ho wo phir se poora ring hai. To sahi jawab zyada se zyada `max(bestHi, total - bestLo)` hai. Doosri disha me, `total - bestLo` sabse bure seedhe block ke bahar ki dukaanon ka total hai. Agar wo block poori line nahi hai, to bahar ki dukaanein ring ka ek asli block banati hain (wrap wala, ya kisi ant par seedha wala), to value mil sakti hai. Agar wo poori line hai, to value khaali block se 0 hai, aur humne upar dikhaya ki ye sirf `bestHi < 0` par maayne rakhta hai, jise `if` sambhalta hai. To apne 1 exception ke saath formula theek jawab hai.

Ek baareek baat: agar sabse bura seedha block kisi ant ko chhoota hai, maan lo dukaan 1 se 3? Tab uske bahar ki dukaanein, dukaan 4 se `n`, ek seedha block hain, wrap wala nahi. Ye theek hai. Uska total phir bhi `total - bestLo` hai, aur ye asli block hai, to value mil sakti hai. Formula ko kabhi jaanna nahi padta ki usne kaunsi kism dhoondhi.

**C++.**

```cpp
long long total = v[0];
long long hi = v[0], lo = v[0], bestHi = v[0], bestLo = v[0];
for (int i = 1; i < n; i++) {
    hi = std::max(v[i], hi + v[i]);
    lo = std::min(v[i], lo + v[i]);
    bestHi = std::max(bestHi, hi);
    bestLo = std::min(bestLo, lo);
    total += v[i];
}
long long ans = (bestHi < 0) ? bestHi : std::max(bestHi, total - bestLo);
```

Har variable `long long` hai. 0 ki jagah `v[0]` se shuru karne ka matlab hai ki koi "minus infinity" chunna nahi padta, aur sab-negative ring shuruaati values se hi sambhal jaata hai. Hum `std::max` prefix ke saath likhte hain taaki ye kabhi hamare apne kisi naam se na takraaye.

**Java.**

```java
long total = v[0];
long hi = v[0], lo = v[0], bestHi = v[0], bestLo = v[0];
for (int i = 1; i < n; i++) {
    hi = Math.max(v[i], hi + v[i]);
    lo = Math.min(v[i], lo + v[i]);
    bestHi = Math.max(bestHi, hi);
    bestLo = Math.min(bestLo, lo);
    total += v[i];
}
long ans = (bestHi < 0) ? bestHi : Math.max(bestHi, total - bestLo);
```

Array `v` ek `long[]` hai, to `hi + v[i]` ek 64-bit sum hai. Agar `v` ek `int[]` hota aur `hi` ek `long`, to Java phir bhi sahi widen karta, par `int` wala `total` ya `hi` chupchaap wrap ho jaata: Java me overflow crash nahi karta, bas galat number deta hai.

**Complexity ke dabbe.** Brute force O(n^2) hai. Kya sorting madad karegi? Nahi: dukaanon ka kram hi poora problem hai. Binary search ko kuch monotone chahiye, aur block sums monotone nahi. Doubled line par prefix sums aur "window me sabse chhota prefix" ke structure se O(n log n) mumkin hota, par humein uski zaroorat nahi. O(n) ka matlab har dukaan par constant kaam, jo theek 2 Kadane runs dete hain. Isse behtar nahi ho sakta, kyunki har munafa kam se kam ek baar padhna hi hai.

## Code likho

Agar blocks ki 2 kism aur table saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `hi`, `lo`, `bestHi`, `bestLo` aur `total` sab `v[0]` se shuru hote hain, aur kya loop index 1 se shuru hota hai?
- Kya `lo` dono jagah `min` use karta hai, aur `hi` dono jagah `max`?
- Kya complement use karne se pehle sab-negative case `bestHi < 0` se check hota hai?
- Kya har sum 64-bit hai, `total - bestLo` samet?
- Kya array ek hi baar likha gaya hai, kabhi double nahi?
- Kya 1 dukaan ka ring chalta hai? Loop chalta hi nahi, `bestHi = v[0]`, aur jawab dono taraf se `v[0]` hai.

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 dukaanein hain, to C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class (ek `BufferedReader` ek `StringTokenizer` ke saath). Output 1 number hai, to print karna yahan chinta nahi.

**Brute force ke saamne test karo.** Ek jaldi wala stress test `n` 8 tak aur values `-5..5` me random rings banata hai, dono programs chalata hai, aur pehle farak par ruk jaata hai. Kuch sau koshishon me ye sab-negative bug dhoondh leta hai (3 ya 4 negatives ka random ring aam hai), doubled-array bug (positive total wala koi bhi ring), aur seedhi-line bug (koi bhi ring jiske dono ant positive hon). Ye `int` overflow nahi dhoondhega, kyunki chhoti values chhote sums deti hain; uske liye jaan-boojh kar badi values ka test chahiye, isiliye hidden tests me ek hai.

**Overflow kaisa dikhta hai.** `10^9` ki 3 dukaanon ke saath sahi jawab `3000000000` hai. `int` sums wala Java hal `2000000000` print karta hai. Saari 3 dukaanon ka block `3000000000` jodta hai, jo `-1294967296` par wrap hota hai (sahi value minus `2^32`), to program wo block phenk deta hai aur uski jagah 2 dukaanon ka block rakhta hai. Na kuch crash hota hai na koi chetaavni: jawab bas chupchaap chhota hai.

[[code-tabs]]

C++ aur Java code kadam-dar-kadam milte hain: `n` aur munafe padho, dono Kadane aur total 1 loop me chalao, phir 1 `if` se chuno. C version array store bhi nahi karta: wo har munafa padhta hai, 5 numbers update karta hai aur use bhool jaata hai. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag `9 · 10^15` tak har poora number theek rakhte hain; hamare sums size me `2 · 10^14` se neeche rehte hain, to plain numbers safe hain.

## Jaancho aur seekho

Chalo code Sample 1 par chalate hain. Hum har dukaan par khatam hone wala sabse achha aur sabse bura block, ab tak ka sabse achha aur sabse bura seedha block, aur running total dekhte hain, aur phir aakhri chunaav.

[[visual:ring-block-dry-run]]

Sabse achha seedha block 4 par rehta hai jab tak dukaan 7 use 6 tak nahi uthaati. Sabse bura seedha block dukaan 3 par -8 tak aur dukaan 6 par -11 tak girta hai. Total -1 par khatam hota hai, aur wrap option `-1 - (-11) = 10` jeetta hai.

**Time complexity:** O(n): 1 pass, har dukaan par constant steps. `n = 2 · 10^5` ke liye ye lagbhag `10^6` simple steps hain, brute force ke `4 · 10^10` ke saamne.

**Space complexity:** input padhne ke alaava O(1). C version sirf 5 numbers rakhta hai; C++, Java aur Python versions array sirf isliye rakhte hain kyunki wo pehle use padhte hain.

Dilchasp observations:

- **Ring wala problem aksar complement dekh kar line wala problem ban jaata hai.** Sabse achha wrap block ring minus sabse bura seedha block hai.
- **Kadane minimum ke liye bhi chalta hai.** `max` ko `min` se badlo aur sabse bura block mil jaata hai. Dono 1 pass me chalane ka koi extra kharcha nahi.
- **Khaali block complement ke andar chhupa hai.** Jab bhi jawab "total minus kuch" ho, poochho ki kya wo kuch sab kuch ho sakta hai.
- **Array double karna muft nahi.** Ye har ring block ko line block banata hai, par `n` se lambe nakli blocks bhi banata hai. Doubling tabhi safe hai jab lambai limit ho, jaise fixed window ke saath.
- **Poora ring ek seedha block hai.** To wrap side ko kabhi "sab le lo" sochna nahi padta, aur 2 options milkar har block theek cover karte hain.

Humne kaise test kiya:

- Brute force ne, har shuruaat aur lambai try karke, har chhota test check kiya.
- 1 dukaan ke rings us loop ko check karte hain jo kabhi chalta nahi.
- Rings jahan har dukaan ghaate me hai, barabar ghaate aur sabse chhoti value `-10^9` samet, 0 print karna pakadte hain.
- Rings jahan har dukaan munafe me hai, aur `5 -1 5` jaise rings, bina length limit ke array double karna pakadte hain.
- Dono ant par bade munafe aur beech me ghaate wale rings dukaanon ko line maanna pakadte hain.
- Beech me munafe aur ant par ghaate wale rings check karte hain ki wrap option galti se na jeete.
- `10^9` ki 3 dukaanein, aur `10^9` ki 7 · 10^4 dukaanein, sums ko `2^31 - 1` ke paar le jaati hain (`7 · 10^13` tak) aur `int` pakadti hain.
- 2 · 10^5 dukaanein O(n^2) brute force pakadti hain.

Aam galtiyan:

- Bina sab-negative check ke `max(bestHi, total - bestLo)` print karna, jo 0 print karta hai.
- Kisi bhi Kadane me `best` ko pehli value (ya minus infinity) ki jagah 0 se shuru karna.
- Doubled array par Kadane chalana, taaki block ek dukaan do baar le.
- Wrap bhool kar sirf seedhi line hal karna.
- Block sums 64-bit rakhte hue `total` ko `int` me rakhna: tab `total - bestLo` overflow hota hai.
- Copy-paste se min Kadane me `max` use karna, taaki `lo` asal me ek aur `hi` ban jaaye.

Is chapter ke related problems: `best-stretch-min-length-k` (lambai par neeche ki limit ke saath sabse achha block, prefix sums aur running minimum se), `repeated-tape-best-sum` (ek line jo kai baar likhi gayi hai, jahan blocks copies paar kar sakte hain) aur `two-disjoint-best-stretches` (2 blocks jo overlap nahi kar sakte).

Interview follow-ups:

- **Ye bhi kaise print karoge ki kaunsi dukaanein block banati hain?** Jab bhi `hi` naye sire se shuru ho, start index track karo, aur jab bhi `lo` naye sire se shuru ho, sabse bure block ka start. Wrap case me block sabse bure block ke ant ke baad wali dukaan se, ghoom kar, uske start se pehle wali dukaan tak hai.
- **Agar block me zyada se zyada `k` dukaanein ho sakti hain?** Complement trick ab kaam nahi karti, kyunki complement ki apni lambai limit hai. Doubled line par prefix sums lo aur har ant ke liye pichhli `k` positions me sabse chhota prefix. Monotonic deque wo minimum har step O(1) me rakhta hai, to total O(n) hai.
- **Agar humein sabse chhota circular block sum chahiye?** Roles badlo: jawab `min(bestLo, total - bestHi)` hai, aaine wale exception ke saath jab har value positive ho.
- **Agar dukaanein ring banati hain aur humein kam se kam `k` dukaanon ka sabse achha block chahiye?** Line par ye `best-stretch-min-length-k` ka tareeka hai. Ring par, kam se kam `k` dukaanon ka wrap block ring minus zyada se zyada `n - k` dukaanon ka seedha block hai, jiske liye upar wale follow-up ka windowed minimum chahiye.
- **Agar khaali block allowed ho?** Tab jawab `max(0, the formula)` hai, aur sab-negative exception gayab: sab-ghaate wale ring ke liye khaali block imaandaar jawab hai.

**Revision card:** jawab = `bestHi` agar `bestHi < 0`, warna `max(bestHi, total - bestLo)`; dono Kadane aur total 1 pass me; 64-bit; bina lambai limit kiye array kabhi double mat karo.

**Ring par, wrap hone wala sabse achha block poora ring minus wo sabse bura block hai jo wrap nahi hota: par jab wo sabse bura block poora ring ho, tum khaali block dekh rahe ho, to sabse achhe seedhe block par wapas aao.**
