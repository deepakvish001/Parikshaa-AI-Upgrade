## Samasya

**Ek grid me `r` rows aur `c` columns ke digits hain, jahan r · c ≤ 2 · 10^5. Ye row by row diya gaya hai. Har query `i j` (1-based) ke liye row `i`, column `j` ka digit print karo. Grid ko ek flat array me rakho.**

```
Input:
2 3
3 1 4
1 5 9
4
1 1
1 3
2 1
2 3

Output:
3
4
1
9
```

Row 1 hai 3 1 4 aur row 2 hai 1 5 9. Cell (1, 1) 3 hai, cell (1, 3) 4 hai, cell (2, 1) 1 hai aur cell (2, 3) 9 hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padho aur sawaal poochho. Ek cell padhna aasan hai. Asli sawaal ye hai ki grid ko rakhein kahan.

> **Note:** Interview me jab "r · c ≤ 2 · 10^5" dikhe, to poochho: "har side akele kitni badi ho sakti hai?" Product chhota hai, par ek side phir bhi 2 · 10^5 ho sakti hai. Yahi layout tay karta hai.

Statement ko tod kar dekho:

- **Digits ka grid.** Har cell me 0 se 9 tak ki ek value.
- **Row by row.** Input row 1 ko left se right deta hai, phir row 2, aur aise hi.
- **1-based queries.** Row 1 sabse upar wali row hai aur column 1 sabse left wala column.
- **Har query ka ek jawab.** Har jawab apni line me ek digit.

Hal pata nahi, par dhaancha pata hai:

```
store(grid)          once
cell(i, j) -> digit  for each query
```

### Input ke sawaal

- Kitne cells? **Zyada se zyada 2 · 10^5.** Ye chhota hai: 2 · 10^5 `int` values 800 KB leti hain.
- Ek side kitni badi? **2 · 10^5 tak.** Grid 2 · 10^5 cells ki 1 row ho sakta hai, ya 1 cell ki 2 · 10^5 rows, ya 447 by 447, ya beech me kuch bhi.
- Kitni queries? **1 se 5 · 10^4 tak.**
- Kya ek hi cell do baar poocha ja sakta hai? **Haan.** Queries ek doosre se alag hain.

### Output ke sawaal

- Har line me ek digit, kul `q` lines.
- Kya query grid ke bahar ho sakti hai? **Nahi.** Har query me 1 ≤ i ≤ r aur 1 ≤ j ≤ c.

Ab kuch bhi karne se pehle memory ke baare me socho, kyunki jaal wahi hai. Bahut log sabse badi side ke liye fixed array likhenge: `int a[200001][200001]`. Wo kitna bada hai? 200001 · 200001 lagbhag 4 · 10^10 cells hain. Har ek 4 bytes par ye lagbhag 1.6 · 10^11 bytes hai, mote taur par 150 GB. Memory limit 256 MB hai. Wo array lagbhag 600 guna bada hai, jabki grid ko khud 1 MB se kam chahiye. Program shuru bhi nahi hota.

## Hal tak pahuncho

Chalo dekhte hain grid memory me kaise baith sakta hai. Memory bytes ki ek lambi line hai. Grid ki do dishayein hain. To memory me har 2D grid asal me ek 1D line hai, hum sirf order chunte hain.

Sabse aam order **row-major** hai: pehle row 1, phir row 2, aur aise hi. Ye bilkul input ka order hai. Chalo sample ke cells ko is order me 0 se number dete hain:

```
          col 1   col 2   col 3
row 1:    [0]=3   [1]=1   [2]=4
row 2:    [3]=1   [4]=5   [5]=9
```

**Example 1:** cell (2, 3) → position 5 → value 9.

**Kyun ye example?** Ye aakhri cell hai. Agar hamara formula yahan 5 de, to wo poore grid ko bina end se aage gaye cover karta hai.

**Example 2:** cell (2, 1) → position 3 → value 1.

**Kyun ye example?** Ye doosri row ka pehla cell hai. Yahin pehli baar "ek poori row chhodo" matter karta hai.

**Example 3:** ek 1 × 5 grid `2 7 1 8 2`, cell (1, 4) → position 3 → value 8.

**Kyun ye example?** Sirf ek row hai, to position bas j − 1 hai. Galat row length wala formula bhi yahan chal jaata hai, to sirf ye example use nahi pakdega.

**Example 4:** ek 4 × 2 grid jiski rows `6 0`, `2 2`, `5 9`, `1 3` hain, cell (3, 2) → position 5 → value 9.

**Kyun ye example?** Grid chauda kam, lamba zyada hai. r aur c ko mila dene se yahan alag position aati hai, jaisa hum dekhenge.

Ab niyam dhoondhte hain. Row-major order me cell (i, j) tak pahunchne ke liye:

- Pehle row i ke upar ki saari rows paar karte hain. Wo i − 1 hain, aur har ek me c cells. Yani (i − 1) · c cells.
- Phir row i ke andar column j ke left ke j − 1 cells paar karte hain.

To cell se pehle (i − 1) · c + (j − 1) cells hain. 0 se ginein to yahi uski position hai:

```
idx = (i - 1) * c + (j - 1)
```

Examples par jaancho. Example 1: (2 − 1) · 3 + (3 − 1) = 5. Example 2: (2 − 1) · 3 + 0 = 3. Example 3: 0 · 5 + 3 = 3. Example 4: (3 − 1) · 2 + (2 − 1) = 5. Sab sahi.

Observations:

- Formula c use karta hai, **row ki lambai**, r nahi. Ek row chhodne ke liye c cells chhodte hain.
- Positions 0 (cell (1, 1)) se (r − 1) · c + (c − 1) = r · c − 1 (cell (r, c)) tak jaati hain. To theek r · c values ka array kaafi hai, bina barbaadi.
- Padosi aasan hain: right wala cell idx + 1 hai, aur neeche wala idx + c.

Niyam ulta bhi chalta hai. Position idx di ho, to row idx / c + 1 hai aur column idx % c + 1. idx = 5 aur c = 3 ke liye: row 5 / 3 + 1 = 2, column 5 % 3 + 1 = 3. Yani cell (2, 3), jaisa socha tha. idx = 3 ke liye: row 3 / 3 + 1 = 2, column 3 % 3 + 1 = 1, cell (2, 1). idx = 2 ke liye: row 2 / 3 + 1 = 1, column 2 % 3 + 1 = 3, cell (1, 3). Ye isliye chalta hai kyunki (j − 1) hamesha 0 aur c − 1 ke beech hai, to wo theek c se bhaag dene par bacha remainder hai.

### Brute force

Sabse natural layout rows ki list hai: C++ me `vector<vector<int>>`, Java me `int[][]`, Python me lists ki list. Row by row padho, phir `grid[i - 1][j - 1]` jawab do.

Ye sahi hai, aur har query O(1) hai. Yahan memory me fit bhi hota hai. Par chalo gino ki asal me iski keemat kya hai, kyunki ye r · c values ka ek block nahi hai.

- C++ me har row ek alag `vector` hai. `vector` object khud 24 bytes leta hai, aur har row ki values ek alag heap block hain, jiske hisaab-kitaab ke bhi kuch bytes lagte hain. 1 cell wali 2 · 10^5 rows par har row ke 4 bytes data ke saath lagbhag 40 se 50 bytes extra keemat aati hai. Yani 800 KB data wale grid ke liye lagbhag 10 MB.
- Java me `new int[r][c]` r alag array objects banata hai. Har ek ka lagbhag 16 bytes ka header hai, aur bahar wala array har ek ka reference rakhta hai. r = 2 · 10^5 aur c = 1 par usi 800 KB data ke liye lagbhag 5 MB.
- Python me har row lagbhag 56 bytes ka list object hai, plus har element ke pointer ke 8 bytes.

To rows ki list chalti hai, par patle, lambe grids par uski zyadatar memory overhead hai. 1 row aur 2 · 10^5 columns wale chaude grid par overhead sirf ek row ka hisaab-kitaab hai, kuch dasiyon bytes. Keemat rows ki ginti par nirbhar hai, cells ki ginti par nahi. Arrays ke kisi bhi array ke liye ye yaad rakhne layak niyam hai. Ye rows ko heap par idhar-udhar bhi bikher deta hai, to grid par chalna memory me koodta hai. Hum ise brute force rakhte hain: ye seedha sahi hai, aur flat version jaanchne me kaam aata hai.

> **Note:** Arrays ka 2D array memory me ek rectangle nahi hai. Ye rows ke pointers ka array hai. Iski har row par thodi keemat lagti hai, jo sirf tab matter karti hai jab rows bahut zyada hon.

### Optimal

Poore grid ko r · c values ke ek flat array me rakho, usi order me jisme padha. Har query ka jawab formula se do:

```
read r, c
flat = array of r * c values, filled in input order
for each query (i, j):
    print flat[(i - 1) * c + (j - 1)]
```

Padhna O(r · c) leta hai, aur har query O(1). Memory theek r · c values hai: `int` me 800 KB, ya `char` ya `byte` me 200 KB, kyunki har value ek digit hai. Aur array run time par r aur c se size hota hai, to heap par rehta hai: C++ me `vector`, Java me `new int[]`.

Ab lalchane wala galat raasta. Tumhe yaad hai "row guna kuch plus column", aur tum likhte ho `(i - 1) * r + (j - 1)`. Agar sirf square grids test karo to sample pass ho jaata hai. **Lekin ye galat jawab deta hai!** Example 4, 4 × 2 grid, aur cell (3, 2) lo. Sahi position (3 − 1) · 2 + 1 = 5 hai, value 9. c ki jagah r se (3 − 1) · 4 + 1 = 9 milta hai, aur array me sirf 8 cells hain. Python me ye `IndexError` deta hai, aur C++ me array ke bahar ki memory padhta hai. Chaude grid par ye chupchaap aur bura hai: 2 × 3 sample me cell (2, 1) (2 − 1) · 2 + 0 = 2 deta hai, jo cell (1, 3) hai, to program 1 ki jagah 4 print karta hai aur crash bhi nahi hota.

Ye galti itni aam kyun hai? Kyunki `(j - 1) * r + (i - 1)` bhi ek asli formula hai. Ye **column-major** position hai: pehle column 1, phir column 2. Kuch languages, jaise Fortran aur MATLAB, grids aise hi rakhti hain. Bug do orders ko milana hai: data row by row rakha, aur column by column wale formula se padha. Square grid par dono orders me row length ek jaisi hai, to bug chhup jaata hai.

> **Note:** Formula shabdon me bolo: "i − 1 rows chhodo, har ek ki lambai c, phir j − 1 aur cells". Shabd batate hain ki row length se guna karo.

Doosra jaal 1-based input hai. Agar `(i - 1) * c + j` likho, to j ko 0-based column banana bhool jaate ho. Har jawab apne right wala cell hai, aur aakhri column me agli row ka pehla cell. Grid ka aakhri cell position r · c hoga, end se ek aage.

Teesra jaal fixed 2D array hai. Kuch log jaante hain ki poora 2 · 10^5 × 2 · 10^5 array bahut bada hai, aur andaaza lagate hain ki "sides shayad 1000 tak hongi". Wo `int a[1001][1001]` declare karte hain. Ye 4 MB hai aur aaraam se compile hota hai. Har square test pass karta hai. Phir 2 rows aur 10^5 columns wala grid aata hai, aur program apne array ke bahar likhta hai: Java me Runtime Error, aur C++ me kuch bhi. Constraint r · c ≤ 2 · 10^5 har side ke baare me akele kuch vaada nahi karta.

**Row-major tez bhi kyun hai?** Memory chhote blocks me padhi jaati hai jinhe cache lines kehte hain, aksar 64 bytes, yani 16 `int` values. Flat row-major array me ek row ke cells ek doosre ke bagal me hain. Jab program row par chalta hai, to har load hua block poora use hota hai. Rows ki list bhi har row ko saath rakhti hai, par rows khud heap par kahin bhi ho sakti hain. Is problem me queries random hain, to farq mushkil se padta hai. Par jin problems me poore grid par baar-baar loop chalta hai, wahan flat layout aur sahi loop order program ko kai guna tez bana sakte hain.

## Code likho

Pehle sanity checks:

- Kya array ka size **r · c** hai, run time par, heap par (`vector`, `new`), fixed 2D array nahi?
- Kya formula `(i - 1) * c + (j - 1)` hai, **c**, row length ke saath?
- Kya `i` aur `j` dono 0-based bane?
- Kya `(i - 1) * c + (j - 1)` overflow ho sakta hai? Nahi: ye zyada se zyada r · c − 1 < 2 · 10^5 hai, to `int` theek hai.
- Kya input tez padha gaya? 2 · 10^5 tak values aur 10^5 query numbers: C++ me `ios::sync_with_stdio(false)`, Java me byte reader.
- Kya output ek string me bana aur ek baar print hua?

[[code-tabs]]

C++ aur Java code line by line ek jaisa hai. C++ me flat array `vector<int>` hai, Java me `int[]`. Dono heap par, r · c se size hue. Python reference grid ko numbers me badalta bhi nahi: wo digit tokens ko flat list me rakhta hai aur nikaali gayi position wala print karta hai.

> **Note:** `vector<int> flat(r * c)` ek heap block hai, grid ki shape chahe jo ho. `vector<vector<int>> grid(r, vector<int>(c))` r + 1 blocks hai. Dono sahi hain; pehla patla hai aur usme galat karne ko koi shape nahi.

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain aur dekhte hain ki har query position me kaise badalti hai.

[[visual:flat-grid-dry-run]]

**Time complexity (samay):** grid padhne me O(r · c) aur har query O(1), to kul O(r · c + q).

**Space complexity:** flat array ke liye O(r · c), har row ki koi extra keemat nahi.

Dilchasp observations:

- **Product wala constraint hi hint hai.** "r · c ≤ 2 · 10^5" ye kehne ka vinamra tareeka hai ki "array ko sabse badi side se size mat karo".
- **Square tests layout ke bugs chhupa dete hain.** Jab r = c, row length aur column length barabar hain, to ulta formula bhi chal jaata hai. Non-square tests, chaude aur lambe dono, hi matter karte hain.
- **Ek formula, do dishayein.** idx = (i − 1) · c + (j − 1) cell se position tak jaata hai, aur (idx / c + 1, idx % c + 1) wapas.

Humne kaise test kiya:

- Rows ki list wale brute force ne har test jaancha.
- 1 × 2 · 10^5 aur 2 · 10^5 × 1 ke grids, aur 2 × 10^5 aur 10^5 × 2 jaise chaude aur lambe grids, fixed arrays aur ulte r aur c pakadne ke liye.
- Sirf aakhri column aur sirf aakhri row ki queries, jahan off-by-one galtiyan row ke bahar ya array ke bahar girti hain.
- Square grids bhi, ye dikhane ke liye ki wo ulta formula nahi pakadte.

Aam galtiyan:

- Andaaze wali ya sabse badi side se size hua fixed 2D array declare karna.
- c ki jagah r se guna karna.
- `j` (ya `i`) se 1 ghatana bhool jaana.
- Bahut lambe grid par rows ki list banana, aur har row ki keemat chukana.

Is chapter ke related sawaal: `grid-memory-check` (grid ko kitne bytes chahiye) aur `memory-plan-pick` (fit hone wala layout chunna).

Interview follow-ups:

- **3D grids.** X × Y × Z cells ke grid me cell (a, b, d), 0-based, (a · Y + b) · Z + d par hai. Left ki taraf har kadam apne right ki har cheez ke size se guna karta hai.
- **Flat grid me prefix sums.** (r + 1) · (c + 1) values ka ek array lo, aur top-left i × j block ke jod ke liye position i · (c + 1) + j. Flat layout kisi bhi 2D table ke liye chalta hai, sirf input ke liye nahi.
- **Cell ke chaar padosi.** Right idx + 1 hai aur left idx − 1, par sirf tab jab cell apni row ke kinare par na ho: j jaancho, idx nahi. Neeche idx + c hai aur upar idx − c. Kinare ki jaanch mila dena aam bug hai.
- **Agar 1-based positions pasand hon to?** Kuch log array ko (r + 1) · (c + 1) values tak pad karte hain aur seedha i · (c + 1) + j use karte hain, row 0 aur column 0 khaali chhod kar. Isme r + c + 1 cells bekaar jaate hain, jo yahan kuch nahi, aur dono "− 1" hat jaate hain. Bas yaad rakho ki ab row length c + 1 hai, c nahi.
- **Grid ko column by column rakhna.** Tab cell (i, j) (j − 1) · r + (i − 1) par hai. Ye tab kaam ka hai jab program zyadatar columns me neeche chalta hai.
- **Grid ko ghumana ya transpose karna.** r × c grid ka transpose c × r hai, to nayi row length r hai. Naye grid ka formula nayi row length se likho, aur copy ek loop hai.

**Revision card:** row-major: idx = (i − 1) · c + (j − 1), jahan c row length hai; wapas: i = idx / c + 1, j = idx % c + 1; array r · c ka run time par banao, kabhi sabse badi side se nahi.

**Grid ek niyam wali memory ki line hai. Pehle niyam shabdon me likho: c lambai ki poori rows chhodo, phir apne se pehle ke cells.**
