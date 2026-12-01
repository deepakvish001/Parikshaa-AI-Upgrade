## Samasya

**Ek `n x m` rate chart `g` diya hai jiski har row left se right badhti hai (ya barabar rehti hai) aur har column upar se neeche badhta hai (ya barabar rehta hai). `q` budgets ke jawab do: har budget `x` ke liye print karo ki kitne cells me `g[i][j] ≤ x` hai.**

```
Input:
3 4 2
1 3 5 8
2 4 6 9
4 7 7 10
6
8

Output:
7
10
```

6 ke budget me row 1 ke cells 1, 3, 5, row 2 ke cells 2, 4, 6 aur row 3 ka cell 4 affordable hain: `3 + 3 + 1 = 7`. 8 ke budget me har row ki ginti 4, 3 aur 3 hai: `10`.

## Samasya samjho

Turant code par mat koodo. 2D problem me jaldi me bana plan aksar ek direction galat le leta hai, isliye pehle pakka karo ki kya sorted hai aur kya poocha gaya hai.

- **Input ek grid hai, list nahi.** Row `i` ek guest slab hai, column `j` ek decoration package, aur cell ka number ek keemat.
- **Dono directions sorted hain.** Row me right jaate hue keemat kabhi kam nahi hoti. Column me neeche jaate hue keemat kabhi kam nahi hoti. Barabar padosi allowed hain: sample ki row 3 me `7 7` theek hai.
- **Sawaal ginti ka hai, position ka nahi.** Hume koi cell dhoondhna nahi hai. Hume ye chahiye ki kitne cells zyada se zyada `x` hain.
- **"Zyada se zyada" me barabar bhi aata hai.** 6 rupees wali family 6 ka tent le sakti hai. Yahi ek shabd tay karta hai ki cell gina jaaye ya nahi, isliye isme galti aasaan hai.
- **Ek hi chart par bahut se budgets hain.** Chart ek baar padha jaata hai; budgets ek ke baad ek aate hain. Har budget par jo bhi kaam karoge wo `q` se guna hoga.

Ye raha Sample 1 chart ki shakal me, budget 6 me aane wale cells par star ke saath:

| | pkg 1 | pkg 2 | pkg 3 | pkg 4 |
|---|---|---|---|---|
| slab 1 | 1* | 3* | 5* | 8 |
| slab 2 | 2* | 4* | 6* | 9 |
| slab 3 | 4* | 7 | 7 | 10 |

Star wale cells dekho. Ye ek **seedhi (staircase)** banate hain: har row me ye left end par ek block hain, aur neeche jaate hue block chhote hote hain (ya utne hi rehte hain). Ye shakal sanyog nahi hai. Agar ek cell budget me aata hai, to uske left ka har cell sasta ya barabar hai, to wo bhi aata hai. Agar ek cell aata hai, to uske upar ka har cell sasta ya barabar hai, to wo bhi aata hai. Isliye affordable cells hamesha top-left corner se chipke rehte hain, aur "aata hai" aur "nahi aata" ke beech ki seema neeche aur left jaati ek seedhi hai.

> **Note:** Interview me zor se bolo ki har direction kis taraf sorted hai aur barabar values allowed hain ya nahi. "Sorted matrix" ka matlab ye bhi ho sakta hai ki poora grid row by row padhne par sorted hai (zyada sakht niyam), ya sirf har row aur har column. Ye chart halka wala hai: row 3 ka `4` row 1 ke `8` se chhota hai, to rows ek ke baad ek padhne par ek sorted list nahi banti.

Hal ka dhaancha, hal jaane se pehle:

```
read n, m, q and the chart -> for each budget x: count cells <= x quickly -> print q lines
```

### Input ke sawaal

- Chart kitna bada hai? **1 x 1 se 500 x 500 tak**, yaani 250000 cells tak.
- Kya 1 row ya 1 column ho sakta hai? **Haan.** Tab chart ek saadi sorted list hai.
- Keemat kitni badi? **0 se 10^9 tak.** Ye 32-bit `int` me aa jaati hai.
- Kya keematein repeat ho sakti hain? **Haan,** row me, column me, ya har jagah (saare 5 wala chart bhi valid hai).
- Kitne budgets? **1 se 2 · 10^4 tak.**
- Kya budget har keemat se neeche, ya har keemat se upar ho sakta hai? **Haan.** Tab jawab 0 aur `n · m` hain.

### Output ke sawaal

- Kitni lines? **Har budget ki 1, `q` lines.**
- Sabse bada jawab kya hai? **`n · m = 250000`.** Ye aaraam se `int` me aata hai, to yahan 64-bit type nahi chahiye, kai counting problems ki tarah nahi. Ye bhi zor se bolo: isse dikhta hai ki tumne check kiya.
- Kya jawab 0 ho sakta hai? **Haan,** jab sabse sasta cell, `g[1][1]`, `x` se upar hai.

Ab task samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch budgets haath se nikaalte hain.

**Example 1:** Sample 1, budgets 6 aur 8 → `7` aur `10`.

**Kyun ye example?** Isme ek budget chart ki ek keemat ke barabar hai (6), to ye "zyada se zyada" wala niyam jaanchta hai. Iski rows ki ginti alag alag hai (budget 6 ke liye 3, 3, 1), to seedhi me sach me steps hain. Aur ye itna chhota hai ki dimaag me rakha ja sake.

**Example 2:** saare 5 wala 2 x 3 chart, budgets 4, 5 aur 100 → `0`, `6`, `6`.

**Kyun ye example?** Har keemat barabar hai. Budget 4 sabse neeche hai, budget 5 sabke barabar, aur budget 100 sabse upar. Ye 3 extreme jawab hain, aur beech wala jaal hai: `<` use karne wala hal 6 ki jagah 0 print karta hai.

**Example 3:** 4 x 1 chart `2, 3, 3, 9`, budgets 3 aur 1 → `3` aur `0`.

**Kyun ye example?** Isme ek hi column hai, to "right" jaana mumkin hi nahi. Jo tareeka columns par tika hai use sirf 1 column hone par bhi chalna chahiye.

**Example 4:** chart `1 1 1 / 1 1 9 / 9 9 9`, budget 1 → `5`.

**Kyun ye example?** Rows ki ginti 3, 2 aur 0 hai: seedhi alag alag maatra me neeche utarti hai, aur aakhri row me kuch nahi. Ye wo example hai jo galat corner se shuru hui walk ko pakadta hai, jaise aage dekhenge.

Chalo Example 1 ko budget 6 ke saath haath se gino, row by row, pehle cell se:

- Row 1: `1 ≤ 6`, `3 ≤ 6`, `5 ≤ 6`, `8 > 6`. Row sorted hai, to 8 ke baad kuch nahi aa sakta. Ginti 3.
- Row 2: `2 ≤ 6`, `4 ≤ 6`, `6 ≤ 6` (barabar ginta hai), `9 > 6`. Ginti 3.
- Row 3: `4 ≤ 6`, `7 > 6`. Ginti 1.
- Kul: `3 + 3 + 1 = 7`.

Aur budget 8 ke saath: row 1 me `1, 3, 5, 8` (4 cells, 8 barabar hai), row 2 me `2, 4, 6` (3 cells, phir `9 > 8`), row 3 me `4, 7, 7` (3 cells, phir `10 > 8`). Kul `4 + 3 + 3 = 10`.

Observations:

- **Ek row me affordable cells ek prefix hain.** Row sorted hai, to ek baar cell mehenga hua to baaki row bhi mehengi.
- **Neeche jaate hue prefix sirf chhota ho sakta hai.** Row 2 cell by cell row 1 jitni hi mehengi ya zyada hai, to wo aisa cell nahi le sakti jo row 1 nahi le sakti.
- **Upar jaate hue prefix sirf lamba ho sakta hai.** Ye wahi baat ulti taraf se padhi hai, aur yahi hum use karenge.
- **Jawab prefix lengths ka jod hai.** To hume har row ke liye chahiye ki uska prefix kahan khatam hota hai.
- **Har budget ek naya sawaal hai,** par chart nahi badalta, to chart ke baare me jo seekhte hain wo dobara kaam aata hai.

**Pehle ek galat raasta.** Is chapter ke lesson ne staircase walk dikhayi thi, aur jo haath abhi soch nahi chuka wo wahin se shuru karta hai jahan grid me hamesha karte hain: top-left corner. "`(1, 1)` se shuru karo, ek pointer `j` rakho, jab tak cell zyada se zyada `x` hai use right chalao, `j` jodo, ek row neeche jao, aur usi `j` se aage chalo." Example 4 par budget 1 ke saath: row 1 me `j` `1, 1, 1` par chal kar 3 hota hai, 3 jodo. Row 2 me `j` pehle se 3 hai, walk aage nahi badh sakti, 3 jodo. Row 3 me phir 3 jodo. Kul 9. **Lekin ye galat jawab hai!** Jawab 5 hai: row 2 sirf 2 cells le sakti hai (uska aakhri cell 9 hai) aur row 3 ek bhi nahi. Neeche jaate hue prefix chhota hota hai, to pointer ko left jaana padta, aur ye walk kabhi nahi jaati. Agar left jaane bhi dein, to top-left corner koi saaf niyam nahi deta: `(1, 1)` se "right" aur "down" dono mehenge cells ki taraf le jaate hain, to `x` se compare karna nahi batata ki kidhar jaana hai. **Seekh: staircase walk aise corner se shuru honi chahiye jahan 2 moves ulti dishaon me jaayein, ek saste cells ki taraf aur ek mehenge cells ki taraf. Is chart me wo corners bottom-left aur top-right hain.**

**Doosri chook.** Koi sahi corner se walk likhta hai par `<` se compare karta hai. Example 2 par, budget 5, koi cell 5 se strictly neeche nahi, to wo 0 print karta hai. **Lekin ye galat jawab hai!** Jawab 6 hai. **Seekh: "zyada se zyada" ko `≤` padho aur aisa budget test karo jo kisi keemat ke barabar ho.**

### Brute force

Sabse aasan idea sawaal ko shabd ba shabd follow karta hai: har budget ke liye har cell dekho.

```
for each budget x:
    count = 0
    for i = 1 .. n:
        for j = 1 .. m:
            if g[i][j] <= x: count++
    print count
```

Ye saaf sahi hai, aur sorting ko poori tarah nazarandaaz karta hai, jo ishaara hai ki ye kuch barbaad kar raha hai.

Ye kitna dheema hai? Har budget `n · m` cells dekhta hai. Limits par ye `250000` cells guna `2 · 10^4` budgets, `5 · 10^9` checks hain. Iska ek seedha Java version hamare sabse bade tests par 2 second ki limit ke saamne 6 second se zyada leta hai. Phir bhi ye kaam ka hai: chhote tests par hum isi se milaate hain.

Barbaadi kahan hai? Ek row me jab `8 > 6` dikh gaya, uske baad ka har cell bhi 6 se upar hai, phir bhi brute force sab check karta hai. Aur ye columns ko kabhi use hi nahi karta.

### Better

Har row sorted hai, to ek row ki prefix length theek wahi hai jo **binary search** deta hai: `≤ x` wale cells ki ginti pehle `> x` cell ki position hai. C++ me ye `upper_bound(row.begin(), row.end(), x) - row.begin()` hai. Java me chhota loop haath se likhte hain.

Har budget par ye `n` binary searches leta hai, har ek lagbhag `log2(m) ≈ 9` steps: 500 x 500 chart ke liye lagbhag `4500` steps, yaani saare budgets ke liye `9 · 10^7` steps. Ye C++ aur Java me pass hota hai. Ye rows ka sorted hona use karta hai, par columns ko abhi bhi nazarandaaz karta hai. Columns batate hain ki upar wali row ka prefix kam se kam wahan tak jaata hai jahan is row ka prefix khatam hota hai, aur binary search ye baat phenk kar poori row dobara dhoondhta hai.

### Optimal

Dono directions use karo. **Bottom-left** cell se shuru karo aur ek column pointer `j` ke saath rows me upar chalo:

1. `j = 0` aur `count = 0` set karo.
2. Aakhri row se pehli row tak:
   - jab tak `j < m` aur `g[i][j] ≤ x`, `j` ko 1 right chalao;
   - ab row ka prefix theek `g[i][0..j-1]` hai, to `j` ko `count` me jodo.
3. `count` print karo.

`j` wahin se kyun shuru ho sakta hai jahan neeche wali row ruki, aur kabhi left kyun nahi jaata? Jab hum row `i` par aate hain, `j` row `i + 1` ki ginti hai, to har `k < j` ke liye `g[i + 1][k] ≤ x`. Column ka niyam kehta hai `g[i][k] ≤ g[i + 1][k]`, to `g[i][k] ≤ x` bhi. Row `i` me `j` ke left ka har cell aata hai, aur hume sirf `j` se aage check karna hai. Poora proof bas itna hai.

Chalo Example 1 ko budget 6 ke saath chalate hain, padhne ke liye 1-based row numbers ke saath:

- Row 3 (neeche): `j = 0`. Cell `4 ≤ 6`, `j = 1`. Cell `7 > 6`, ruko. 1 jodo, `count = 1`.
- Row 2: `j = 1`. Cell `4 ≤ 6`, `j = 2`. Cell `6 ≤ 6`, `j = 3`. Cell `9 > 6`, ruko. 3 jodo, `count = 4`.
- Row 1: `j = 3`. Cell `8 > 6`, turant ruko. 3 jodo, `count = 7`.

Budget 8:

- Row 3: `4, 7, 7` sab aate hain, `j = 3`; `10 > 8`, ruko. `count = 3`.
- Row 2: `j = 3`, cell `9 > 8`, ruko. `count = 6`.
- Row 1: `j = 3`, cell `8 ≤ 8`, `j = 4`, row khatam. `count = 10`.

Dono haath ki ginti se milte hain. Aur Example 4, jisne top-left walk tod di thi, budget 1 ke saath: row 3 (`9 9 9`) `j = 0` deti hai, row 2 (`1 1 9`) `j` ko 2 tak le jaati hai, row 1 (`1 1 1`) `j` ko 3 tak. Kul `0 + 2 + 3 = 5`. Sahi.

**Wahi walk, seedhi ki tarah kahi gayi.** Ise batane ka classic tareeka: `(n - 1, 0)` par khade ho. Agar cell `≤ x` hai, to uske upar ka poora column aata hai (column upar jaate hue sirf sasta hota hai), to `i + 1` jodo aur right step lo. Agar cell `> x` hai, to uske right ki poori row mehengi hai, to upar step lo. Chart se bahar nikalte hi ruko. Hamara loop column by column ki jagah row by row jodta hai, par wahi cells usi order me visit karta hai: har "right step" ek `j++` hai, har "upar step" ek row ka ant hai. Dono same ginti dete hain; row wala roop likhne me thoda chhota hai aur uska loop check karna aasaan hai.

**Steps gino.** Ek budget ke liye bahar ka loop `n` baar chalta hai. Pointer `j` 0 se shuru hota hai, sirf badhta hai, aur `m` par rukta hai, to andar ka `while` saari rows milakar zyada se zyada `m` baar chalta hai. Yaani har budget zyada se zyada `n + m` steps, 500 x 500 chart ke liye `1000`. `2 · 10^4` budgets ke liye ye `2 · 10^7` steps hain, brute force ke `5 · 10^9` aur binary search ke `9 · 10^7` ke saamne.

> **Note:** Top-right corner bhi utna hi achha chalta hai: rows ko pehli se neeche chalo, `j` `m` se shuru ho aur sirf left chale jab tak `g[i][j - 1] > x`. Niyam wahi hai: aisa corner chuno jahan 1 move cheezein sasti karti hai aur doosri mehengi, taaki har comparison ek poori row ya poora column phenk de.

**C++.**

```cpp
int j = 0;
int c = 0;
for (int i = n - 1; i >= 0; i--) {
    while (j < m && g[i][j] <= x) j++;
    c += j;
}
```

`while` me 2 tests ka order maayne rakhta hai: pehle `j < m`, taaki `g[i][m]` kabhi na padha jaaye. C++ me wo read row ke end ke paar hota, jo undefined behaviour hai, saaf error nahi.

**Java.**

```java
int j = 0;
int c = 0;
for (int i = n - 1; i >= 0; i--) {
    while (j < m && g[i][j] <= x) j++;
    c += j;
}
```

Wahi code. Java me galat order `ArrayIndexOutOfBoundsException` throw karta jaise hi koi row poori aa jaaye, jaise har keemat se upar wale budget par. `&&` pehle false test par ruk jaata hai, to pehle `j < m` hone se array kabhi range ke bahar nahi chhua jaata.

**Complexity ke dabbe.** Brute force har budget par `O(n · m)` hai. Kya sorting madad karegi? Saari `n · m` keematein 1 sorted list me daal kar har budget ko binary search kar sakte hain: ek baar `O(n · m · log(n · m))`, phir har budget `O(log(n · m))`. Ye har budget par aur bhi tez hai, par jo structure diya gaya hai use phenk deta hai aur extra memory leta hai; ye achha follow-up hai, lesson nahi. Har row par binary search `O(n log m)` hai. Staircase har budget `O(n + m)` hai, aur bina kisi aur jaankari ke har budget par isse bahut behtar nahi ho sakta: affordable aur mehenge cells ki seema lagbhag `n + m` cells se guzar sakti hai, aur jo tareeka unhe nahi dekhta wo nahi jaan sakta ki seema kahan hai.

## Code likho

Agar seedhi wali tasveer saaf hai, to code kuch hi lines ka hai. Pehle sanity checks:

- Kya walk neeche wali row se, `j = 0` ke saath shuru hoti hai?
- Kya row loop upar ja raha hai (`i` `n - 1` se 0 tak)?
- Kya test `g[i][j] <= x` hai, barabar ke nishaan ke saath?
- Kya `g[i][j]` padhne se pehle `j < m` test hota hai?
- Kya har budget ke liye `j` 0 aur `c` 0 par reset hote hain, rows ke beech nahi?
- Kya `c` har row me ek baar, `while` ke baad juda hai, uske andar nahi?
- Kya chart budgets se pehle ek baar padha gaya hai?

**Input size ke baare me.** Sabse bade charts me 250000 numbers hain, aur `2 · 10^4` tak budgets, to input 900 KB ke kareeb hai. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai; Java `BufferedReader` wali chhoti `In` class. Dono saare jawab 1 string me jama karke ek baar print karte hain.

**Reset ke baare me.** Multi-query code me sabse aam bug ek variable hai jo query loop ke bahar ek baar set hota hai aur phir aage chala jaata hai. Yahan `j` aur `c` dono ek budget ke hain. Agar `j` `while (q--)` loop ke bahar declare hota, to doosra budget wahin se shuru hota jahan pehla ruka, jo galat hai jab bhi doosra budget chhota ho.

**Brute force ke saamne test karo.** Ek chhota stress test (6 x 6 tak ke random sorted charts, 10 tak ki keematein, random budgets, 2 loops se milao) `<` wala bug aur galat corner wala bug kuch hi koshishon me pakad leta hai. Random sorted chart banane ke liye har cell ko `max(cell above, cell to the left) + a small random step` set karo; isse har row aur column non-decreasing rehta hai.

[[code-tabs]]

C++ aur Java programs line by line milte hain: chart ko 2D array me padho, phir har budget ke liye staircase chalao aur ginti jodo. C version chart ko 1 flat block me rakhta hai aur `g[i * m + j]` use karta hai, jo wahi cell hai. JavaScript version har row ko alag array me rakhta hai. Python wahi walk karta hai; ye yahan sabse dheemi language hai, aur staircase hi ise kaafi tez rakhti hai: lagbhag `2 · 10^7` seedhe steps, jahan brute force ko `5 · 10^9` chahiye hote.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Dekho ki rows upar jaate hue `j` kaise ruka rehta hai ya right chalta hai, aur ginti har row me `j` se badhti hai.

[[visual:tent-chart-dry-run]]

Budget 6 ke liye rows neeche se upar `j = 1, 3, 3` deti hain, aur ginti 1, 4, 7 banti hai. Budget 8 ke liye wo `j = 3, 3, 4` deti hain, aur ginti 3, 6, 10 banti hai.

**Time complexity:** chart padhne me `O(n · m)`, phir har budget `O(n + m)`, to kul `O(n · m + q · (n + m))`. Limits par ye lagbhag `2.5 · 10^5 + 2 · 10^7` steps hain, brute force ke `5 · 10^9` ke saamne.

**Space complexity:** chart ke liye `O(n · m)`, aur har budget `O(1)` (sirf `j` aur `c`).

Dilchasp observations:

- **Jawab ka hissa hamesha ek seedhi hai.** Kisi bhi row aur column sorted grid me `≤ x` wale cells top-left corner se chipke rehte hain aur unki seema left ki taraf seedhi ki tarah utarti hai. Unhe ginna us seema ko trace karna hai.
- **Sahi corner 1 comparison ko faisle me badal deta hai.** Bottom-left par "aata hai" ka matlab "upar ka poora column aata hai, right jao", aur "mehenga" ka matlab "right ki poori row mehengi hai, upar jao".
- **Pointer monotone hai.** `j` kabhi peeche nahi jaata, isiliye poori walk `n + m` steps hai, `n · m` nahi. Ye wahi two-pointer idea hai, grid par bichha hua.
- **Wahi walk "kya `x` chart me hai?" ka jawab deti hai.** Jab cell `x` ke barabar ho, ruko. Ye is chapter ka search problem hai; ginti wahi walk hai, ek jodne wale ke saath.
- **Barabar values ko kisi special case ki zaroorat nahi,** jab tak comparison `≤` hai.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- Chart ki apni keematon se liye gaye budgets, aur lambi barabar keematon wale charts, `≤` ki jagah `<` pakadte hain.
- Jin charts ki neeche wali rows bahut mehengi hain, aur haath se bana `1 1 1 / 1 1 9 / 9 9 9`, top-left se walk pakadte hain.
- 1-row aur 1-column charts check karte hain ki walk ko dono directions ki zaroorat nahi.
- Sabse sasti keemat se neeche aur `10^9` par budgets jawab 0 aur `n · m` dete hain.
- `1.7 · 10^4` budgets wale 500 x 500 charts har budget `O(n · m)` wale idea ka time out karate hain.

Aam galtiyan:

- Walk top-left se shuru karna, jahan dono moves keemat badhate hain.
- `≤` ki jagah `<` use karna.
- `j < m` check karne se pehle `g[i][j]` padhna.
- Har budget ke liye `j` reset karna bhool jaana.
- `while` loop ke andar `j` jodna, to ek row kai baar gini jaati hai.
- "Safe rehne ke liye" 64-bit type yahan nuksaan nahi karta, par batao ki `int` kyun kaafi hai: ginti zyada se zyada 250000 hai.

Is chapter ke related problems: `sorted-grid-search-steps` (wahi staircase ek value dhoondhne aur steps ginne ke liye), `count-negatives-sorted-grid` (wahi ginti tay budget "0 se neeche" ke saath) aur `saddle-points-grid` (ek aur problem jahan row ki baat aur column ki baat ek saath sach honi chahiye).

Interview follow-ups:

- **Agar budgets badhte order me diye hon to?** Tab agle budget ki seedhi pichhli ke right me hai, to har row ka ek pointer rakh kar sirf aage chala sakte ho: kul `O(n · m + q · n)`.
- **Agar k-th sabse sasta cell chahiye?** Keemat par binary search: ek guess `p` ke liye is staircase se `≤ p` cells gino, aur sabse chhota `p` dhoondho jiski ginti kam se kam `k` ho. Ye `O((n + m) · log(maxPrice))` hai.
- **Agar budgets ke beech keematein badal sakti hon?** Staircase har budget par phir bhi chalti hai, par har badlaav ko rows aur columns sorted rakhne honge. Agar iska vaada na ho, to price ranks par 2D Fenwick tree agla auzaar hai.
- **Agar chart bahut bada ho aur lakhon budgets hon?** Saari keematein ek baar 1 list me sort karo aur har budget ko binary search karo: har budget `O(log(n · m))`, chart ki ek copy ki keemat par.
- **Agar rows sorted hon par columns nahi?** Tab staircase toot jaati hai; har row par binary search use karo, har budget `O(n log m)`.

**Revision card:** bottom-left se shuru karo; rows me upar jao; `j` ko right chalao jab tak `g[i][j] ≤ x`; `j` jodo; `j` kabhi left nahi jaata; har budget `O(n + m)`; `≤` hai `<` nahi; top-left corner kaam nahi karta.

**Jab grid 2 directions me sorted ho, us corner se shuru karo jahan 2 moves ek doosre se asahmat hon: tab har comparison ek poori row ya poora column phenk deta hai.**
