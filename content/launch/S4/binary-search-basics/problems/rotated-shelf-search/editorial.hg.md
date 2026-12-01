## Samasya

**Alag building numbers ki ek sorted list 1 anjaan jagah se ghuma di gayi hai: ye badhti hai, ek baar girti hai, aur phir badhti hai (ya bilkul ghumi nahi). Har poochhe gaye number `x` ke liye sheet par uski 1-based position print karo, ya `-1` agar wo wahan nahi hai.**

```
Input:
7 3
30 41 57 68 9 15 22
15 68 40

Output:
6
4
-1
```

Sheet 30 se 68 tak badhti hai, 9 par girti hai, aur phir 22 tak badhti hai. 15 position 6 par hai, 68 position 4 par, aur kisi building ka number 40 nahi hai.

## Samasya samjho

Turant code par mat koodo. "Sorted" aur "ghumi" shabd poori problem uthaate hain, to chalo inhe theek-theek samjhte hain.

- **Ghumne se pehle list sorted thi.** Sabse chhote number se loop par chalo to numbers badhte hain: 9, 15, 22, 30, 41, 57, 68.
- **Sheet us order ke beech me kahin se shuru hoti hai** aur ghoom kar aati hai: 30, 41, 57, 68, phir 9, 15, 22. To sheet me **2 badhte runs** hain, aur doosre run ka har number pehle run ke har number se chhota hai.
- **Ho sakta hai ye bilkul ghumi na ho.** Tab sirf 1 run hai, aur sheet seedhi sorted hai. Ye case bhoolna aasan hai.
- **Saare numbers alag hain.** To ek number zyada se zyada 1 position par hai, aur "position" saaf tay hai.
- **Jawab sheet par position hai, 1-based.** Sorted order ki jagah nahi. 15 2nd sabse chhota number hai, par sheet par position 6 par hai.

Ye raha Sample 1 unchaaiyon ki tarah:

| position | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| number | 30 | 41 | 57 | 68 | 9 | 15 | 22 |
| run | first | first | first | first | second | second | second |

Girna positions 4 aur 5 ke beech hai. Sabse chhota number, 9, girne ke theek baad hai. Agar hame pata ho ki wo kahan hai, to hame pata hoga ki sheet kaise bani hai.

> **Note:** Interview me shuru karne se pehle poochho "kya list bilkul na ghumi ho sakti hai?" aur "kya numbers dohra sakte hain?". Repeats ke saath ghumi list `2 2 2 0 2` jaisi dikh sakti hai, aur koi binary search bahut se numbers dekhe bina nahi bata sakta ki 0 kis taraf hai. Ye problem alag numbers ka vaada karti hai, aur wahi vaada O(log n) search ko mumkin banata hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, q, the sheet -> prepare something once -> answer each x fast -> print q lines
```

### Input ke sawaal

- Kitni buildings? **1 se 10^5 tak.**
- Kitne sawaal? **1 se 2 · 10^5 tak.** Ye buildings se zyada sawaal hain, jo ishaara hai ki har sawaal sasta hona chahiye.
- Number kitna bada? **1 se 10^9 tak.** Ye 32-bit `int` me aata hai; phir bhi safe rehne ke liye hum use 64-bit padhte hain.
- Kya numbers alag hain? **Haan.**
- Kya sheet hamesha ghumi hai? **Nahi.** Ye sabse chhote number se shuru ho sakti hai.
- Kya poochha gaya number saare numbers ke bahar ho sakta hai? **Haan,** sabse chhote se neeche, sabse bade se upar, ya kisi gap me.
- Kya ek hi number do baar poochha ja sakta hai? **Haan.** Har sawaal ki apni line hai.

### Output ke sawaal

- Kitni lines? **Har sawaal ki 1, `q` lines.**
- Kaunsi position? **1-based**, sheet ki pehli building position 1 hai.
- Agar wahan nahi hai to? **`-1` print karo.**

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaalon ke jawab haath se nikaalte hain.

**Example 1:** Sample 1: `30 41 57 68 9 15 22`, sawaal `15 68 40` → `6 4 -1`.

**Kyun ye example?** Ye beech me ghumi hai, to dono runs me kai numbers hain. 15 doosre run me hai, 68 sabse bada number hai aur girne ke theek pehle baitha hai, aur 40 gaayab hai par pehle run ki range ke andar padta hai.

**Example 2:** `2 4 6 8 10`, sawaal `2 10 1 11` → `1 5 -1 -1`.

**Kyun ye example?** Ye bilkul ghumi nahi. Jo bhi tareeka maanta hai ki "kahin na kahin girna hai", use aisi sheet sambhaalni padti hai jisme girna hai hi nahi. Ye pehla aur aakhri number bhi poochhta hai, aur poori range ke bahar ke 2 numbers.

**Example 3:** `50 10 20 30 40`, sawaal `50 10 35` → `1 2 -1`.

**Kyun ye example?** Pehle run me sirf 1 number hai. Girna position 1 ke theek baad hai, sabse tircha ghumaav. Haath se bane bahut se "kaunsa aadha sorted hai?" tests chhote runs par toot-te hain.

Chalo position 1 se shuru karte hain aur Example 1 ka jawab haath se nikaalte hain, jaise koi bhi karega: sheet padhte raho jab tak number na dikhe.

- 15 dhoondhna: `30 ≠ 15`, `41 ≠ 15`, `57 ≠ 15`, `68 ≠ 15`, `9 ≠ 15`, `15 = 15`. Position 6.
- 68 dhoondhna: `30`, `41`, `57`, `68`. Position 4.
- 40 dhoondhna: hum saare 7 numbers padhte hain aur wo kabhi nahi dikhta. `-1`.

Yahi brute force hai. Ab observations:

- **Sheet 2 sorted runs hai.** Pehla run `a[0..piv-1]` hai aur doosra `a[piv..n-1]`, jahan `piv` sabse chhote number ka index hai (code me 0-based). Agar sheet ghumi nahi, to `piv = 0` aur pehla run khaali hai.
- **Doosra run poora pehle se neeche hai.** To `a[n - 1]`, aakhri number, pehle run ke har number se chhota hai aur doosre run ke har number se kam se kam barabar.
- **To "kya `a[i] <= a[n - 1]`?" batata hai ki `i` kis run me hai.** Pehle run par false, doosre par true. Ye false, false, ..., true, true hai: ek **monotone** haan/nahi test, theek wahi jo binary search ko chahiye.
- **`piv` pata hone ke baad sorted order sheet ka ek jaana-pehchaana shuffle hai.** 1st sabse chhota `a[piv]` hai, 2nd `a[piv + 1]`, aur aage, `a[n - 1]` ke baad ghoom kar `a[0]` par. Aam taur par, **sorted place `s` sheet index `(s + piv) % n` hai**.

**Pehle ek galat raasta.** Sheet "sorted hai, bas ghumi hai", to seedha binary search kaafi lagta hai. Chalo `30 41 57 68 9 15 22` par 15 ke liye seedha search template chalaate hain jaise wo sorted ho. Beech index 3 hai, `68 > 15`, to search left aadha `30 41 57` rakhta hai. Wahan wo 41 aur phir 30 dekhta hai, dono 15 se bade, range khaali ho jaati hai, aur wo `-1` print karta hai. **Lekin ye galat jawab hai!** 15 position 6 par hai, us aadhe me jo search ne phenk diya. **Seekh: binary search 1 comparison ke basis par aadhi list phenk deta hai. Ye tabhi safe hai jab comparison sach me bataye ki jawab kis aadhe me hai. Ghumi list par "beech wala `x` se bada hai" ye nahi batata.**

**Doosra galat raasta.** Ek mashhoor fix har step par tay karta hai ki kaunsa aadha sorted hai: "agar `a[lo] < a[mid]` to left aadha `lo..mid` sorted hai, warna right aadha". Example 3 par `50 10 20 30 40` me 10 dhoondho. `lo = 0`, `hi = 4`, `mid = 2`, `a[2] = 20`. `a[0] = 50 < 20` false hai, to right aadha `20 30 40` sorted gina jaata hai, aur 10 `20 < x ≤ 40` me nahi hai, to `hi = 1`. Ab `lo = 0`, `hi = 1`, `mid = 0`. `a[0] = 50 < a[0] = 50` phir false hai, to code `a[0..1] = 50 10` ko "`mid` se sorted" maan leta hai, `50 < 10 ≤ 10` check karta hai (false), aur `hi = -1` set karta hai. Wo `-1` print karta hai. **Lekin ye galat jawab hai!** 10 position 2 par hai. `lo == mid` par left aadha 1 number hai, hamesha sorted, aur `<` ki jagah `<=` hona chahiye tha. **Seekh: haath se bane aadhe ke niyamon wale binary search me bahut se chhote cases hain (`lo == mid`, lambai 1 ka run, koi ghumaav nahi). Aisa version chuno jahan 1 monotone test saara kaam kare.**

### Brute force

Seedha tareeka haath wala run hai: har sawaal ke liye sheet par shuru se chalo.

```
for each question x:
    ans = -1
    for i = 0 .. n - 1:
        if a[i] == x: ans = i + 1, stop
    print ans
```

Ye saaf sahi hai: ye `x` milne tak har number dekhta hai, aur agar `x` wahan nahi hai to sab dekhta hai aur `-1` print karta hai. Use ghumaav ki koi parwaah nahi.

Ye kitna slow hai? Gaayab number `n` steps leta hai, aur ant ke paas wala number bhi. `n = 10^5` aur `q = 2 · 10^5` ke saath ye `2 · 10^10` steps tak hai. Hamare sabse bade tests me (78000 buildings aur 2 · 10^5 sawaal, lagbhag sab gaayab) ye lagbhag `1.5 · 10^10` steps hai, aur C++ version 1 second ki limit ke saamne lagbhag 6 seconds chalta hai. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Har sawaal un numbers par chalta hai jinka order hame pehle se pata hai. Sawaalon ke beech sheet kabhi nahi badalti, to uski shakal ke baare me jo bhi seekhein, ek baar seekhein.

### Optimal

Hum 2 binary searches karte hain, dono course ke 1 template se, band roop `lo = 0, hi = n - 1, while (lo <= hi)`.

**Step 1, ek baar: girna dhoondho.** Maan lo `piv` `[0, n - 1]` me pehla index `i` hai jahan `a[i] <= a[n - 1]`. Test pehle run par false aur doosre run par true hai, aur `i = n - 1` par pakka true hai, to `n - 1` ek safe default hai. Ye template ka "pehla true" roop hai: true par `ans = mid` yaad rakho aur `hi = mid - 1` se left dekho; false par `lo = mid + 1`.

```
lo = 0, hi = n - 1, ans = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] <= a[n - 1]: ans = mid, hi = mid - 1
    else: lo = mid + 1
piv = ans
```

`a[0]` ki jagah `a[n - 1]` kyun? Kyunki ye "na ghumi" sheet ko bina kisi special case ke sambhaalta hai. `2 4 6 8 10` par har number zyada se zyada `a[4] = 10` hai, to pehla true index 0 hai, aur `piv = 0` sahi hai: sabse chhota number pehle hai. "Pehla `i` jahan `a[i] < a[0]`" jaise test ka us sheet par koi true index hi nahi, to uska jawab is par tika hai ki tumne sanyog se kaunsa default chuna.

**Step 2, har sawaal: shift ke through sorted order me dhoondho.** Sorted place `s` (sabse chhote ke liye 0) sheet index `(s + piv) % n` hai. Sorted places 0, 1, ..., n - 1 ki values badhti hain, to un par seedha search template bina badle kaam karta hai: `value(mid) = a[(mid + piv) % n]` ko `x` se compare karo, barabar par ruko, chhota ho to right jao, bada ho to left.

```
lo = 0, hi = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    idx = (mid + piv) % n
    if a[idx] == x: answer = idx + 1, stop
    if a[idx] < x: lo = mid + 1
    else: hi = mid - 1
answer = -1 if the loop ran out
```

Invariant lesson wala hai: agar `x` sheet par hai, to uski sorted place `lo` aur `hi` ke beech hai. Jab range khaali ho jaaye (`lo = hi + 1`), `x` wahan nahi hai aur hum `-1` print karte hain. Search kabhi array ke bahar nahi padhta, kyunki `mid` hamesha `lo` aur `hi` ke beech hai.

Chalo Example 1 chalaate hain. **Step 1:** `n = 7`, `a[6] = 22`.

| step | lo | hi | ans | mid | a[mid] | a[mid] <= 22? |
|---|---|---|---|---|---|---|
| 1 | 0 | 6 | 6 | 3 | 68 | nahi, lo = 4 |
| 2 | 4 | 6 | 6 | 5 | 15 | haan, ans = 5, hi = 4 |
| 3 | 4 | 4 | 5 | 4 | 9 | haan, ans = 4, hi = 3 |

Loop `lo = 4 > hi = 3` par khatam hota hai, to `piv = ans = 4`, aur `a[4] = 9` sabse chhota number hai. Sorted order sheet indexes `4 5 6 0 1 2 3` hai: `9 15 22 30 41 57 68`.

**Step 2, `x = 15`:** `lo = 0`, `hi = 6`.

| lo | hi | mid | (mid + 4) % 7 | value | compared with 15 |
|---|---|---|---|---|---|
| 0 | 6 | 3 | 0 | 30 | bada, hi = 2 |
| 0 | 2 | 1 | 5 | 15 | barabar: mila |

Sheet index 5 me 15 hai, to jawab position `5 + 1 = 6` hai. 2 probes kaafi the.

**`x = 68`:** search 30 (place 3, chhota, `lo = 4`), 57 (place 5, chhota, `lo = 6`) aur 68 (place 6, barabar) padhta hai. Sheet index `(6 + 4) % 7 = 3` me 68 hai: position 4.

**`x = 40`:** ye 30 (place 3, chhota, `lo = 4`), 57 (place 5, bada, `hi = 4`) aur 41 (place 4, bada, `hi = 3`) padhta hai. Ab `lo = 4 > hi = 3`, range khaali hai, aur jawab `-1` hai. Jaisa lesson ka bonus kehta hai, `lo = 4` wahi jagah hai jahan 40 jaata: 30 aur 41 ke beech.

Example 3, `50 10 20 30 40`: step 1 me `a[4] = 40` hai. `mid = 2`, `20 <= 40`, `ans = 2`, `hi = 1`; `mid = 0`, `50 <= 40` false hai, `lo = 1`; `mid = 1`, `10 <= 40`, `ans = 1`, `hi = 0`. To `piv = 1`. 50 dhoondhna: places 2 (30, chhota), 3 (40, chhota) aur 4, jo sheet index `(4 + 1) % 5 = 0` hai aur usme 50 hai: position 1. Lambai 1 ke pehle run ko kisi khaas dhyaan ki zaroorat nahi padi.

Example 2, `2 4 6 8 10`: step 1 `piv = 0` deta hai (`mid = 2` true, `mid = 0` true), to `(s + 0) % 5 = s` aur step 2 bas seedha template hai. 1 ke liye ye 6 aur 2 padhta hai, dono bade, aur range khaali: `-1`. 11 ke liye ye 6, 8 aur 10 padhta hai, sab chhote, aur `lo = 5` par khatam hota hai: `a[5]` padhe bina `-1`.

> **Note:** `% n` hi poori trick hai. Ye "sorted place" ko 1 step me "sheet index" bana deta hai, to doosra search wahi template hai jo kisi bhi sorted array par hota hai. Tumhe half-open roop bhi mil sakta hai, `while (lo < hi)` `hi = mid` ke saath; wo bhi kaam karta hai, par ye course har jagah band template rakhta hai taaki har search ek jaisa dikhe. Doosra mashhoor tareeka, ek akela search jo har step par tay karta hai ki kaunsa aadha sorted hai, dhyaan se likhne par kaam karta hai, par use har baar `lo == mid`, lambai 1 ke runs aur na ghumi sheet sahi karne padte hain.

**1-search version, sahi tarah.** Ise ek baar dekhna achha hai, kyunki interviewers aksar iski ummeed karte hain. Ek band range `[lo, hi]` rakho aur `mid` dekho. Agar `a[mid] == x`, ruko. Warna 2 hisson `lo..mid` aur `mid..hi` me se 1 sorted hai, aur left hisse ka test `a[lo] <= a[mid]` hai, `<=` ke saath:

```
lo = 0, hi = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] == x: answer = mid + 1, stop
    if a[lo] <= a[mid]:                      # lo..mid is sorted
        if a[lo] <= x < a[mid]: hi = mid - 1
        else: lo = mid + 1
    else:                                    # mid..hi is sorted
        if a[mid] < x <= a[hi]: lo = mid + 1
        else: hi = mid - 1
```

Ise Example 3 par 10 ke liye chalao: `lo = 0`, `hi = 4`, `mid = 2` 20 padhta hai. `a[0] = 50 <= 20` false hai, to `20 30 40` sorted hissa hai; 10 `20 < x ≤ 40` me nahi hai, to `hi = 1`. Ab `mid = 0` 50 padhta hai. `a[0] = 50 <= a[0] = 50` **true** hai, to `lo..mid` sorted hissa hai (bas `50`); 10 `50 ≤ x < 50` me nahi hai, to `lo = 1`. Ab `mid = 1` 10 padhta hai: mil gaya, position 2. Toote version se farak sirf 1 character ka hai, aur theek isi liye hum 2-search plan pasand karte hain: wahan har search 1 monotone test wala seedha template hai, aur galat karne layak aisa koi character nahi.

**C++.**

```cpp
int lo = 0, hi = n - 1, ans = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= a[n - 1]) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int piv = ans;
// for each question x:
lo = 0, hi = n - 1;
int pos = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int idx = (mid + piv) % n;
    if (a[idx] == x) { pos = idx + 1; break; }
    if (a[idx] < x) lo = mid + 1;
    else hi = mid - 1;
}
```

`mid + piv` zyada se zyada `2n` hai, `int` ki limit se bahut neeche, to `% n` safe hai. C++ me comma ke saath `lo = 0, hi = n - 1;` 1 statement me 2 assignments hai; ye legal hai, par Java me tum inhe 2 statements ki tarah likhte ho.

**Java.**

```java
int lo = 0, hi = n - 1, ans = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= a[n - 1]) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int piv = ans;
// for each question x:
lo = 0;
hi = n - 1;
int pos = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int idx = (mid + piv) % n;
    if (a[idx] == x) { pos = idx + 1; break; }
    if (a[idx] < x) lo = mid + 1;
    else hi = mid - 1;
}
```

Wahi program. Java me `lower_bound` nahi hai, aur `Arrays.binarySearch` ko sorted array chahiye, jo sheet nahi hai; shift hamare apne template search ko natural choice banata hai.

**Ye sahi kyun hai?** Step 1: pehle run ke saare numbers `a[n - 1]` se bade hain (pehle run ka har number doosre run ke har number se bada hai), aur doosre run ke saare numbers zyada se zyada `a[n - 1]` hain (wo doosre run ka sabse bada hai). To test theek pehle run par false hai, aur pehla true index doosre run ki shuruaat hai, sabse chhota number. Agar pehla run nahi hai, to wo index 0 hai. Step 2: sorted place `s` `(s + piv) % n` par jaata hai kyunki sorted order `piv` se shuru hota hai, `n - 1` tak chalta hai, aur 0 par aage badhta hai. Places ke saath values badhti hain, to template ka invariant tikta hai: agar `x` sheet par hai, to uski place `lo` aur `hi` ke beech rehti hai, aur search ya to use paata hai ya range tabhi khaali hoti hai jab `x` wahan nahi.

**Complexity ke dabbe.** Brute force har sawaal O(n) hai. Har sawaal O(1) ke liye number se position ka hash map chahiye, jo yahan bhi achha jawab hai (banane me O(n), har sawaal average O(1)). Har sawaal O(log n) wahi hai jo binary search deta hai, aur ye sirf khud sheet use karta hai, koi extra memory nahi. Ye chapter binary search ke baare me hai, par interview me ye kehna achha hai ki hash map bhi hai aur uska kharch kya hai.

## Code likho

Agar 2 searches saaf hain, to code chhota hai. Pehle sanity checks:

- Kya step 1 `a[n - 1]` se compare karta hai, `[0, n - 1]` me dhoondhta hai, aur `ans = n - 1` se shuru hota hai?
- Kya step 2 seedha template use karta hai, `lo = 0`, `hi = n - 1`, `while (lo <= hi)`, 3-way compare ke saath?
- Kya sheet padhne ke liye shift `(mid + piv) % n` use hota hai, aur kya print hui position wo index plus 1 hai?
- Kya print hui position `index + 1` hai?
- Kya `n = 1` theek hai? Step 1 `a[0] <= a[0]` ek baar test karke `piv = 0` deta hai; step 2 zyada se zyada `a[0]` padhta hai.
- Kya input tez padha jaata hai, aur kya `q` jawab 1 output string me jama hote hain?

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 tak sawaal hain. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class, aur dono output 1 string me banate hain. 2 · 10^5 lines ke saath Java me har line alag `System.out.println` se print karna asli time leta hai.

**Brute force ke saath test karo.** 1 se 10 lambai ki random sorted lists, 0 se `n - 1` tak har ghumaav, aur aise sawaal jo sheet par hain, theek upar, theek neeche aur bahar, ke saath ek stress loop 2 searches ko scan se compare karta hai. Dhyaan rakho ki loop me ghumaav 0 aur ghumaav `n - 1` ho; inhi sheets par haath ke bane aadhe ke niyam aksar toot-te hain.

**Sorted copy kyun na banayein?** Bana sakte ho: pairs `(number, position)` rakho, unhe sort karo, aur har sawaal ke liye copy me binary search karo. Ye bhi yahan pass hota hai, O(n log n + q log n) me, `n` pairs ke doosre array ke saath. Jab input ki banawat na dikhe to ye achha fallback hai. Par ye wo 1 baat phenk deta hai jo problem hame muft me deti hai, ki sheet 1 ghumaav ke alawa pehle se sorted hai, aur jo cheez shift `(s + piv) % n` seedha padhta hai use dobara banane me ek sort aur extra memory kharch karta hai. Interview me copy ek imaandaar pehla jawab hai; shift wo jawab hai jiske baare me sawaal asal me hai.

[[code-tabs]]

C++ aur Java code step by step milte hain: sheet padho, `piv` ek baar dhoondho, phir har sawaal ke liye shifted template search chalao, jo match par rukta hai ya range khaali hone par. C version `scanf` aur 1 output buffer ke saath wahi hai. JavaScript me `Math.floor((hi - lo) / 2)` range ko aadha karta hai; numbers plain `Number` rehte hain, jo 10^9 tak har integer exact rakhte hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Pehle girne ka search `piv` par pahunchta hai, phir har sawaal shift ke through dhoonda jaata hai, aur hum dekhte hain ki har probe kaunsa sheet index padhta hai.

[[visual:dabba-loop-dry-run]]

Girne ka search `piv = 4` deta hai. 15 places 3 aur 1 padhta hai aur position 6 par milta hai; 68 places 3, 5 aur 6 padhta hai aur position 4 par milta hai; 40 places 3, 5 aur 4 padhta hai, range khaali ho jaati hai, aur `-1` deta hai.

**Time complexity:** step 1 ke liye O(log n), aur har sawaal O(log n), to input padhne ke saath O(n + q · log n). Limits par ye lagbhag `10^5 + 2 · 10^5 · 17 ≈ 3.5 · 10^6` simple steps hai, scan ke `2 · 10^10` tak ke saamne.

**Space complexity:** sheet ke liye O(n). Koi extra array nahi: sorted order kabhi banaya nahi jaata, sirf `(s + piv) % n` ke through padha jaata hai.

Dilchasp observations:

- **Ghumi sorted list ko bhi O(log n) me dhoonda ja sakta hai,** kyunki "main kis run me hoon?" ek monotone sawaal hai.
- **Aakhri element se compare karna na ghumi case ko muft me sambhaal leta hai.** Pehle element se compare karne ko special case chahiye.
- **Shift ek problem ko doosri me badal deta hai jo hame pehle se aati hai.** `piv` ke baad doosra search theek is chapter ka template hai.
- **Alag numbers zaroori hain.** Repeats ke saath `a[i] <= a[n - 1]` monotone nahi rehta (`2 2 2 0 2`), aur worst case me koi O(log n) search kaam nahi kar sakta.
- **Sawaal buildings se zyada hain,** to har sawaal ka kharch sab kuch tay karta hai, aur `piv` ka 1 search ek baar chukaaya jaata hai.

Humne kaise test kiya:

- Brute force, scan, har chhota test check karta tha.
- 0 se, 1 se (sabse bada number pehle) aur `n - 1` se (sabse chhota number aakhir me) ghumi sheets step 1 ke dono ends check karti hain.
- 2 buildings ki sheets, ghumi aur na ghumi, `a[lo] < a[mid]` wala aadhe ka niyam pakadti hain.
- Ghumi sheets jinka pehla number poochha jaaye, `x >= a[0]` ki jagah `x > a[0]` se run chunna pakadti hain.
- Har sample aur zyaadatar random tests ghumi sheet par seedha binary search pakadte hain.
- Range ke neeche, upar aur andar gaayab numbers `-1` wala raasta check karte hain, jahan range khaali ho jaati hai.
- 78000 buildings aur 2 · 10^5 zyaadatar gaayab numbers har sawaal par scan pakadte hain.

Aam galtiyan:

- Ghumi sheet par seedha binary search chalaana.
- "Kaunsa aadha sorted hai?" version me `a[lo] <= a[mid]` ki jagah `a[lo] < a[mid]` likhna.
- 2 runs me baant kar `x > a[0]` se ek chunna: tab ghumi sheet ka pehla number galat run me dhoonda jaata hai.
- 1-based sheet position ki jagah sorted place `s` ya 0-based index print karna.
- `while (lo <= hi)` ke saath `hi = n` use karna, jo `a[(n + piv) % n]` ko aise padhta hai jaise wo ant ke aage ki sorted place ho.

Is chapter ke related problems: `kth-of-two-sorted-lists` (ek aur binary search jahan test ki gayi condition "value vs `x`" nahi hai), `mountain-peak-index` (chadhaai phir utraai, aur peak ek monotone dhalaan test se mila) aur `roll-number-lookup` (sorted list par seedha search jisme ye problem badal jaati hai).

Interview follow-ups:

- **Agar numbers dohra sakein to?** Tab worst case O(n) maangta hai: `2 2 2 0 2` par 0 kahin bhi chhup sakta hai. Ek dhyaan wala search barabar ends chhod sakta hai (`if a[lo] == a[mid] == a[hi]: lo += 1, hi -= 1`) aur zyaadatar inputs par tez hai, par worst case me nahi.
- **List kitni baar ghumaai gayi?** Wo `piv` hai, ya doosri taraf `n - piv`. Akela step 1 iska jawab deta hai.
- **Sabse chhota number kya hai?** `a[piv]`, O(log n) me.
- **Kya ise `piv` dhoondhe bina 1 search me kar sakte ho?** Haan: har step par `mid` ke aas-paas ke 2 aadhon me se ek sorted hai, check karo ki `x` usme hai ya nahi, aur wo aadha ya doosra rakho. Kharch wahi hai; bas `<=` aur chhote cases sahi hone chahiye.
- **Agar sawaalon ke saath updates aayein (kisi building ka naam badle) to?** Agar sheet ghumi sorted list hi rahe, to 2 searches abhi bhi kaam karte hain; warna balanced tree ya hash map chahiye.

**Revision card:** ek baar, `piv` = pehla `i` jahan `a[i] <= a[n - 1]`; har sawaal, sorted places `s` par seedha template, `a[(s + piv) % n]` padhkar; match par position `(s + piv) % n + 1`; har ek O(log n); ghumi list par kabhi seedha search nahi.

**Jab sorted list ghuma di gayi ho, to ghumaav ek baar monotone test se dhoondho, aur phir use us sorted list ki tarah dhoondho jo wo asal me hai.**
