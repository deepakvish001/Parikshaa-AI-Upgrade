## Samasya

**`n` rates `a[1..n]` aur `n` route lengths `b[1..n]` diye hain. Har driver ko theek 1 route do (aur har route theek 1 driver ko) taaki saari jodiyon par `a · b` ka total sabse chhota ho. Wo total print karo.**

```
Input:
5
7 2 9 4 5
3 10 6 1 8

Output:
112
```

Rates ko upar sort karo: `2 4 5 7 9`. Lengths ko neeche sort karo: `10 8 6 3 1`. Unhe apni jagah par jodo: `2 · 10 + 4 · 8 + 5 · 6 + 7 · 3 + 9 · 1 = 20 + 32 + 30 + 21 + 9 = 112`. Routes baantne ka koi aur tareeka isse kam kharcha nahi karta.

## Samasya samjho

Turant code par mat koodo. Pehle theek se kehte hain ki hum chun kya rahe hain.

Hamare paas **same length ki 2 lists** hain. Ek plan unhe milaane ka tareeka hai: har rate ko 1 length milti hai, aur har length ek baar use hoti hai. Doosre shabdon me, plan drivers ke saamne rakhe routes ka **ek permutation** hai. Plan ka kharcha milaayi gayi jodiyon ke **products ka jod** hai. Hume sabse chhote jod wala plan chahiye.

Kitne plans hain? Pehle driver ko `n` me se koi bhi route mil sakta hai, doosre ko bache `n - 1` me se koi bhi, aur aage: **`n!` plans**. `n = 5` ke liye ye 120 hai. `n = 20` ke liye pehle hi lagbhag `2.4 · 10^18` hai. Hum saaf taur par sab nahi dekh sakte, to best plan me koi dhaancha hona chahiye.

Wo details jo code badalti hain:

- **Har driver ko theek 1 route milta hai.** Hum koi route chhod nahi sakte ya 1 driver ko 2 routes nahi de sakte.
- **Jodi ka kharcha product hai,** jod nahi. Isiliye kram maayne rakhta hai: jod hota to har plan ka total same hota, `a[1] + ... + a[n] + b[1] + ... + b[n]`.
- **Numbers bade hain.** 1 product `10^6 · 10^6 = 10^12` ho sakta hai, aur total `10^5 · 10^12 = 10^17` tak. Iske liye 64-bit type chahiye, aur akela product bhi 64 bits me nikalna chahiye.
- **Hum sirf total print karte hain,** plan nahi. To plans ke beech tie maayne nahi rakhte.

Hal ka dhaancha, hal jaanne se pehle:

```
read a and b -> decide which rate meets which length -> add the products -> print the total
```

> **Note:** Jab jawab kisi matching par products ka jod ho, to hamesha pehle 2-item wala case check karo. 2 items ke saath sirf 2 plans hain, aur unhe milaana batata hai ki bada case kaunsa kram chahta hai.

### Input ke baare me sawaal

- Kitne drivers? **1 se 10^5 tak.** Utne hi routes.
- Rates aur lengths kitne bade? **1 se 10^6 tak.** Sab positive, koi zero nahi.
- Kya lists sorted hain? **Nahi.** Kisi bhi kram me aati hain.
- Kya values dohra sakti hain? **Haan.** Barabar values ko kisi bhi tarah same kharche par milaaya ja sakta hai.

### Output ke baare me sawaal

- Total kitna bada ho sakta hai? **`10^17` tak.** Ye signed 64-bit integer me aata hai, jiski limit lagbhag `9.2 · 10^18` hai.
- Kya hamesha jawab hai? **Haan.** Koi bhi matching sahi plan hai.
- Kya kai outputs sahi ho sakte hain? **Nahi.** Kai plans tie ho sakte hain, par hum sirf number print karte hain.

Chhote sawaal, par ye har variable ka type tay karte hain aur yaad dilaate hain ki plan khud kabhi print nahi hota.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** rates `7 2 9 4 5`, lengths `3 10 6 1 8` → `112`.

**Kyun ye example?** Mili-juli values wale 5 drivers, haath se kuch plans aazmaane jitne chhote, aur itne bade ki lalchaane wale niyam alag-alag galat totals dein. Ye hamare dry run ka input bhi hai.

**Example 2:** rates `1 5`, lengths `2 3` → `13`.

**Kyun ye example?** Ye sabse chhota case hai jahan pasand maayne rakhti hai. Sirf 2 plans hain: `1 · 2 + 5 · 3 = 17` aur `1 · 3 + 5 · 2 = 13`. Jo kuch seekhna hai wo is chhoti si tulna me chhupa hai.

**Example 3:** rates `1000000 1 1000000`, lengths `1000000 1000000 1` → `1000002000000`.

**Kyun ye example?** Isme sabse badi values hain, to 1 jodi ka kharcha `10^12` hai. Jo program 32 bits me guna karta hai wo kachra print karta hai. Isme dohraayi values bhi hain, to ye check karta hai ki barabar rates sambhale jaate hain.

Chalo 2-driver wale case ke saath index 0 se shuru karte hain, kyunki yahi problem ka dil hai. Rates `x ≤ y` wale 2 drivers aur lengths `p ≤ q` wale 2 routes lo. 2 plans hain:

- **Same kram:** sasta driver chhota route leta hai. Kharcha `x · p + y · q`.
- **Ulta kram:** sasta driver lamba route leta hai. Kharcha `x · q + y · p`.

Pehle me se doosra ghatao:

```
(x·p + y·q) - (x·q + y·p) = x·(p - q) + y·(q - p) = (y - x)·(q - p)
```

Dono brackets kam se kam 0 hain, kyunki `y ≥ x` aur `q ≥ p`. To same kram ka kharcha ulte kram se **kam se kam utna** hai. Example 2 me: `x = 1, y = 5, p = 2, q = 3`, aur farak `(5 - 1) · (3 - 2) = 4` hai. Sach me 17 - 13 = 4.

Shabdon me: **mehenge driver ko chhota route milna chahiye, aur saste driver ko lamba route.** Ye aam samajh se milta hai: tum bade rate ko chhote number se guna karna chahte ho.

Observations:

- **2 jodiyon ke saath, ulta kram kabhi bura nahi.** Farak 2 non-negative numbers ka product hai.
- **Best plan shayad ek list ko upar aur doosri ko neeche sort karta hai,** taaki har 2 jodiyan ulte kram me hon.
- **Sort ka kharcha O(n log n) hai,** aur products jodne ka O(n). Poori keemat yahi hogi.
- **Sirf values ka aapsi kram maayne rakhta hai,** exact values nahi. Barabar values kisi bhi tarah jodi ja sakti hain.

### Brute force

Sabse seedha sahi idea pseudocode me:

```
best = infinity
for every permutation p of the lengths:
    total = a[1]·p[1] + a[2]·p[2] + ... + a[n]·p[n]
    best = min(best, total)
print best
```

Ye paribhasha se sahi hai: ye har plan dekhta hai. Par iska kharcha `n! · n` kadam hai. `n = 8` ke liye ye lagbhag 3 · 10^5 hai, theek; `n = 12` ke liye lagbhag 6 · 10^9, pehle hi bahut dheema; `n = 10^5` ke liye ye kisi bhi computer ke bas se bahar hai. Hamara `brute.py` theek yahi karta hai, 8 tak ke `n` wale tests ke liye.

To hume ek niyam chahiye. Chalo pehle lalchaane wale niyam aazmaate hain, aur har ek ke liye ek chhota case dhoondhte hain jo use tod de. **Jis greedy ko todne ki koshish nahi ki, wo sirf andaaza hai.**

**Lalchaane wala niyam 1: abhi mumkin sabse sasti jodi lo, baar-baar.** Ye greedy ki paribhasha jaisa lagta hai: hume chhota total chahiye, to sabse chhota product chuno, wo driver aur wo route hatao, aur dohraao. Positive numbers ke saath, sabse chhota product hamesha sabse chhota rate guna sabse chhoti length hai. To ye niyam sabse chhote ko sabse chhote se, agle ko agle se, aur aage jodta hai: **dono lists same kram me**. Example 2 par: pehle `1 · 2 = 2`, phir `5 · 3 = 15`, total 17. **Lekin ye galat jawab hai!** Jawab 13 hai. Example 1 par ye `2 · 1 + 4 · 3 + 5 · 6 + 7 · 8 + 9 · 10 = 190` deta hai, 112 ke muqaable. Asal me, usi 2-jodi wale argument se, same kram sabse **mehenga** plan hai. Seekh: **1 kadam ke liye sabse acchi pasand poore ke liye sabse buri ho sakti hai.** Abhi sabse sasti jodi lene se 2 sabse bade numbers aakhir me mil jaate hain.

**Lalchaane wala niyam 2: har driver, baari-baari, abhi khaali sabse chhota route leta hai.** "Har driver ko jitna kam ho sake utna dena chahiye." Example 2 par: driver 1 (rate 1) pehle aata hai aur 2 wala route leta hai. Driver 2 (rate 5) ko 3 wala route milta hai. Total `2 + 15 = 17`, phir galat. Example 1 par drivers 7, 2, 9, 4, 5 ke kram me aate hain aur routes 1, 3, 6, 8, 10 lete hain: `7 + 6 + 54 + 32 + 50 = 149`. Seekh: **items jis kram me aate hain wo koi wajah nahi hai.** Greedy ko problem ke dhaanche se chuna kram chahiye, input file se nahi.

> **Note:** Niyam 1 isliye fail hota hai kyunki wo sirf chuni ja rahi jodi ko dekhta hai, ye nahi ki wo peeche kya chhodti hai. Jab greedy banao, poochho: "is pasand ke baad bache items kaise dikhte hain?" Acchi pasand baaki problem ko aasan rakhti hai.

**Niyam 3: rates ko upar aur lengths ko neeche sort karo, aur apni jagah par jodo.** Yahi 2-jodi wala hisaab sujhaata hai: har 2 jodiyan ulte kram me aa jaati hain. Chalo ise Example 1 par index 0 se chalaate hain.

Sorted rates: `2 4 5 7 9`. Neeche sort ki lengths: `10 8 6 3 1`.

- `i = 0`: `2 · 10 = 20`, total 20.
- `i = 1`: `4 · 8 = 32`, total 52.
- `i = 2`: `5 · 6 = 30`, total 82.
- `i = 3`: `7 · 3 = 21`, total 103.
- `i = 4`: `9 · 1 = 9`, total 112.

Total 112, jise brute force saare 120 plans par pakka karta hai. Example 2 par ye 1 ko 3 se aur 5 ko 2 se jodta hai: 13. Example 3 par sorted rates `1 1000000 1000000` hain aur neeche lengths `1000000 1000000 1`: `1 · 10^6 + 10^6 · 10^6 + 10^6 · 1 = 1000002000000`. Sab sahi.

### Optimal

**Algorithm:** `a` ko upar aur `b` ko neeche sort karo. Har `i` ke liye `a[i] · b[i]` ek 64-bit total me jodo. Use print karo.

**Ye sahi kyun hai? Exchange argument.** Koi bhi best plan lo. Maan lo usme 2 drivers `x` aur `y` hain, `a[x] < a[y]` ke saath, jinke routes **same** kram me hain: `x` ke paas chhota route hai, length `p`, aur `y` ke paas lamba, length `q`, `p < q` ke saath. Aisi 2 jodiyon ko **crossed** kaho. Unke routes badlo. 2-jodi wale hisaab se, kharcha itna badalta hai

```
(a[x]·q + a[y]·p) - (a[x]·p + a[y]·q) = -(a[y] - a[x])·(q - p) ≤ 0
```

to plan bura nahi hota. Baaki har jodi waisi hi rehti hai.

Ab ye karte raho. Har badla 1 crossed jodi theek karta hai, aur dhyaan se ginne par dikhta hai ki har badle ke saath crossed jodiyon ki sankhya kam se kam 1 ghat ti hai (ye bubble sort jaisa hai: 2 galat kram wale items badalne se kam se kam unka apna inversion hat ta hai aur jitna hat ta hai usse zyada kabhi nahi judta). To kuch gine-chune badlon ke baad koi crossed jodi nahi bachti, aur raaste me kharcha kabhi nahi badha. Bina crossed jodi wala plan wo hai jahan bade rate ke paas hamesha utna ya usse chhota route hai: theek **rates upar, lengths neeche**. Jab values barabar hon, aise kai plans hote hain, par sab ka kharcha same hai, kyunki 2 barabar rates ke beech routes badalne se kuch nahi badalta.

To sorted plan ka kharcha us best plan se zyada nahi jisse humne shuru kiya: **ye ek best plan hai.**

Is baat ka ek naam hai: **rearrangement inequality**. 2 lists ke liye, products ka jod tab sabse bada hai jab dono same tarah sort hon aur tab sabse chhota jab ulti tarah sort hon. Naam yaad rakhna zaroori nahi; 2-jodi wala ghataav hi poora saboot hai.

> **Note:** Yahan exchange argument kinhi bhi 2 jodiyon par kaam karta hai, sirf pehli par nahi. Ye ek aam shakal hai: dikhao ki 1 "ulti" jodi bina nuksaan ke theek ho sakti hai, phir samjhao ki unhe ek-ek karke theek karna greedy ke jawab par khatam hota hai. Agar tum koi cheez gin sako jo har sudhaar ke saath ghat ti hai (yahan, crossed jodiyan), to argument poora hai.

Ab overflow ka jaal, kyunki sahi dikhne wale program me ye sabse sambhavit bug hai. C++ me, agar `a` aur `b` `vector<int>` hain, to `a[i] * b[i]` `int` ki tarah nikalta hai, aur `10^6 · 10^6 = 10^12` fit nahi hota. Ye `long long` total me judne se **pehle** overflow ho jaata hai. Java me `int[]` ke saath yahi hota hai: product chupchaap ghoom jaata hai. Ilaaj hai values ko shuru se 64-bit types (`long long` ya `long`) me rakhna, ya 1 factor ko cast karna: `(long long) a[i] * b[i]`.

Java me hamare code me ek chhoti trick hai. `long[]` par `Arrays.sort` sirf upar sort karta hai; primitive arrays ke liye koi built-in descending sort nahi hai. To hum dono lists upar sort karte hain aur `b` ko peeche se padhte hain: `a[i] * b[n - 1 - i]`. Wahi jodi, koi extra kaam nahi.

**C++: ek list upar aur doosri neeche sort karo.**

```cpp
vector<long long> a(n), b(n);
for (auto& x : a) cin >> x;
for (auto& x : b) cin >> x;
sort(a.begin(), a.end());
sort(b.begin(), b.end(), greater<long long>());
long long total = 0;
for (int i = 0; i < n; i++) total += a[i] * b[i];
cout << total << "\n";
```

`greater<long long>()` se `sort` sabse bade ko pehle rakhta hai. Kyunki dono vectors `long long` rakhte hain, product `a[i] * b[i]` 64 bits me nikalta hai.

**Java: dono upar sort karo aur `b` ko peeche se padho.**

```java
long[] a = new long[n], b = new long[n];
for (int i = 0; i < n; i++) a[i] = in.nextLong();
for (int i = 0; i < n; i++) b[i] = in.nextLong();
Arrays.sort(a);
Arrays.sort(b);
long total = 0;
for (int i = 0; i < n; i++) total += a[i] * b[n - 1 - i];
System.out.println(total);
```

Primitive `long[]` par `Arrays.sort` ek tez dual-pivot quicksort hai. `b[n - 1 - i]` padhna lengths par sabse lambe se neeche chalta hai.

## Code likho

Agar examples aur saboot saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya 1 list upar aur doosri neeche sort hai (ya peeche se padhi gayi)?
- Kya values 64-bit types me rakhi hain, taaki product bhi 64-bit ho?
- Kya total 64-bit hai?
- Kya loop har index ko theek ek baar jodta hai, 0 se `n - 1` tak?
- Kya `n = 1` chalta hai, 1 product aur bina sort ki hairaani ke?

[[code-tabs]]

Saare 5 programs sort karte hain, apni jagah jodte hain aur jodte hain. C++, Java aur C 64-bit integers use karte hain. JavaScript me har product zyada se zyada `10^12` hai, jise Number exact rakhta hai, par total `10^17` tak ja sakta hai, `2^53` se aage, to products `BigInt` ki tarah jode jaate hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur total badhte dekhte hain.

[[visual:pairing-dry-run]]

Sort ke baad, sabse chhota rate 2 sabse lambe route 10 se milta hai, aur sabse bada rate 9 sabse chhote route 1 se. 5 products 20, 32, 30, 21 aur 9 milkar 112 banate hain.

**Time complexity:** 2 sorts ke liye O(n log n) aur jod ke liye O(n). `n = 10^5` ke liye ye kuch million kadam hain, jabki brute force ke liye `n!` plans.

**Space complexity:** 2 lists ke liye O(n).

Dilchasp observations:

- **2-jodi wala case sab tay karta hai.** Ek ghataav, `(y - x) · (q - p)`, dikhata hai kaunsa kram sasta hai.
- **Sabse natural greedy sabse bura jawab deta hai.** "Sabse sasti jodi pehle" lists ko same tarah jodta hai, jo maximum hai.
- **Exchange argument ek baar me 1 crossed jodi theek karta hai** aur kharcha kabhi nahi badhaata, to poori tarah seedha plan best hai.
- **Sirf values ka kram maayne rakhta hai, unka size nahi,** isiliye sort kaafi hai.
- **Overflow product ke andar chhupa hai,** sirf total me nahi.

Humne ise kaise test kiya:

- Brute force ne, har permutation aazma kar, har chhota test jaancha (8 drivers tak).
- Jin tests me dono lists pehle se upar sorted hain, wo us program ko pakadte hain jo 1 list ulatna bhool jaata hai.
- Jin tests me rates input me ghat te kram me hain, wo "har driver sabse chhota khaali route leta hai" pakadte hain.
- Kai barabar values wale tests jaanchte hain ki tie code ko uljhaate nahi.
- 10^6 tak ki values wale tests, jahan 1 product `10^12` hai, Java aur C++ me `int` products pakadte hain.
- `10^5` drivers wale bade tests speed aur `2^31 - 1` se bahut upar ke totals jaanchte hain.

Aam galtiyan:

- Dono lists ko same tarah sort karna.
- 2 `int` values guna karke result `long long` me rakhna, jab wo pehle hi overflow ho chuka ho.
- Sirf 1 list sort karna.
- Primitive `long[]` ke liye Java me descending comparator likhna, jo compile nahi hota; upar sort karo aur peeche se padho.
- Sorted kram ki jagah input ke kram se jodna.

Is chapter ke related problems: `most-shows-one-hall` (jodiyon ki jagah intervals par exchange argument), `tempo-load-most-units` (1-list greedy jahan saboot ek akela badla hai), aur `chai-stall-change` (ek greedy jahan pasand ye hai ki kaunse notes waapas dene hain).

Interview follow-ups:

- **Agar sabse bada total chahiye?** Dono lists ko same tarah sort karo. Wahi 2-jodi wala hisaab, ulta padhkar, ise saabit karta hai.
- **Agar values negative ho sakti hain?** Saboot ne kabhi positive hone ka use nahi kiya: `(y - x) · (q - p) ≥ 0` tab sach hai jab `y ≥ x` aur `q ≥ p`, to wahi niyam chalta hai. Sirf niyam 1 ki "sabse sasti jodi" ka matlab badalta hai.
- **Agar drivers se zyada routes hon, aur har driver ko 1 chahiye?** Tab tum ye bhi chunte ho ki kaunse routes use hon. Best hai `n` sabse chhote routes lena aur unhe rates ke saath ulte kram me jodna; exchange argument use hue route ko bina use hue se badalne tak badhta hai.
- **Agar kharcha `a · b` ki jagah `(a - b)^2` hota?** Kholne par, matching par nirbhar hissa sirf `-2 · a · b` hai, to use chhota karne ka matlab products ka jod bada karna hai: dono ko same tarah sort karo.
- **Agar `n` 10^7 hota aur values chhoti?** Dono lists par counting sort use karo, O(n + max value).

**Revision card:** `a` upar, `b` neeche sort; total = `a[i] · b[i]` ka jod; 64-bit values aur total; saboot: crossed jodi badalne se jod `-(a[y] - a[x]) · (b[y] - b[x]) ≤ 0` badalta hai; O(n log n).

**Jab total kisi matching par products ka jod ho, to 2-jodi wala case kaagaz par hal karo: 1 chhote ghataav ka chinh kram batata hai, aur wahi ghataav exchange argument hai jo use saabit karta hai.**
