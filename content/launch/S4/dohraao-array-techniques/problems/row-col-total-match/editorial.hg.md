## Samasya

**Integers ka ek `n` by `m` grid diya hai (kuch negative ho sakte hain). Wo cells `(i, j)` gino jahan row `i` ka total column `j` ke total ke barabar hai.**

```
Input:
3 3
2 1 3
0 4 2
4 1 0

Output:
5
```

Row totals `2 + 1 + 3 = 6`, `0 + 4 + 2 = 6` aur `4 + 1 + 0 = 5` hain. Column totals `2 + 0 + 4 = 6`, `1 + 4 + 1 = 6` aur `3 + 2 + 0 = 5` hain. Rows 1 aur 2 (total 6) columns 1 aur 2 (total 6) se 4 cells me milti hain. Row 3 (total 5) column 3 (total 5) se 1 cell me milti hai. Kul 5 santulit plot.

## Samasya samjho

Ye checkpoint problem hai, isliye statement nahi batata ki kaunsa tool lagana hai. Tool dhoondhne se pehle, theek se samajhte hain ki poocha kya hai.

Ek plot **1 row aur 1 column** me baitha hai. Row `i` aur column `j` wala plot tab santulit hai jab 2 numbers barabar hon: poori row `i` ka jod, aur poore column `j` ka jod. Plot ki apni value akele me koi maayne nahi rakhti. Wo sirf isliye maayne rakhti hai kyunki wo dono jod ka hissa hai.

To sawaal ye nahi hai ki "kis plot me khaas value hai". Sawaal ye hai ki "kin jodiyon (row, column) ke 2 totals barabar hain". Har plot theek 1 aisi jodi hai, aur har jodi theek 1 plot hai. Statement ko padhne ka yahi asli tareeka hai, aur yahi poora hal tay karega.

Kuch details jo code badalti hain:

- **Values negative ho sakti hain.** Row total 0 ya 0 se neeche ho sakta hai, chahe uski values 0 na hon. Example: `1 -1` ka total 0 hai.
- **Grid ka square hona zaroori nahi.** Ek row me `m` values hain aur ek column me `n` values. `n = 2` aur `m = 3` ke saath, 1s ki row ka total 3 hai par 1s ke column ka total 2, to wo kabhi nahi milte.
- **Statement me numbering 1-based hai,** par print sirf ek ginti hoti hai, isliye code ke andar 0-based arrays theek hain.
- **Jawab plots ki ginti hai,** 0 se `n · m` tak. Jo row 3 columns se milti hai wo 3 plot deti hai, 1 nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
read grid -> know every row total and every column total -> for every plot (i, j): compare -> print the count
```

> **Note:** Review problem me pehle kahani ko seedhi cheezon me badlo: "plot = (row, column) ki jodi", "santulit = 2 jod barabar". Jab cheezein seedhi ho jaati hain, to jo tool tum pehle se jaante ho wo aksar khud dikh jaata hai.

### Input ke baare me sawaal

- Grid kitna bada hai? **`n · m ≤ 2 · 10^5`.** Ye 2 · 10^5 plots ki 1 lambi row ho sakti hai, 1 lamba column, ya lagbhag 447 by 447.
- Ek value kitni badi? **-10^9 se 10^9 tak.**
- Ek total kitna bada ho sakta hai? **Ek row me 2 · 10^5 tak values hain, to size me `2 · 10^5 · 10^9 = 2 · 10^14` tak.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`. 10^9 ki 3 values bhi 3 · 10^9 banati hain, jo `int` se zyada hai.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan,** jab koi row total kisi column total ke barabar na ho.
- Kya ye `n · m` ho sakta hai? **Haan,** jab har row aur har column ka total same ho, jaise poora zero grid.
- Kya ye `int` range paar kar sakta hai? **Nahi.** Ye zyada se zyada 2 · 10^5 hai. Par jo totals hum compare karte hain wo kar sakte hain, isliye comparison 64 bits me hona chahiye.

Ab theek pata hai ki kya ginna hai. Chalo raasta dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** 3 by 3 grid `2 1 3 / 0 4 2 / 4 1 0` → `5`.

**Kyun ye example?** Ye itna chhota hai ki dimaag me jod sako, aur totals dohraate hain: 2 rows ka total 6 hai aur 2 columns ka bhi 6. To 1 row 1 se zyada column se milti hai. Jo program "match wali rows" ginta hai wo yahan 5 nahi, 3 print karta hai.

**Example 2:** 2 by 3 grid `-1 4 -2 / 3 -3 0` → `1`.

**Kyun ye example?** Grid square nahi hai, aur negative values hain. Row totals 1 aur 0 hain, column totals 2, 1 aur -2. Akela match row 1 ka column 2 se hai, jo main diagonal se hat kar hai. Jo program sirf row `i` ko column `i` se milaata hai wo yahan 0 print karta hai.

**Example 3:** 1 by 4 grid `5 0 5 -5` → `2`.

**Kyun ye example?** 1 row ke saath har column me ek hi plot hai, to column total bas us plot ki value hai. Row total 5 hai, aur 2 columns me 5 hai. Ye dikhaata hai ki "1 row" bhi ek normal grid hai, koi alag case nahi.

Chalo Example 1 par plot by plot chalte hain, row 1 aur column 1 se, aur sab haath se jodte hain:

- Plot (1, 1): row 1 `2 + 1 + 3 = 6` hai, column 1 `2 + 0 + 4 = 6` hai. Barabar, count 1.
- Plot (1, 2): row 1 phir se 6, column 2 `1 + 4 + 1 = 6` hai. Barabar, count 2.
- Plot (1, 3): row 1 phir se 6, column 3 `3 + 2 + 0 = 5` hai. Barabar nahi.
- Plot (2, 1): row 2 `0 + 4 + 2 = 6` hai, column 1 phir se 6. Barabar, count 3.
- Plot (2, 2): 6 aur 6. Count 4.
- Plot (2, 3): 6 aur 5. Nahi.
- Plot (3, 1): row 3 `4 + 1 + 0 = 5` hai, column 1 6 hai. Nahi.
- Plot (3, 2): 5 aur 6. Nahi.
- Plot (3, 3): 5 aur 5. Count 5.

Jawab 5 hai. Dekho humne kitni baar "phir se" likha. Row 1 ko humne 3 baar joda aur column 1 ko bhi 3 baar. Yahi dohraav asli ishaara hai.

### Brute force

Statement ko seedha padhne se ye program banta hai:

```
count = 0
for every plot (i, j):
    rowTotal = a[i][1] + ... + a[i][m]
    colTotal = a[1][j] + ... + a[n][j]
    if rowTotal == colTotal: count = count + 1
print count
```

Ye saaf sahi hai: ye har plot check karta hai, aur har ek ke liye theek wahi 2 totals nikaalta hai jo statement define karta hai. Yahi hamara `brute.py` hai.

Ye kitna dheema hai? Har plot apni row ke liye `m` jod aur apne column ke liye `n` jod leta hai, to kul `n · m · (n + m)`. Ye product grid ki shape par nirbhar hai. Square 447 by 447 grid ke liye ye lagbhag `2 · 10^5 · 900 = 1.8 · 10^8` hai, jo C++ shayad jhel le. Par 2 by 10^5 grid ke liye ye `2 · 10^5 · (2 + 10^5)` hai, lagbhag **2 · 10^10 jod**. Ye C++ me bhi kai seconds hai, aur limit 1 second hai. Hamare tests theek aise lambe, patle grids use karte hain.

> **Note:** Jab keemat `n · m · (n + m)` jaisa product ho, to sirf square nahi, extreme shapes aazmao. `n · m` fixed ho to `n + m` tab sabse bada hota hai jab grid lamba aur patla ho, aur wahin dheema hal toot ta hai.

### Optimal

Ab pattern pehchaante hain. Statement phir se padho aur ishaare dhoondho:

- **Ishaara 1: "row / column ki saari values ka jod".** Grid ki poori line ka total. Ye is par nirbhar nahi ki hum kis plot par khade hain, sirf is par ki kaunsi row ya kaunsa column.
- **Ishaara 2: wahi totals baar baar chahiye.** Row `i` ko uske saare `m` plots use karte hain. Column `j` ko uske saare `n` plots use karte hain.
- **Ishaara 3: sirf `n + m` alag totals hain** par `n · m` plots unhe maangte hain.

Jab wahi jod kai baar maange jaayein, to tool hai **precomputation**: har jawab ek baar nikaalo, array me rakho, aur phir har sawaal sirf ek lookup hai. Prefix sums chapter me humne running sums rakhe the taaki koi bhi range total 1 ghataav ban jaaye. Matrix chapter me humne grid ka row minimum aur column maximum 2 arrays me rakha tha. Yahan "range" poori row ya poora column hai, isliye prefix sums ki bhi zaroorat nahi: har line ka 1 total kaafi hai.

To hum 2 arrays banate hain:

```
row[i] = a[i][1] + a[i][2] + ... + a[i][m]     for every row i
col[j] = a[1][j] + a[2][j] + ... + a[n][j]     for every column j
```

Dono grid par **1 pass** me bhar sakte hain: jab hum `(i, j)` ki value padhte hain, use `row[i]` me aur `col[j]` me jod dete hain. Har value theek 1 row total aur theek 1 column total me jaati hai, jo definitions kehti hain. Us pass ki keemat `n · m` jod hai.

Uske baad plot `(i, j)` theek tab santulit hai jab `row[i] == col[j]`. Ye har plot par 1 comparison hai, to kul `n · m` comparisons. Poora hal **O(n · m)** hai, jo input ka size hai. Order me isse behtar nahi ho sakta, kyunki har value kam se kam ek baar padhni hi hai.

Chalo Example 1 ko arrays ke saath chalaate hain:

```
grid:          row totals
2 1 3          row[1] = 6
0 4 2          row[2] = 6
4 1 0          row[3] = 5

column totals: col[1] = 6, col[2] = 6, col[3] = 5
```

Ab har row total ko har column total se milaao:

- `row[1] = 6`: `col[1]` aur `col[2]` ke barabar. 2 plots.
- `row[2] = 6`: `col[1]` aur `col[2]` ke barabar. 2 aur plots, ab tak 4.
- `row[3] = 5`: `col[3]` ke barabar. 1 aur plot, kul 5.

Hum 5 print karte hain, haath wale jawab jaisa, par har total sirf ek baar joda gaya.

**Ye sahi kyun hai?** Definition se, plot `(i, j)` tab santulit hai jab row `i` ka jod column `j` ke jod ke barabar ho. Pass ke baad `row[i]` me theek row `i` ka jod hai aur `col[j]` me theek column `j` ka jod, kyunki har value apni row aur apne column me ek baar judi. Double loop har jodi `(i, j)` ko ek baar dekhta hai, aur har jodi theek 1 plot hai. To ginti theek santulit plots ki sankhya hai.

Ab lalchaane wale galat mod.

Pehla hai totals ko `int` me rakhna. Values `int` me aa jaati hain, to ye natural lagta hai. Samples par ye chal jaata hai. **Par ye galat jawab deta hai!** 1 row lo `10^9 10^9 10^9 10^9 10^9 294967296`. Asli row total `5294967296` hai. `int` sirf aakhri 32 bits rakhta hai, aur `5294967296 - 2^32 = 10^9`. To wrapped row total `1000000000` ban jaata hai, aur wo un 5 columns se "match" kar leta hai jinme `10^9` hai. Asli jawab 0 hai. Seekh: jab bahut saari values jodte ho, to type ko **jod** ke hisaab se chuno, akeli value ke hisaab se nahi.

Doosra galat mod hai "row total column total ke barabar" ko "row `i` banaam column `i`" padhna. Isme fisalna aasaan hai, kyunki square grid diagonal ki yaad dilaate hain. Example 1 par ye 3 deta hai, Example 2 par 0. Statement row `i` aur column `j` wale plot ki baat karta hai, koi bhi `i` aur koi bhi `j`. Har plot ek jodi hai, aur har jodi check honi chahiye.

Teesra galat mod hai column loop ke andar pehle match ke baad `break`. Ye chhoti si speed-up lagti hai: "row `i` santulit hai, aage badho". Par sawaal plots ginta hai, rows nahi. Example 1 ki row 1 2 columns se milti hai, to wo 2 plot deti hai. `break` ke saath program 3 print karta hai.

> **Note:** `break` lagaane se pehle poochho: "kya main cheezein gin raha hoon, ya bas poochh raha hoon ki koi hai ya nahi?" `break` "kya koi column is row se milta hai" ke liye sahi hai. "Kitne plot milte hain" ke liye galat hai.

Kya barabar totals ko group karke hum `n · m` comparisons se bach sakte hain? Haan: gino ki har total kitne columns me hai, aur phir har row ko sirf 1 lookup chahiye. Iske liye hashing ya sorting chahiye, jo aage ke modules me aate hain. Aur yahan order me isse kuch nahi milta: grid padhna hi `n · m` hai, to comparisons time complexity nahi badalte.

**C++: `long long` me 2 total arrays, phir har jodi compare karo.**

```cpp
vector<long long> row(n, 0), col(m, 0);
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++) {
        row[i] += g[i][j];
        col[j] += g[i][j];
    }
long long count = 0;
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++)
        if (row[i] == col[j]) count++;
cout << count << "\n";
```

`row` me `n` dibbe hain aur `col` me `m` dibbe. In 2 sizes ko mila dena non-square grids par ek classic bug hai, isliye loops hamesha rows ke liye `i < n` aur columns ke liye `j < m` use karte hain.

**Java: wahi `long` ke saath.**

```java
long[] row = new long[n], col = new long[m];
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++) {
        row[i] += g[i][j];
        col[j] += g[i][j];
    }
long count = 0;
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++)
        if (row[i] == col[j]) count++;
System.out.println(count);
```

Java me naya `long[]` 0 se bhara shuru hota hai, to dono arrays jodne ke liye taiyaar hain. Values `in.nextLong()` se padho ya `long[][]` me rakho, taaki har jod 64 bits me ho.

## Code likho

Agar 2 arrays saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `row` aur `col` 64-bit hain?
- Kya `row` me `n` dibbe aur `col` me `m` dibbe hain, aur kya loops har ek ke liye sahi seema use karte hain?
- Kya har value theek 1 row total aur 1 column total me jaati hai?
- Kya double loop har jodi `(i, j)` dekhta hai, sirf `i == j` nahi?
- Kya match ke baad koi `break` nahi hai?
- Kya print hua number plots ki ginti hai?

[[code-tabs]]

C++, Java aur Python programs grid rakhte hain aur `row` ko row pass me aur `col` ko column pass me bharte hain, taaki neeche ka dry run har total ko bante hue dikha sake. C aur JavaScript programs padhte waqt hi dono arrays 1 pass me bhar dete hain. Phir sab har row total ko har column total se milaate hain. C++, Java aur C 64-bit integers use karte hain. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to 2 · 10^14 ke totals safe hain. Java `In` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers dheeme honge.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur 6 totals bante dekhte hain, phir 5 matches.

[[visual:balanced-plots-dry-run]]

Rows 6, 6 aur 5 deti hain, columns 6, 6 aur 5. Phir rows 1 aur 2 me se har ek 2 columns se milti hai, aur row 3 1 se. Count 5 par khatam hota hai.

**Time complexity:** O(n · m). Totals banane wala pass `2 · n · m` jod karta hai, aur comparison loop `n · m` comparisons. `n · m = 2 · 10^5` ke liye ye 10^6 kadam se kam hai, jabki 2 by 10^5 grid par brute force lagbhag 2 · 10^10 karta hai.

**Space complexity:** grid rakhein to O(n · m), par 2 total arrays ke liye sirf O(n + m) extra. C aur JavaScript programs dikhaate hain ki grid ko rakhna zaroori hi nahi: har value padhte waqt ek baar use hoti hai.

Dilchasp baatein:

- **Plot ek jodi (row, column) hai.** Ye dekhte hi grid problem "2 chhote arrays compare karo" ban jaata hai.
- **Dohraaye hue jod matlab precompute.** `n · m` plots sirf `n + m` alag totals maangte hain.
- **Type jod ke hisaab se, value ke hisaab se nahi.** Values 32 bits me aati hain; unke totals nahi.
- **Lambe patle grid brute force ko sabse zyada chot dete hain.** `n · m · (n + m)` tab sabse bada hai jab `n + m` sabse bada ho.
- **Gino, sirf pehchaano mat.** `break` ginti ko haan ya na me badal deta hai.

Humne kaise test kiya:

- Brute force, jo har plot ke liye har row aur column phir se jodta hai, ne har chhota test check kiya.
- Badi values ki ek row jiska total uske ek cell se `2^32` zyada hai, 32-bit totals pakadti hai. Wahi chaal ek akele column me column wali taraf check karti hai.
- Grids jahan 1 row kai columns se milti hai, jaldi wala `break` pakadte hain.
- Non-square grids aur diagonal se hat kar matches "row `i` banaam column `i`" pakadte hain.
- 2 · 10^5 plots ki ek poori zero row aur ek 447 by 447 grid jisme har line ka total same hai, jawab `n · m` banate hain.
- 2 by 10^5 aur 10^5 by 2 ke grids brute force se lagbhag 2 · 10^10 jod karwaate hain.

Aam galtiyan:

- Totals ko `int` me rakhna.
- Row `i` ko sirf column `i` se milaana.
- Pehle match ke baad column loop se bahar nikal jaana.
- Jahan `m` chahiye wahan `n` likhna, jo non-square grids par crash karta hai ya galat padhta hai.
- Har plot ke liye poori row aur column dobara jodna.

Is chapter ke related problems: `cheap-k-square-plots` (k by k squares ke jod, jahan poori line ka total kaafi nahi aur 2D prefix sums kaam aate hain), `all-stretch-totals-sum` (ek aur "bahut saare overlapping jod" wala sawaal, jo har value ka hissa gin kar hal hota hai), aur `union-distinct-sorted-lists` (2 lists 1 pass me compare).

Interview follow-ups:

- **Agar grid rakhne ke liye bahut bada ho to?** Use ek baar padho, har value `row[i]` aur `col[j]` me jodo, aur phenk do. Sirf 2 arrays bachte hain.
- **Agar `n` aur `m` dono 10^5 hon par grid kuch nonzero cells ke roop me diya ho to?** Totals nonzero cells se banana ab bhi aasaan hai, par `n · m` jodiyan 10^10 hain. Tab har total value ke liye gino ki kitni rows aur kitne columns me wo hai, aur guna karo. Iske liye map ya sorting chahiye, jo course me aage aate hain.
- **Agar plot tab santulit ho jab row total column total se kam se kam utna ho?** Tab comparison `>=` ban jaata hai, aur sorting wali ginti ki chaal O((n + m) log(n + m)) deti hai.
- **Agar sawaalon ke beech grid badle to?** `(i, j)` ki 1 value ko `d` se badalne par sirf `row[i]` aur `col[j]` `d` se badalte hain. Arrays O(1) me update hote hain.

**Revision card:** 1 pass: `row[i] += a[i][j]`, `col[j] += a[i][j]`, 64 bits me; phir wo jodiyan gino jinme `row[i] == col[j]`; O(n · m) time, O(n + m) extra.

**Jab bahut saare sawaal wahi thode se jod maangein, to har jod ek baar nikaalo aur har sawaal ko ek lookup bana do.**
