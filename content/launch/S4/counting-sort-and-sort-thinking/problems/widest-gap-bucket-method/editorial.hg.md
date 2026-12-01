## Samasya

**`n` beejon ke weights diye hain. Unhe sorted order me rakho aur 2 neighbouring weights ke beech sabse chauda gap print karo. 1 beej ho, ya saare weights barabar hon, to 0 print karo.**

```
Input:
6
13 2 29 7 20 5

Output:
9
```

Sorted order me weights `2, 5, 7, 13, 20, 29` hain. Neighbours ke beech gaps `3, 2, 6, 7, 9` hain. Sabse chauda `9` hai, `20` aur `29` ke beech, to Kavya apni cut line wahin kheenchti hain.

## Samasya samjho

Turant code par mat koodo. Statement chhota hai, par isme 2 alag kaam chhupe hain, aur fast tareeka dhoondhne se pehle unke naam rakh lena faayde ka hai.

- **Jo order hume mila wo maayne wala order nahi hai.** Beej usi order me aate hain jisme tole gaye. Gaps **sorted** order me naape jaate hain. To `13` aur `2`, jo input me bagal-bagal hain, neighbours bilkul nahi hain.
- **Gap neighbours ke beech hota hai, kinhi bhi 2 weights ke beech nahi.** `29 - 2 = 27` poora phailaav hai, gap nahi. Sabse chauda gap number line par sabse lamba khaali hissa hai jiske dono sire par beej ho aur andar koi beej na ho.
- **Repeat allowed hain.** Weight `50` ke 2 beej neighbours hain aur unka gap `0` hai. Ye jawab kabhi bada nahi karte, par code bhi nahi todne chahiye.

Ye raha Sample 1 number line par. Har `*` ek beej hai:

```
0    5    10   15   20   25   30
  *  * *     *      *        *
  2  5 7    13     20       29
```

Khaali hisse `2..5`, `5..7`, `7..13`, `13..20` aur `20..29` hain. Sabse lamba `20..29` hai, lambai 9.

**Lab ko ye number kyun chahiye?** Jab ek batch me 2 tarah ke beej hon, maan lo ek halki variety aur ek bhaari, to unke weights line par 2 groups banate hain. Sabse chauda gap wahi hai jahan 1 group khatam hota hai aur doosra shuru. Grading line ke liye ye seedhi, imaandaar jagah hai, aur iske liye weights ke alawa kuch nahi chahiye.

> **Note:** Interview me kuch bhi likhne se pehle "neighbour" ka matlab dohrao: "sorted order ke neighbours, to main har weight ko agle bade ya barabar weight se compare karunga, input ke agle weight se nahi". Ye ek line sabse aam galat jawab ko khatam kar deti hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and a[1..n] -> find the widest gap between sorted neighbours -> print 1 number
```

### Input ke sawaal

- Kitne beej? **1 se 2 · 10^5 tak.** To `n = 1` ho sakta hai, aur tab koi neighbour nahi.
- Beej kitna bhaari? **0 se 10^9 tak.** 0 allowed hai.
- Kya weights sorted hain? **Nahi,** wo usi order me aate hain jisme naape gaye.
- Kya 2 beejon ka weight same ho sakta hai? **Haan.** Saare beejon ka bhi.

### Output ke sawaal

- Kitne numbers? **Theek 1.**
- Agar 1 beej hai? **0 print karo.**
- Agar saare weights barabar hain? **0 print karo,** kyunki har gap 0 hai.
- Jawab kitna bada ho sakta hai? **Zyada se zyada `10^9 - 0 = 10^9`.** Ye `int` me aata hai, par hum dekhenge ki fast tareeke ka ek product nahi aata.
- Agar 2 gaps sabse chaude hone me barabar hon? **Size ek baar print karo.** Hum kabhi ye print nahi karte ki gap kahan hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** Sample 1, `13 2 29 7 20 5` → `9`.

**Kyun ye example?** Ye itna chhota hai ki dimaag me rahe, input order ghula-mila hai, aur sabse chauda gap na pehla hai na sabse chhota. Isme number line par kuch jagah aisi bhi hai jahan koi beej nahi, jo fast tareeke me kaam aayegi.

**Example 2:** `8 8 8 8 8` → `0`.

**Kyun ye example?** Saare weights barabar hain. Har gap 0 hai, aur poora phailaav `hi - lo` bhi 0 hai. Jo formula phailaav se divide karta hai wo yahan tootega, isliye ye case shuru se dhyan me rakhte hain.

**Example 3:** `50 10 50 1000000000` → `999999950`.

**Kyun ye example?** Isme ek repeat weight hai aur 1 beej baaki sabse bahut door. Sabse chauda gap sabse bhaari beej par khatam hota hai, aur range lo..hi ka lagbhag poora hissa khaali hai.

**Example 4:** `1 100 2 99 3 98` → `95`.

**Kyun ye example?** Input order me har neighbour pair door-door hai: `|100 - 1| = 99`, `|2 - 100| = 98`, aur aage aise hi. Sorted order `1 2 3 98 99 100` me neighbours paas-paas hain, bas 1 chhalaang ke siwa: `98 - 3 = 95`. Input ke neighbours compare karne se 99 aata hai, jo galat hai.

Chalo index 0 se shuru karte hain aur Example 1 seedhe tareeke se hal karte hain. Pehle sort: `2 5 7 13 20 29`. Phir neighbours par chalo:

- `5 - 2 = 3`. Ab tak sabse chauda: 3.
- `7 - 5 = 2`. Abhi bhi 3.
- `13 - 7 = 6`. Ab 6.
- `20 - 13 = 7`. Ab 7.
- `29 - 20 = 9`. Ab 9.

Jawab 9 hai.

Observations:

- **Sort ke baad kaam ek hi pass hai.** Sorted array `s` ke liye har gap `s[i] - s[i - 1]` hai. Ye lesson ka "sort ke baad kya aasan ho jaata hai" wala idea hi hai.
- **`n - 1` gaps hain, aur unka jod `hi - lo` hai.** Example 1 me: `3 + 2 + 6 + 7 + 9 = 27 = 29 - 2`. Gaps sabse halke se sabse bhaari beej tak ki range ko bina overlap ke dhak lete hain.
- **To sabse chauda gap kam se kam average gap jitna hai.** Agar saare `n - 1` gaps `(hi - lo) / (n - 1)` se chhote hote, to unka jod `hi - lo` se chhota hota. Example 1 me average `27 / 5 = 5.4` hai, aur sach me sabse chauda gap, 9, kam se kam 5.4 hai.
- **Barabar weights aur 1 beej dono 0 dete hain.** Inka jawab kisi aur kaam se pehle de sakte hain.

**Pehle ek galat raasta.** Sort chhod dene ka man karta hai: "gap neighbours ke beech hai, to `a[i]` ko `a[i - 1]` se compare karo". Example 4, `1 100 2 99 3 98`, par ye `1` ko `100` se compare karta hai aur 99 deta hai. **Lekin ye galat jawab hai!** Jawab 95 hai. Jo beej ek ke baad ek tole gaye wo number line par neighbours nahi hain. **Seekh: jab problem "neighbours", "agla bada" ya "sabse paas" kahe, to poochho kis order me. Agar value ke hisaab se, to sochna sorted order me hi hai, chahe tum kabhi sort call na karo.**

### Brute force

Bina sort ke, sabse seedha sahi idea hai har beej ka agla bada weight baaki sab ko dekh kar dhoondhna:

```
best = 0
for each i:
    next = infinity
    for each j:
        if a[j] > a[i] and a[j] < next: next = a[j]
    if next exists: best = max(best, next - a[i])
print best
```

Ye sahi kyun hai? Har weight `a[i]` ke liye `next` usse upar ka sabse chhota weight hai, to `next - a[i]` theek wahi gap hai jo sorted order me `a[i]` se shuru hota hai. Positive size wala har gap kisi weight se shuru hota hai, isliye aisa har gap check hota hai. Barabar weights `a[j] > a[i]` se chhoot jaate hain, jo theek hai, kyunki unka gap 0 hai.

Ye kitna dheema hai? Ye `n` beejon me se har ek ke liye `n` steps karta hai, yaani `n²` steps. `n = 2 · 10^5` par ye `4 · 10^10` comparisons hain. Hamare tests me ek fast C++ loop ko bhi isme 20 seconds se zyada lagte hain, jabki limit 1 second hai.

**Behtar tareeka wahi sort hai jo humne haath se kiya.** Sort, phir neighbours par 1 pass: `O(n log n)`. `n = 2 · 10^5` par `n log n` lagbhag `3.5 · 10^6` hai, jo kuch milliseconds me chalta hai. **Ye har test pass karta hai, aur interview me sahi pehla jawab yahi hai.** Ise bolo, likho, aur phir linear tareeka tab do jab interviewer pooche "kya sorting se behtar kar sakte ho?".

### Optimal

Kya hum bina sort kiye sabse chauda gap dhoondh sakte hain? Average gap wala observation kehta hai haan.

Maan lo `lo` sabse halka weight hai, `hi` sabse bhaari, aur `hi > lo` aur `n ≥ 2`. Maan lo `W = (hi - lo) / (n - 1)`, average gap. Hum jaante hain:

```
widest gap >= W
```

Ab `lo` se `hi` tak ki range ko `W` width ki **buckets** me kaato. Bucket `b` `lo + b · W` se lekar `lo + (b + 1) · W` se theek pehle tak ke weights dhakti hai. Poore numbers me, weight `v` is bucket me jaata hai

```
b = (v - lo) * (n - 1) / (hi - lo)      (integer division)
```

Tab `lo` bucket 0 me girta hai aur `hi` bucket `n - 1` me. Isse `n` buckets milti hain, 0 se `n - 1` tak numbered, aur aakhri me sirf `hi` ke barabar weights hote hain.

**Asli baat:** ek hi bucket ke 2 weights me antar `W` se **kam** hota hai. Bucket `W` chaudi hai aur apna right sira shaamil nahi karti. Par sabse chauda gap **kam se kam** `W` hai. To sabse chaude gap ke dono sire kabhi 1 bucket ke andar nahi ho sakte. Wo hamesha ek bucket me shuru hota hai aur kisi baad wali me khatam.

Iska matlab bucket ke andar weights ka order hume chahiye hi nahi. Jo gaps ek bucket se agli non-empty bucket tak jaate hain, unke liye har bucket ke sirf 2 numbers maayne rakhte hain: **uska sabse chhota weight aur sabse bada weight**. Bucket `b` se nikalne wala gap `b` ke sabse bade weight par shuru hota hai aur agli non-empty bucket ke sabse chhote weight par khatam. Beech ki khaali buckets bas laangh di jaati hain: gap unke upar se jaata hai.

To tareeka ye hai:

1. Agar `n = 1` ya `hi = lo`, to 0 print karo.
2. Har weight ki bucket nikalo aur us bucket ka count, min aur max update karo.
3. Buckets par 0 se `n - 1` tak chalo. `prev` rakho, aakhri non-empty bucket ka sabse bada weight. Har non-empty bucket `b` ke liye chhalaang `bmin[b] - prev` ek candidate hai. Phir `prev = bmax[b]` karo.
4. Sabse badi chhalaang print karo.

Chalo Example 1 chalate hain. `n = 6`, `lo = 2`, `hi = 29`, `hi - lo = 27`, `n - 1 = 5`. To `b = (v - 2) · 5 / 27`:

| v | (v - 2) · 5 | / 27 | bucket |
|---|---|---|---|
| 13 | 55 | 2 | 2 |
| 2 | 0 | 0 | 0 |
| 29 | 135 | 5 | 5 |
| 7 | 25 | 0 | 0 |
| 20 | 90 | 3 | 3 |
| 5 | 15 | 0 | 0 |

Step 2 ke baad buckets:

| bucket | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| count | 3 | 0 | 1 | 1 | 0 | 1 |
| min | 2 | - | 13 | 20 | - | 29 |
| max | 7 | - | 13 | 20 | - | 29 |

Ab chalna. `prev = bmax[0] = 7`.

- Bucket 1 khaali hai: chhodo.
- Bucket 2: `13 - 7 = 6`. Ab tak sabse chauda 6. `prev = 13`.
- Bucket 3: `20 - 13 = 7`. Sabse chauda 7. `prev = 20`.
- Bucket 4 khaali hai: chhodo.
- Bucket 5: `29 - 20 = 9`. Sabse chauda 9. `prev = 29`.

Jawab 9 hai, wahi jo sorting se aaya. Dekho humne kya kabhi nahi nikala: bucket 0 ke andar ke gaps `5 - 2 = 3` aur `7 - 5 = 2`. Dono `W = 5.4` se chhote hain, theek jaisa asli baat ne vaada kiya tha, to unhe chhodne me kuch nahi gaya.

Chalo Example 3 bhi check karte hain, `50 10 50 1000000000`. `lo = 10`, `hi = 10^9`, `n - 1 = 3`. Weight 50 bucket `40 · 3 / 999999990 = 0` me jaata hai, aur 10 bhi. `10^9` bucket 3 me jaata hai. Buckets 1 aur 2 khaali hain. Chalna: `prev = bmax[0] = 50`, phir bucket 3 deti hai `1000000000 - 50 = 999999950`. Yahan sabse chauda gap ek hi baar me 2 khaali buckets laangh jaata hai.

**Doosra galat raasta.** Buckets ki pehli koshish me width ko poore number me nikalna natural lagta hai, `W = (hi - lo) / (n - 1)` neeche round karke, aur phir `v` ko bucket `(v - lo) / W` me daalna. Example 1 par isse `W = 27 / 5 = 5` milta hai, aur `29` bucket `27 / 5 = 5` me jaata hai, jo abhi bhi fit hai. Par 4 beej lo `0 1 2 5`: `W = 5 / 3 = 1`, aur `5` bucket `5 / 1 = 5` me jaata hai, jabki sirf 4 buckets hain. Isse bura, 3 beej `0 0 1` ke saath width `1 / 2 = 0` hai, aur program 0 se divide karta hai. **Lekin ye galat jawab hai, ya jawab hi nahi!** Width ko neeche round karne se har bucket thodi zyada patli ho jaati hai, to buckets ab `hi` tak nahi pahunchti. **Seekh: jis cheez se divide karoge use kabhi round mat karo. Pehle multiply karo, `(v - lo) * (n - 1)`, aur aakhri me exact range `hi - lo` se divide karo; tab rounding sirf ek baar, bilkul ant me hoti hai, aur wo weight ko bas neeche wali bucket me khiska sakti hai.**

**Kya kam se kam 1 bucket khaali honi hi chahiye?** `n` weights aur `n` buckets hain, to ho sakta hai ki har bucket me theek 1 weight ho: barabar doori wale weights socho jaise `10 20 30 40`. Tab har gap theek `W` ke barabar hai, aur chalna phir bhi use dhoondh leta hai, kyunki ye har bucket ko pichhli se compare karta hai. Pigeonhole idea ko khaali bucket nahi chahiye. Use bas "bucket sabse chaude gap se patli hai" chahiye, aur ye hamesha sach hai.

> **Note:** Product `(v - lo) * (n - 1)` `10^9 · 2 · 10^5 = 2 · 10^14` tak ja sakta hai. Ye 32-bit `int` me nahi aata. Ise `long long` (C++) ya `long` (Java) me nikalo aur baad me divide karo. Pehle division karna, `(v - lo) / W` jisme `W` neeche round hua ho, `hi` ko bucket `n` me dhakel sakta hai aur array ke bahar bhaga sakta hai.

**C++.**

```cpp
long long lo = *min_element(a.begin(), a.end());
long long hi = *max_element(a.begin(), a.end());
if (n == 1 || lo == hi) { cout << 0 << '\n'; return 0; }
vector<int> cnt(n, 0);
vector<long long> bmin(n, 0), bmax(n, 0);
for (long long v : a) {
    int b = (int)((v - lo) * (n - 1) / (hi - lo));
    if (cnt[b] == 0) { bmin[b] = v; bmax[b] = v; }
    else { bmin[b] = std::min(bmin[b], v); bmax[b] = std::max(bmax[b], v); }
    cnt[b]++;
}
long long best = 0, prev = bmax[0];
for (int b = 1; b < n; b++) {
    if (cnt[b] == 0) continue;
    best = std::max(best, bmin[b] - prev);
    prev = bmax[b];
}
```

`bmax[0]` turant padhna surakshit hai, kyunki bucket 0 me hamesha `lo` hota hai. `cnt` array khaali bucket ko us bucket se alag karta hai jisme weight 0 hai, jo zaroori hai kyunki 0 ek valid weight hai.

**Java.**

```java
int[] cnt = new int[n];
long[] bmin = new long[n], bmax = new long[n];
for (long v : a) {
    int b = (int) ((v - lo) * (n - 1) / (hi - lo));
    if (cnt[b] == 0) { bmin[b] = v; bmax[b] = v; }
    else { bmin[b] = Math.min(bmin[b], v); bmax[b] = Math.max(bmax[b], v); }
    cnt[b]++;
}
long best = 0, prev = bmax[0];
for (int b = 1; b < n; b++) {
    if (cnt[b] == 0) continue;
    best = Math.max(best, bmin[b] - prev);
    prev = bmax[b];
}
```

`v` aur `lo` `long` hain, to `(v - lo) * (n - 1)` 64 bits me nikalta hai, chahe `n` `int` ho. Agar `a` ek `int[]` hota, to `(long) (v - lo) * (n - 1)` likho; warna product divide hone se pehle hi wrap ho jaata hai.

**Ye sahi kyun hai?** Sabse chaude gap wale 2 sorted neighbours `x < y` lo, `y - x ≥ W`. Wo alag buckets me hain, kyunki bucket `W` se patli hai. Unke beech koi weight nahi, to unki buckets ke beech ki har bucket khaali hai, `x` apni bucket ka sabse bada weight hai, aur `y` apni bucket ka sabse chhota. Chalna theek `bmin[bucket of y] - bmax[bucket of x]` compare karta hai, to wo `y - x` dekhta hai. Aur chalna jo bhi chhalaang naapta hai wo 2 sorted neighbours ka asli gap hai, isliye ye kabhi bahut bada jawab nahi deta.

**Complexity ke dabbe.** Brute force `O(n²)` hai. Sorting `O(n log n)` deti hai. Kya `O(n)` mumkin hai? Iske liye har weight par lagbhag `O(1)` kaam chahiye, aur buckets theek wahi deti hain: har weight par 1 division aur 2 comparisons, phir `n` buckets par 1 pass. Counting sort yahan nahi chalega, kyunki values `10^9` tak jaati hain, aur radix sort bhi linear time dega par zyada passes ke saath. Bucket tareeka is sawaal ki khaas shakal, "sirf sabse chauda gap", ka use karke har bucket ke andar ka order phenk deta hai.

## Code likho

Agar upar ki bucket table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `n = 1` ya `hi = lo` division se pehle sambhala gaya?
- Kya bucket index 64 bits me nikla, aur kya `hi` bucket `n - 1` me girta hai, `n` me nahi?
- Kya `n` buckets hain, taaki index `n - 1` valid ho?
- Kya har bucket count rakhti hai, taaki khaali bucket 0 wali bucket se na mile?
- Kya chalna `prev = bmax[0]` se shuru hota hai aur bucket 1 se chalta hai?
- Kya har non-empty bucket ke baad `prev` `bmax[b]` par jaata hai, `bmin[b]` par nahi?

**Input size ke baare me.** Hamare sabse bade tests me 2 · 10^5 weights lagbhag 900 KB input bharte hain. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` se stream syncing band karta hai, aur Java chhoti `In` class se padhta hai (ek `BufferedReader` aur ek `StringTokenizer`). Sirf 1 number print hota hai, isliye yahan output speed maayne nahi rakhti.

**Sort ke against test karo.** Sorting wala hal 4 lines ka hai aur saaf sahi hai, jo use perfect checker banata hai. 0..20 jaisi chhoti range se 2 se 10 weights ki random lists banao (taaki bahut repeats aur bahut khaali buckets hon), dono chalao, aur pehle farak par ruko. Aisa loop galat bucket formula, bhoola hua `prev` update ya bucket count ka off-by-one kuch seconds me pakad leta hai.

[[code-tabs]]

C++ aur Java code ek hi steps follow karte hain: weights padho, `lo` aur `hi` nikalo, zaroorat ho to jaldi 0 do, buckets bharo, un par chalo. Python reference lists ke saath wahi program hai. C version counts ke liye `calloc` use karta hai taaki wo 0 se shuru hon. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag `9 · 10^15` tak har poora number theek rakhte hain, to wahan `(v - lo) * (n - 1)` exact hai aur `Math.floor` integer division karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum har weight ko uski bucket me girte dekhte hain, aur phir non-empty buckets par chalna.

[[visual:seed-buckets-dry-run]]

Weights 2, 7 aur 5 bucket 0 baant-te hain, jabki 13, 20 aur 29 ki apni-apni bucket hai, aur buckets 1 aur 4 khaali rehti hain. Chalna `13 - 7 = 6`, `20 - 13 = 7` aur `29 - 20 = 9` naapta hai, aur 9 print karta hai.

**Time complexity:** `O(n)`. `lo` aur `hi` nikalna 1 pass hai, weights ko buckets me daalna 1 pass hai, aur `n` buckets par chalna 1 pass hai. `n = 2 · 10^5` ke liye ye `10^6` se kam simple steps hain. Sorting wala version `O(n log n)` hai, yahan wo bhi kaafi fast hai; brute force `O(n²)` hai, lagbhag `4 · 10^10` steps.

**Space complexity:** input ke upar 3 bucket arrays ke liye `O(n)`.

Dilchasp observations:

- **Average maximum ki lower bound deta hai.** `n - 1` gaps ka jod `hi - lo` hai, to sabse chauda kam se kam average hai. Ye pigeonhole principle apne sabse kaam ke roop me hai.
- **Lower bound batati hai kya nazarandaaz kar sakte ho.** Jawab kam se kam `W` hai, to `W` se chhota kuch maayne nahi rakhta, isliye `W` width ki bucket ke andar ka sab phenka ja sakta hai.
- **Buckets sirf summary rakhti hain.** Har bucket 3 numbers rakhti hai, apne weights nahi. Sahi summary chunna hi poori trick hai.
- **Khaali buckets problem nahi, jawab hain.** Sabse chauda gap aksar 1 ya zyada khaali buckets ke upar se jaata hai.
- **Sorting abhi bhi imaandaar baseline hai.** `n = 2 · 10^5` ke liye wo fast, chhoti aur bharose layak hai. Bucket tareeka tab kaam aata hai jab sorting allowed na ho, ya interview me ek kadam aage ke liye.

**Galat hal kya print karte hain.** Har galti ko asli input par fail hote dekhna madad karta hai. Sample 1 par, jo hal kabhi sort nahi karta wo `13` ko `2` se, `2` ko `29` se, `29` ko `7` se compare karta hai, aur 9 ki jagah `27`, poora phailaav, print karta hai. Jo hal sirf chhoti hui buckets compare karta hai wo buckets 2 aur 3 dekhta hai, non-empty buckets ka akela pair jo bagal-bagal baitha hai, aur `7` print karta hai: wo bucket 3 se khaali bucket 4 ke upar se bucket 5 tak ki chhalaang kabhi nahi naapta. Jo hal sab-barabar case bhool jaata hai wo Sample 2 par zero se division ke saath crash hota hai. Aur agle bade weight ka scan sahi number print karta hai, par sabse bade tests par 20 seconds ke baad. Inme se har failure sorting hal ke against chhote stress test se sasta milta hai, siwa aakhri ke, jiske liye jaan-boojh kar bada input chahiye.

Humne kaise test kiya:

- Sorting wale brute force ne har chhota test check kiya.
- 1 beej, 2 beej aur sab-barabar lists jaldi return aur `hi - lo = 0` case check karti hain.
- Barabar doori wale weights har bucket me theek 1 weight rakhte hain, to chalna kabhi skip nahi karta.
- Range ke dono siron par 2 tight clusters beech me saikdon khaali buckets chhodte hain, jo sirf chhoti hui buckets compare karne ko pakadta hai.
- Zigzag inputs, chhota, bada, chhota, bada, un hal ko pakadte hain jo kabhi sort nahi karte.
- 75,000 beejon ke saath `10^9` tak ke weights `(v - lo) * (n - 1)` ko `2^31 - 1` ke paar le jaate hain.
- 2 · 10^5 beej agle bade weight ke `O(n²)` scan ko pakadte hain.

Aam galtiyan:

- Sorted order ki jagah input order ke neighbours compare karna.
- Saare weights barabar hon tab `hi - lo` se divide karna.
- `(v - lo) * (n - 1)` ko 32-bit `int` me nikalna.
- Sirf `n - 1` buckets banana, jisse `hi` ant se gir jaata hai.
- Bucket `b` ko sirf bucket `b - 1` se compare karna, jo khaali buckets ke upar ke gaps chhod deta hai.
- `bmin` me `0` ko "khaali" maanna, jabki 0 asli weight hai.

Is chapter ke related problems: `widest-gap-between-posts` (chhote paimaane par wahi sawaal, sorting se hal), `gaps-in-ticket-series` (sabse halke aur sabse bhaari ke beech har gaayab number ki list) aur `exam-marks-counting-sort` (jab range bahut chhoti ho, count array linear time me sort karta hai).

Interview follow-ups:

- **Agar ye bhi chahiye ki gap kahan hai?** `best` ke saath wo 2 weights `prev` aur `bmin[b]` rakho jinse wo aaya. Agar kai gaps barabar hon, to interviewer ke saath tay karo kaunsa batana hai, jaise sabse halka.
- **Sabse chhota gap ho to?** Bucket trick nahi chalti: sabse chhota gap aksar bucket ke andar hota hai. Sort karke scan karo, `O(n log n)`.
- **Agar weights real numbers hon?** Wahi buckets `floor((v - lo) / (hi - lo) * (n - 1))` ke saath chalti hain, par `hi` par rounding dekho: index ko `n - 1` par clamp karo.
- **Agar values bahut chhoti hon, maan lo 1000 tak?** `0..1000` par count array values ko `O(n + 1000)` me order me deta hai, aur gaps counts par chalne se aate hain. Ye counting sort hai, is chapter ka pehla idea.
- **Kya kam buckets se kaam chalega?** `W` width ki `n - 1` buckets aur alag rakhe min aur max ke saath bhi chalta hai, par upar wale formula ki `n` buckets me `hi` ke liye koi special case nahi chahiye.

**Revision card:** agar `n = 1` ya `hi = lo`, to 0 print karo; warna `n` buckets, `b = (v - lo) · (n - 1) / (hi - lo)` 64 bits me; count, min, max rakho; jawab = non-empty buckets par sabse bada `bmin[b] - prev`; `O(n)`; `O(n log n)` sorting bhi pass hoti hai.

**Jab jawab ki ek lower bound ho, to us bound se chhota sab phenka ja sakta hai: us width ki buckets sirf wo numbers rakhti hain jo abhi bhi maayne rakh sakte hain.**
