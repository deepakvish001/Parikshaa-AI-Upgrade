## Samasya

**Oonchaiyan `h[1..n]` di hain jo strictly ek top tak chadhti hain aur phir strictly utarti hain. `q` sawaalon ke jawab do: kin boards par oonchai theek `x` hai? 1 ya 2 board numbers badhte order me print karo, ya `-1`.**

```
Input:
7 4
120 340 560 910 700 340 150
340
910
500
150

Output:
2 6
4
-1
7
```

Raasta 120, 340, 560 chadh kar board 4 par top 910 tak jaata hai, phir 700, 340, 150 utarta hai. Oonchai 340 do baar aati hai, chadhte hue board 2 par aur utarte hue board 6 par. Top sirf 1 board par hai. 500 kabhi nahi dikhta, aur 150 sirf utarte hue hai.

## Samasya samjho

Turant code par mat koodo. Poora problem raaste ke dhaanche me rehta hai, to pehle use dekhte hain.

Ye raha Sample 1 0-based indexes ke saath (code inhe use karega) aur board numbers ke saath (output inhe use karta hai):

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| board | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| h | 120 | 340 | 560 | 910 | 700 | 340 | 150 |
| side | up | up | up | top | down | down | down |

**Raasta 2 sorted lists hai jo top par jude hain.** Index 0 se top (index 3) tak oonchaiyan badhti hain: wo hissa badhte order me sorted hai. Top ke baad wo ghatti hain: wo hissa ghatte order me sorted hai. Aisi list ko aksar **bitonic** kehte hain: 1 chadhaai, phir 1 utaar.

"Strictly" hume kya deta hai?

- **Chadhte hue har oonchai zyada se zyada ek baar aati hai.** Strictly badhti list me repeats nahi hote.
- **Utarte hue har oonchai zyada se zyada ek baar aati hai.** Wahi kaaran.
- **To koi bhi oonchai zyada se zyada 2 boards par hai**, har taraf 1. Aur top ki oonchai theek 1 board par hai, kyunki wo baaki sabse badi hai.
- **Top unique hai.** Koi 2 padosi boards ki oonchai barabar nahi, to top par koi samtal hissa nahi.

Koi bhi taraf khaali ho sakti hai. Agar raasta sirf utarta hai (Sample 2), top board 1 hai aur "up" taraf bas khud top hai. Agar wo sirf chadhta hai (Sample 3), top board `n` hai aur "down" taraf khaali hai.

Har sawaal ka jawab 4 me se 1 roop ka hai: `-1` (oonchai kisi board par nahi), chadhte hue 1 board, utarte hue 1 board, ya 2 boards, chadhte wala pehle. Chadhte wale board ka number hamesha chhota hota hai, kyunki wo top se pehle aata hai.

> **Note:** Statement me "strictly" kabhi sajaavat nahi hota. Yahan wahi top ko unique, dono taraf sorted, aur jawab zyada se zyada 2 boards banata hai. Agar raaste me samtal hisse ho sakte, to saare 3 toot jaate, aur top ki binary search bhi.

Hal ka dhaancha, hal jaane se pehle:

```
read n, q and h[0..n-1] -> find the top (once) -> for each x, search the up side and the down side -> print the boards or -1
```

### Input ke sawaal

- Kitne boards? **1 se 10^5 tak.**
- Kitne sawaal? **1 se 2 · 10^5 tak.** Boards se dugne sawaal ho sakte hain.
- Oonchai kitni badi? **1 se 10^9 tak.** Ye 32-bit `int` me aati hai; aadat se hum `long long` / `long` rakhte hain.
- Kya top pehla ya aakhri board ho sakta hai? **Haan.** Tab 1 taraf khaali hai.
- Kya ek hi taraf ke 2 boards ek jaisi oonchai dikha sakte hain? **Nahi,** kyunki har taraf strict hai.
- Kya poochhi gayi oonchai hamesha raaste par hai? **Nahi.** Kai jawab `-1` hain.

### Output ke sawaal

- Kitni lines? **Har sawaal ki 1, `q` lines.**
- Ek line par kitne numbers? **1 ya 2 board numbers, ya akeli value `-1`.**
- Kis order me? **Badhte.** Chadhte wala board pehle aata hai.
- Board numbers ya indexes? **Board numbers, 1 se.** Code 0-based indexes se kaam karta hai aur print karte waqt 1 jodta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaal haath se hal karte hain.

**Example 1:** Sample 1, `h = 120 340 560 910 700 340 150`, poochhe gaye `340`, `910`, `500`, `150` → `2 6`, `4`, `-1`, `7`.

**Kyun ye example?** Isme jawab ke saare 4 roop hain: dono taraf wali oonchai, top (1 board, 2 nahi), kisi taraf nahi wali oonchai jo phir bhi sabse neeche aur top ke beech padti hai, aur sirf utarte hue wali oonchai.

**Example 2:** Sample 2, `h = 50 40 30 20`, poochhe gaye `50`, `25` → `1`, `-1`.

**Kyun ye example?** Raasta sirf utarta hai. Top bilkul pehla board hai, aur "up" taraf bas wahi board. Jo program sochta hai ki top beech me hi hoga wo yahan tootta hai.

**Example 3:** Sample 3, `h = 10 20 30 40 50`, poochhe gaye `50`, `10`, `35` → `5`, `1`, `-1`.

**Kyun ye example?** Raasta sirf chadhta hai, to "down" taraf khaali hai aur top aakhri board hai. Ye top search ka default check karta hai, jahan "board `i` ke baad raasta neeche jaata hai" kabhi true nahi hota.

**Example 4:** `h = 1 2 3 4 5 4 3 2 1`, poochhe gaye `4`, `5`, `1` → `4 6`, `5`, `1 9`.

**Kyun ye example?** Top ke alawa har oonchai 2 boards par hai. Ye dikhata hai ki 2 taraf alag alag dhoondhi jaati hain aur jawab hamesha top ke paas nahi hote: `1` pehle aur aakhri board par hai.

Chalo index 0 se shuru karte hain aur Example 1 haath se hal karte hain. Pehle, top kahan hai? Chalo aur pehla neeche wala kadam dekho:

- `h[0] = 120` se `h[1] = 340`: upar.
- `h[1] = 340` se `h[2] = 560`: upar.
- `h[2] = 560` se `h[3] = 910`: upar.
- `h[3] = 910` se `h[4] = 700`: **neeche.** To top index 3 hai, board 4.

Up taraf `h[0..3] = 120 340 560 910` hai, down taraf `h[4..6] = 700 340 150`. Ab sawaal:

- `340`: up taraf, haan, index 1 (board 2). Down taraf, haan, index 5 (board 6). `2 6` print karo.
- `910`: up taraf, index 3 (board 4). Down taraf me sirf 910 se neeche ki oonchaiyan hain, to nahi. `4` print karo.
- `500`: up taraf me iske aas paas 340 aur 560 hain, 500 nahi. Down taraf me iske aas paas 700 aur 340 hain, 500 nahi. `-1` print karo.
- `150`: up taraf 120 se shuru hoti hai aur agla 340 hai, 150 nahi. Down taraf, index 6 (board 7). `7` print karo.

Observations:

- **Top sawaal par nirbhar nahi.** Hum use ek baar dhoondhte hain.
- **Har taraf ek sorted list hai.** Sorted list me dhoondhna theek wahi hai jiske liye binary search template hai, har taraf O(log n).
- **Down taraf ulti taraf sorted hai.** Wahi template chalta hai, par "right chalo" ka matlab ab hai "beech ki oonchai abhi bhi zyada oonchi hai".
- **Top theek 1 taraf ka hai.** Agar dono taraf use shaamil karein, to top ki oonchai do baar milti hai.
- **Top se oonchi oonchai kisi board par nahi.** Ye check 1 comparison ka hai aur dono searches bacha deta hai.

**Pehle ek galat raasta.** Raasta "lagbhag sorted hai", to haath poori list par 1 binary search likh deta hai. Example 1 par, poochha gaya 340: `lo = 0, hi = 6`, `mid = 3`, `h[3] = 910 > 340`, to `hi = 2`. `mid = 1`, `h[1] = 340`, mil gaya: `2` print karo. **Lekin ye galat jawab hai!** Jawab `2 6` hai; board 6 top ki doosri taraf hai, aur search ne pehle hi step me wo taraf phenk di. Poochha gaya 150 aur bura hai: `mid = 3` phir right taraf phenk deta hai, aur left taraf me 150 nahi, to wo `-1` print karta hai. **Seekh: 1 binary search ko 1 sorted range chahiye. Bitonic list 2 sorted ranges hai, to pehle jod dhoondho.**

**Ek doosra galat raasta.** Hum top dhoondhte hain, todte hain, aur up taraf wali search ko bina badle down taraf par copy kar dete hain. Example 1 par, poochha gaya 150, down taraf `h[4..6] = 700 340 150`: `lo = 4, hi = 6`, `mid = 5`, `h[5] = 340`. Copy kiya code kehta hai "340 > 150, to left jao": `hi = 4`. `mid = 4`, `h[4] = 700 > 150`, `hi = 3`, khaali. Ye `-1` print karta hai. **Lekin ye galat jawab hai!** Utarti list par, beech ki oonchai zyada ho to jawab aur **right** me hai, jahan raasta neecha hai. **Seekh: template ki disha range ke order se aati hai. Ghatti range par comparison ulta karo: `h[mid] > x` ka matlab `lo = mid + 1`.**

**Ek teesra galat raasta.** "Top apni dono taraf hai", to hum `h[0..p]` aur `h[p..n-1]` dhoondhte hain. Example 1 par poochha gaya 910, dono searches index 3 paati hain, aur hum `4 4` print karte hain. **Lekin ye galat jawab hai!** Top 1 board hai. **Seekh: jab list ko hisson me todo, har index theek 1 hisse ka hona chahiye. Yahan up taraf `0..p` hai aur down taraf `p + 1` se shuru hoti hai.**

### Brute force

Seedha tareeka kahani ke saath chalta hai: har poochhi gayi oonchai ke liye har board dekho.

```
for each asked height x:
    res = empty list
    for i = 0 .. n-1:
        if h[i] == x: add i + 1 to res
    print res, or -1 if it is empty
```

Ye saaf taur par sahi hai, aur order muft me milta hai, kyunki ye boards ko left se right chalta hai. Ye chhote tests ke liye perfect checker hai.

Ye kitna dheema hai? Har sawaal saare `n` boards dekhta hai. `n = 10^5` aur `q = 2 · 10^5` ke saath ye `2 · 10^10` comparisons hain. Hamare sabse bade tests me (8 · 10^4 boards aur 2 · 10^5 sawaal) ye `1.6 · 10^10` comparisons hain, aur C++ version 1 second ki limit ke saamne lagbhag 8 seconds chalta hai. 6.4 · 10^4 boards aur 6.4 · 10^4 sawaalon wale tests bhi ise lagbhag 2 seconds lete hain.

Barbaadi kahan hai? Har taraf sorted hai, aur scan use nazarandaaz karta hai. 5 · 10^4 boards ki sorted taraf "kya `x` yahan hai?" ka jawab 5 · 10^4 ki jagah lagbhag 16 baar dekh kar de sakti hai.

### Optimal

**Step 1: top dhoondho, ek baar.** Test dekho "index `i` ke theek baad raasta neeche jaata hai", yaani `h[i] > h[i + 1]`, `i = 0..n-2` ke liye. Top se pehle ye false hai (raasta abhi chadh raha hai). Top par aur uske baad ye true hai (raasta utar raha hai). To ye **false, false, ..., true, true** hai, aur top **first true** hai. Agar ye kabhi true nahi, to raasta sirf chadhta hai aur top `n - 1` hai.

```
lo = 0, hi = n - 2, p = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if h[mid] > h[mid + 1]: p = mid, hi = mid - 1
    else: lo = mid + 1
```

Dhyaan do `hi = n - 2`, `n - 1` nahi: test `h[mid + 1]` padhta hai, jo maujood hona chahiye. `n = 1` ke liye loop chalta hi nahi, aur `p = 0` akela board hai.

Chalo ise Example 1 par chalaate hain: `lo = 0, hi = 5`. `mid = 2`: `560 > 910`? Nahi, to `lo = 3`. `mid = 4`: `700 > 340`? Haan, to `p = 4, hi = 3`. `mid = 3`: `910 > 700`? Haan, to `p = 3, hi = 2`. Loop `p = 3` par khatam. 4 kadam chalne ki jagah 3 baar dekhna; 10^5 boards par ye lagbhag 17 baar dekhna hai.

**Step 2: up taraf.** `h[0..p]` ko seedhe template se dhoondho: agar `h[mid] == x`, board `mid + 1` par mila; agar `h[mid] < x`, right jao (`lo = mid + 1`); warna left jao (`hi = mid - 1`).

**Step 3: down taraf.** `h[p+1..n-1]` ko ulte comparison se dhoondho: agar `h[mid] == x`, mila; agar `h[mid] > x`, raasta abhi bhi zyada ooncha hai, right jao (`lo = mid + 1`); warna left jao (`hi = mid - 1`). Jab `p = n - 1`, ye range khaali hai aur loop nahi chalta.

**Step 4: print.** Pehle up taraf ka board, phir down taraf ka; ya `-1` agar kisi search ko `x` nahi mila.

**Ek sasta shortcut.** Searches se pehle, agar `x > h[p]`, oonchai top se upar hai aur kisi board par nahi: turant `-1` print karo. Ye complexity nahi badalta, par aise sawaal 2 searches ki jagah 1 comparison lete hain.

**Ye sahi kyun hai?** Test `h[i] > h[i + 1]` top se pehle har `i` ke liye false hai, kyunki wahan raasta strictly chadhta hai, aur top se aage har `i` ke liye true, kyunki wahan wo strictly utarta hai. To first true theek top hai. Up taraf `h[0..p]` strictly badhti hai, to seedha template wahan `x` tabhi paata hai jab wo wahan ho. Down taraf `h[p+1..n-1]` strictly ghatti hai; ghatti range ke liye "beech zyada ooncha hai" ka matlab hai ki `mid` ke left ka har index aur bhi ooncha hai, to unhe phenkna safe hai, aur ulta template `x` tabhi paata hai jab wo wahan ho. Har index 2 ranges me se theek 1 me hai, to koi board chhootta nahi aur koi do baar print nahi hota. Aur up taraf ke saare boards down taraf ke saare boards se pehle aate hain, to up taraf ka board pehle print karna badhta order deta hai.

Chalo `p = 3` ke saath Example 1 ke sawaal chalte hain:

- `340`: up taraf `0..3`: `mid = 1`, `h[1] = 340`, mila, board 2. Down taraf `4..6`: `mid = 5`, `h[5] = 340`, mila, board 6. `2 6` print karo.
- `910`: up taraf: `mid = 1` (340 < 910, `lo = 2`), `mid = 2` (560 < 910, `lo = 3`), `mid = 3`, mila, board 4. Down taraf: `mid = 5` (340 < 910, left jao, `hi = 4`), `mid = 4` (700 < 910, `hi = 3`), khaali. `4` print karo.
- `500`: up taraf: `mid = 1` (340 < 500, `lo = 2`), `mid = 2` (560 > 500, `hi = 1`), khaali. Down taraf: `mid = 5` (340 < 500, `hi = 4`), `mid = 4` (700 > 500, right jao, `lo = 5`), khaali. `-1` print karo.
- `150`: up taraf: `mid = 1` (340 > 150, `hi = 0`), `mid = 0` (120 < 150, `lo = 1`), khaali. Down taraf: `mid = 5` (340 > 150, right jao, `lo = 6`), `mid = 6`, mila, board 7. `7` print karo.

Aur Example 2, `h = 50 40 30 20`: top search me `lo = 0, hi = 2`; `mid = 1` (`40 > 30`, haan, `p = 1, hi = 0`), `mid = 0` (`50 > 40`, haan, `p = 0, hi = -1`). To `p = 0`, up taraf bas board 1 hai, aur down taraf `h[1..3]`. Poochha gaya 50: up taraf use board 1 par paati hai, down taraf `mid = 2` (30 < 50, left jao, `hi = 1`), `mid = 1` (40 < 50, `hi = 0`), khaali. `1` print karo.

> **Note:** Top search me default `p = n - 1` koi chhoti baat nahi. Ye har us raaste ka jawab hai jo sirf chadhta hai, jaise Example 3, jahan test kabhi true nahi hota. First-true search ko hamesha "kabhi true nahi" ke liye default chahiye, aur sahi default kahani se aata hai, code se nahi.

**C++.**

```cpp
int lo = 0, hi = n - 2, p = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (h[mid] > h[mid + 1]) { p = mid; hi = mid - 1; }
    else lo = mid + 1;
}
// for each asked height x (after the x > h[p] shortcut):
vector<int> res;
lo = 0; hi = p;                       // up side, increasing
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (h[mid] == x) { res.push_back(mid + 1); break; }
    if (h[mid] < x) lo = mid + 1;
    else hi = mid - 1;
}
lo = p + 1; hi = n - 1;               // down side, decreasing
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (h[mid] == x) { res.push_back(mid + 1); break; }
    if (h[mid] > x) lo = mid + 1;
    else hi = mid - 1;
}
```

2 searches me farq sirf 1 character ka hai, move me `<` ya `>`. Isiliye doosra galat raasta itna aasaan hai.

**Java.**

```java
int lo = 0, hi = n - 2, p = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (h[mid] > h[mid + 1]) { p = mid; hi = mid - 1; }
    else lo = mid + 1;
}
// for each asked height x (after the x > h[p] shortcut):
int first = -1, second = -1;
lo = 0; hi = p;                       // up side, increasing
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (h[mid] == x) { first = mid + 1; break; }
    if (h[mid] < x) lo = mid + 1;
    else hi = mid - 1;
}
lo = p + 1; hi = n - 1;               // down side, decreasing
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (h[mid] == x) { second = mid + 1; break; }
    if (h[mid] > x) lo = mid + 1;
    else hi = mid - 1;
}
```

Java list ki jagah 2 seedhe `int` rakhta hai, kyunki zyada se zyada 2 boards hain. Phir wo `-1`, unme se 1, ya dono print karta hai.

**Aur tareeke jo bhi pass hote hain.** C++ me library ghatti range bhi dhoondh sakti hai agar tum order do: `lower_bound(h.begin() + p + 1, h.end(), x, greater<long long>())` pehli wo position deta hai jiski oonchai `x` se badi nahi; check karo ki wo range ke andar hai aur `x` ke barabar. Up taraf par seedha `lower_bound(h.begin(), h.begin() + p + 1, x)` wahi karta hai. Ek aur trick hai down taraf ko values `-h[i]` par dhoondhna, jo badhti hain. Ye sab 2 templates jaise hi jawab dete hain.

> **Note:** Tum `while (lo < hi)` ke saath `hi = mid` wali binary search jaante hoge. Wo half-open roop bhi dhyaan se likhne par top sahi dhoondhta hai, par is chapter me har search 1 closed template use karti hai, `while (lo <= hi)` ke saath `lo = mid + 1` aur `hi = mid - 1`, taaki har problem ka code ek jaisa dikhe.

**Complexity ke dabbe.** Brute force O(n · q) hai. Top dhoondhna O(log n) hai, ek baar. Har sawaal O(log n) ki 2 searches hai. To searches O(q log n) hain, aur input padhne ke saath kul zyada se zyada O((n + q) log n), asal me O(n + q log n). Kya har sawaal O(1) me ho sakta hai? Oonchai se uske boards ke hash map ke saath, haan, O(n) setup ke baad. Wo bhi pass hota hai, par wo dhaanche ko nazarandaaz karta hai, aur dhaancha hi wo hai jo ye chapter sikhata hai.

## Code likho

Agar top par todna aur ulta comparison saaf hai, to code chhota hai. Pehle sanity checks:

- Kya top search `hi = n - 2` use karti hai, taaki `h[mid + 1]` hamesha maujood ho?
- Kya default `p = n - 1` hai, sirf chadhne wale raaste ke liye?
- Kya up taraf `0..p` aur down taraf `p + 1..n-1` cover karti hai, bina overlap ke?
- Kya down taraf par comparison ulta hai (`h[mid] > x` ka matlab `lo = mid + 1`)?
- Kya board numbers `mid + 1` ki tarah print hote hain, up taraf ka board pehle?
- Kya `-1` tab print hota hai jab dono searches ko kuch nahi milta, aur sirf tab?
- Kya input tez padha jaata hai, aur kya saari `q` lines 1 output string me jama hoti hain?

**Input size ke baare me.** Sabse bade tests me 8 · 10^4 oonchaiyan aur 2 · 10^5 sawaal hain, 900 KB input ke kareeb. To C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`), aur dono poora output print se pehle 1 string me banate hain.

**Ise brute force ke saath test karo.** Ek chhota script jo `n` 10 tak ki random bitonic lists banaye, 0 se top plus 1 tak har oonchai poochhe, aur 2 programs compare kare, saare 3 galat raaste ek saath pakad leta hai. Dhyaan rakho ki script aisi lists bhi banaye jinka top pehla ya aakhri board ho, aur aisi lists jahan kai oonchaiyan dono taraf hon; yahi cases 2 ranges ki seemaayein todte hain.

[[code-tabs]]

C++ aur Java code step dar step milte hain: input padho, first true se top dhoondho, phir har sawaal ke liye shortcut try karo, up taraf dhoondho, down taraf dhoondho, aur print karo. C version wahi program hai `scanf` aur ek output buffer ke saath, aur JavaScript version saare numbers ek saath padhta hai; 10^9 tak ki oonchaiyan JavaScript number me exact hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhte hain ki top ek baar milta hai, phir har sawaal dono taraf dhoondha jaata hai.

[[visual:hill-path-dry-run]]

Top search index 3, oonchai 910 par khatam hoti hai. Oonchai 340 dono taraf milti hai, boards 2 aur 6. 910 sirf up taraf milti hai. 500 kisi taraf nahi milti. 150 sirf down taraf milti hai, board 7.

**Time complexity:** oonchaiyan padhne ke liye O(n), top ke liye ek baar O(log n), aur har sawaal ki 2 searches ke liye O(log n), to kul O(n + q log n). `n = 10^5` aur `q = 2 · 10^5` ke liye ye lagbhag `2 · 10^5 · 2 · 17` hai, `7 · 10^6` steps se kam, brute force ke `2 · 10^10` tak ke saamne.

**Space complexity:** oonchaiyon ke liye O(n). Top aur ek sawaal ka jawab kuch hi numbers hain.

Dilchasp observations:

- **Bitonic list 2 sorted lists hai jo top par judi hain.** Top dhoondho, aur sorted list ka har tool har hisse par chalta hai.
- **Top ek first-true search hai.** "`i` ke theek baad neeche jaata hai" false phir true hai, is chapter ki har seema jaisa pattern.
- **Ghatti range ko sirf ulta comparison chahiye, aur kuch nahi.** Loop, beech aur seemaayein wahi rehti hain.
- **Strictness jawab ko baandhti hai.** Har taraf zyada se zyada 1 board, to har sawaal par zyada se zyada 2, aur top ke liye theek 1.
- **Hisse overlap nahi karne chahiye.** `0..p` aur `p + 1..n-1` har board ko theek ek baar cover karte hain.

Humne ise kaise test kiya:

- Brute force, har sawaal par ek scan, ne har chhota test check kiya.
- Sirf chadhne aur sirf utarne wale raaste top search ka default aur khaali taraf check karte hain.
- Board 2 aur board `n - 1` par top dono ranges ke kinaare check karte hain.
- Jin raaston me zyaadatar oonchaiyan dono taraf hain, aur jo sawaal wahi oonchaiyan poochhte hain, sirf 1 taraf dhoondhna pakadte hain.
- Top ki oonchai wale sawaal top ko dono taraf dena pakadte hain.
- Har sample aur zyaadatar random tests down taraf ko chadhti jaisi dhoondhna pakadte hain.
- 8 · 10^4 boards ke saath 2 · 10^5 sawaal, aur 6.4 · 10^4 boards ke saath 6.4 · 10^4 sawaal, O(n · q) scan pakadte hain.

Aam galtiyan:

- Poore raaste par 1 binary search.
- Down taraf ko up taraf wale comparison se dhoondhna.
- Top ko dono ranges me shaamil karna, jisse wo do baar print hota hai.
- Top search me `hi = n - 1` use karna, jisse `h[mid + 1]` ant ke paar padhta hai.
- Sirf chadhne wale raaste ke liye default `p = n - 1` bhool jaana.
- Board numbers ki jagah indexes print karna, ya 2 boards galat order me.

Is chapter ke related problems: `rotated-repeats-exist` (ghumayi gayi sorted list, jise bhi dhoondhne se pehle 2 sorted runs me toda jaata hai), `first-and-last-roll-call` (repeats wali sorted list par first true aur last true) aur `rotated-floor-ceil` (ghumayi gayi list ke dono runs par sabse paas ki values).

Interview follow-ups:

- **Agar raaste me samtal hisse (barabar padosi) ho sakte hon?** Tab top ek plateau ho sakta hai aur test `h[i] > h[i + 1]` har jagah false phir true nahi rehta. Agar samtal sirf top par hai, to chadhaai ke ant ke liye `h[i] > h[i + 1]` aur right se shuruaat ke liye `h[i] < h[i + 1]` use karo; agar samtal kahin bhi ho sakta hai, to top ki binary search ko worst case me O(n) chahiye ho sakta hai.
- **Agar sawaal ho "sabse paas ka board jiski oonchai kam se kam `x` hai"?** Up taraf par ye `h[i] >= x` ka first true hai; down taraf par `h[i] >= x` ka last true. In 2 ko doori se compare karo.
- **Agar tum sirf function `height(i)` call kar sakte ho aur kam calls chahiye?** Top lagbhag `log n` calls leta hai, aur har sawaal lagbhag `2 log n`. Ye classic "mountain array me search" interview task hai.
- **Agar raasta kai baar chadhe aur utre?** Tab wo bitonic nahi, aur koi akela top nahi. Tumhe saare mod chahiye honge, ek baar O(n) me, aur har monotone hisse par ek search.
- **Agar sawaalon ke beech oonchaiyan badlein?** Ek badlaav dhaancha tod sakta hai. Tab oonchai se boards ka map, har badlaav par update hota hua, order rakhne se simple hai.

**Revision card:** top `p` = `i = 0..n-2` par `h[i] > h[i + 1]` ka first true, default `n - 1`; `h[0..p]` ko seedhe template se aur `h[p+1..n-1]` ko ulte comparison se dhoondho; up taraf ka board pehle, warna `-1`; O(n + q log n); top ko kabhi dono taraf mat do.

**Jab list 2 dishaon me sorted ho, mod ek baar dhoondho, aur har hisse ko us comparison se dhoondho jo uske apne order se mel khaata hai.**
