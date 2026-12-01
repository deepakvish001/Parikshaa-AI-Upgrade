## Samasya

**`n` by `m` numbers ka ek chart diya hai. Diye gaye chart me jis row aur jis column me 0 hai, use poora 0 karo, aur nateeja print karo. Sirf asli 0 ginte hain: jo cell 0 banta hai wo aage nahi failta.**

```
Input:
5 6
3 1 0 2 5 7
9 4 6 5 3 2
4 3 8 9 6 1
0 8 9 7 1 6
2 6 4 0 8 5

Output:
0 0 0 0 0 0
0 4 0 0 3 2
0 3 0 0 6 1
0 0 0 0 0 0
0 0 0 0 0 0
```

Asli 0s row 1 column 3, row 4 column 1, aur row 5 column 4 par hain. To rows 1, 4, 5 aur columns 1, 3, 4 0 ban jaate hain. Rows 2 aur 3 baaki columns me apne numbers rakhti hain: `4 . . 3 2` aur `3 . . 6 1`.

## Samasya samjho

Turant code par mat koodo. Pehle input aur output ka dhaancha, phir statement ka wo ek vaakya jo sab tay karta hai.

Input `n`, `m`, phir `m` numbers ki `n` lines hai. Output ka dhaancha same hai: `m` numbers ki `n` lines. Kuch gina ya dhoondha nahi jaata; hum cells badalte hain aur chart wapas print karte hain.

Niyam ke 2 hisse hain:

- **Ek 0 apni poori row aur poora column khaali karta hai.**
- **Sirf diye gaye chart ke 0 ginte hain.** Jo cell hum 0 karte hain wo naya toota bench nahi hai.

Doosra hissa jaal hai. Example 1 phir padho. Row 1 ke column 3 me 0 hai, to poori row 1 0 banti hai, row 1 column 2 samet. Kya ab column 2 bhi khaali hona chahiye, kyunki usme 0 hai? **Nahi.** Wo 0 niyam ne banaya, diya nahi gaya. Column 2 rows 2 aur 3 me `4 3` rakhta hai.

To final chart sirf 2 baaton par nirbhar hai: **kin rows me asli 0 hai**, aur **kin columns me asli 0 hai**. Ek cell theek tab 0 khatam hota hai jab uski row ya uska column un lists me ho.

Hal ka dhaancha, hal jaanne se pehle:

```
read chart -> find rows and columns with an original 0 -> set those rows and columns to 0 -> print
```

> **Note:** "Grid ke hisaab se grid badlo" wali problems me hamesha poochho: kya mera kiya badlaav aage ke kadmon ke liye input ginta hai? Yahan nahi ginta, to saara dhoondhna kisi bhi badlaav se pehle hona chahiye, ya badlaav asli values se alag rakhne honge.

### Input ke baare me sawaal

- Chart kitna bada hai? **Zyada se zyada 2 · 10^5 cells,** aur `n` aur `m` dono 1000 tak.
- Numbers kitne bade? **0 se 10^9 tak.** Sirf "kya ye 0 hai?" maayne rakhta hai; baaki values copy hoti hain.
- Kya koi 0 na ho aisa ho sakta hai? **Haan.** Tab chart waise hi print hota hai.
- Kya 0 row 1 ya column 1 me ho sakta hai? **Haan.** In-place tareeke ko yahin dhyaan chahiye.

### Output ke baare me sawaal

- Kya jawab unique hai? **Haan,** niyam har cell tay karta hai.
- Agar 2 zeros ek row share karein? **Row ek baar khaali hoti hai;** nateeja same hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** upar wala 5 by 6 chart → rows 2 aur 3 me har ek me 3 numbers bachte hain, baaki sab 0 hai.

**Kyun ye example?** Isme pehli row me ek 0, pehle column me ek 0, aur andar ek 0 hai. In-place tareeka in 3 tarah ke cases ko alag tarah se sambhaalta hai, to ye 3 pehle trace kiye test me hone chahiye.

**Example 2:** `1 0 2 / 3 4 5 / 6 7 8` → `0 0 0 / 3 0 5 / 6 0 8`.

**Kyun ye example?** Akela 0 row 1 me hai. Column 1 me koi asli 0 nahi, to 3 aur 6 bachne chahiye. Jo tareeka akele cell `a[0][0]` ko row 1 aur column 1 dono ka flag banata hai, wo yahan column 1 mita deta hai.

**Example 3:** `0 1 2 / 3 4 5` → `0 0 0 / 0 4 5`.

**Kyun ye example?** 0 khud top-left cell hai, jo ek saath row 1 aur column 1 dono me hai. Dono khaali hone chahiye.

Chalo Example 2 ko index 0 se seedhe idea "rows aur columns likho, phir saaf karo" ke saath haath se chalaate hain. Code ke andar rows aur columns 0-based hain:

- `(0, 0)` scan: 1. `(0, 1)`: 0, to row 0 aur column 1 likho. `(0, 2)`: 2. Rows 1 aur 2 me koi 0 nahi.
- Likhi rows: {0}. Likhe columns: {1}.
- Saaf karo: row 0 `0 0 0` banti hai; column 1 har row me 0 banta hai: `3 0 5`, `6 0 8`.

Match hua. Ab dekhte hain ki "pehle likho" kadam ke bina kya bigadta hai.

Observations:

- **Jawab sirf 2 haan/naa lists par nirbhar hai:** ek har row ke liye, ek har column ke liye.
- **Dhoondhna aur saaf karna milna nahi chahiye.** Scan ke dauraan likha 0 bilkul asli 0 jaisa dikhta hai.
- **2 lists me `n + m` entries hain,** chart se bahut chhoti.
- **Row 0 aur column 0 ka size theek un lists jitna hai** (`m` cells aur `n` cells). O(1) tareeke ka idea yahi hai.

### Brute force

Surakshit tareeka facts ko chart ke bahar rakhta hai.

```
zero_row = [false] * n, zero_col = [false] * m
for each cell (i, j):
    if a[i][j] == 0: zero_row[i] = true, zero_col[j] = true
for each cell (i, j):
    if zero_row[i] or zero_col[j]: a[i][j] = 0
print a
```

Ye sahi hai, kyunki pehla loop sirf asli values padhta hai (abhi kuch badla nahi), aur doosra loop sirf likhta hai. Ye 2 · 10^5 cells par 2 pass leta hai, jo bahut chhota hai. Ye `n + m` extra booleans use karta hai. Aur bhi seedha version poore chart ki copy banata hai aur asli me likhte hue copy padhta hai; wo `n · m` extra memory leta hai aur wo bhi paas hota hai. Hamara `brute.py` 2-list wala version hai.

To is problem me brute force dheema nahi hai. Sabak memory ka hai aur kaam **in place** karne ka, jo interviewers poochhna pasand karte hain: "Ab ise O(1) extra space me karo."

> **Note:** "Brute force" ka matlab hamesha "bahut dheema" nahi hota. Yahan iska matlab hai "extra memory leta hai". Dono sahi aur tez hain; optimal wala dikhata hai ki grid khud apni notebook ban sakta hai.

### Optimal

`n + m` booleans bina nayi memory ke kahan rakhein? Chart ke andar. **Column 0 me `n` cells hain, har row ka ek, aur row 0 me `m` cells, har column ka ek.** Inhe 2 lists ki tarah use karo:

- "Row `i` saaf karni hai" kehne ke liye `a[i][0] = 0` karo.
- "Column `j` saaf karna hai" kehne ke liye `a[0][j] = 0` karo.

Jo cell waise bhi saaf hone wala hai usme 0 likhne se kuch nahi khota: row `i` 0 banti hai, to `a[i][0]` aakhir me har haal me 0 banta hai.

1 pench hai. Row 0 aur column 0 ab marks rakhte hain, to unke apne 0 marks me mil jaate hain. Kya row 0 ko apne 0 ki wajah se saaf hona hai, ya sirf isliye ki koi column mark hua? Baad me hum nahi bata sakte. To **kuch bhi mark karne se pehle 2 booleans bacha lo:**

```
row0 = does row 0 hold a 0?
col0 = does column 0 hold a 0?
```

Phir kadam, kram se:

1. `row0` aur `col0` bacha lo.
2. `i ≥ 1` aur `j ≥ 1` wale har cell ke liye: agar wo 0 hai, to `a[i][0] = 0` aur `a[0][j] = 0` karo.
3. Har row `i ≥ 1` ke liye: agar `a[i][0] == 0`, to poori row 0 karo.
4. Har column `j ≥ 1` ke liye: agar `a[0][j] == 0`, to wo column row 1 se neeche tak 0 karo.
5. Agar `row0`, to row 0 ko 0 karo. Agar `col0`, to column 0 ko 0 karo.

Row 0 aur column 0 aakhir me hi kyun saaf hon? Kyunki kadam 3 aur 4 unse marks padhte hain. Agar hum row 0 pehle saaf kar dein (maano `row0` true hai), to har `a[0][j]` 0 ban jaayega, aur kadam 4 har column saaf kar dega. Example 1 ye dikhata hai: row 1 ko jaldi saaf karne se columns 2, 5 aur 6 bhi mit jaate, aur rows 2 aur 3 `4 3 2` aur `3 6 1` kho deti.

Chalo Example 1 chalaate hain (code ke andar 0-based):

- Kadam 1: row 0 `3 1 0 2 5 7` hai, usme 0 hai, to `row0 = 1`. Column 0 `3 9 4 0 2` hai, usme 0 hai, to `col0 = 1`.
- Kadam 2: andar ke cells (`i, j ≥ 1`) me akela 0 `(4, 3)` par hai. `a[4][0] = 0` (pehle 2 tha, ab 0) aur `a[0][3] = 0` (pehle 2 tha, ab 0) mark karo.
- Kadam 3: column 0 ab `3 9 4 0 0` padhta hai. Rows 3 aur 4 par mark hai, to dono poori 0 banti hain.
- Kadam 4: row 0 ab `3 1 0 0 5 7` padhti hai. Columns 2 aur 3 par mark hai, to wo row 1 se neeche 0 bante hain.
- Kadam 5: `row0 = 1`, to row 0 0 banti hai. `col0 = 1`, to column 0 0 banta hai.

Rows 1 aur 2 me `0 4 0 0 3 2` aur `0 3 0 0 6 1` bachte hain. Expected ke same.

Dhyaan do ki `(0, 2)` aur `(3, 0)`, row 0 aur column 0 ke 0s, kadam 2 me kabhi "mark" nahi hue. Zaroorat hi nahi thi: `a[0][2]` pehle se 0 hai, jo theek column 2 ka mark hai, aur `a[3][0]` pehle se 0 hai, row 3 ka mark. Pehli row ya column ka asli 0 khud apna mark hai. Sirf bachaaye booleans naye hain.

Ab lalchaane wale galat raaste.

Pehla hai **0 dikhte hi saaf karna**, 1 scan me. Ye efficient lagta hai: do baar scan kyun? Example 1 ki row 0 scan karo: `(0, 2)` par hum row 0 aur column 2 saaf karte hain. Phir `(0, 3)` par pahunchte hain, jo humne abhi 0 kiya, aur column 3 saaf karte hain. Phir `(0, 4)`, phir `(0, 5)`... **Lekin ye galat jawab hai!** Naye 0 asli ki tarah ginte hain, safaai failti hai, aur yahan poora chart 0 ban jaata hai. Seekh: jis data ko tum faislon ke liye abhi padh rahe ho usme kabhi mat likho, jab tak naye aur purane values me farq na kar sako.

Doosra galat raasta hai **`a[0][0]` ko row 0 aur column 0 dono ka akela flag banana**. Ye classic in-place bug hai. Row 0 ka har 0 `a[0][0]` mark karta hai (apni row ka mark), aur column 0 ka har 0 bhi `a[0][0]` mark karta hai. Example 2 me row 0 ka 0 `a[0][0] = 0` karta hai, aur phir code row 0 aur column 0 dono saaf karta hai, 3 aur 6 mita deta hai. Cell `a[0][0]` 2 alag jawab nahi utha sakta. Isi liye hum 2 booleans rakhte hain.

Teesra galat raasta hai **sirf rows saaf karna**. Ye "row aur column" ko bahut jaldi padhta hai. Example 2 par ye `0 0 0 / 3 4 5 / 6 7 8` print karta hai, 0 ke neeche wale 4 aur 7 rakh leta hai.

> **Note:** Jab input ke kisi hisse ko storage ki tarah dobara use karo, to likho ki us hisse me pehle kya tha. Un purani values ko apni surakshit jagah chahiye (yahan 2 booleans), warna wo marks ke neeche kho jaati hain.

**C++: 2 bachaaye flags ke saath in-place marking.**

```cpp
bool row0 = false, col0 = false;
for (int j = 0; j < m; j++)
    if (a[0][j] == 0) row0 = true;
for (int i = 0; i < n; i++)
    if (a[i][0] == 0) col0 = true;
for (int i = 1; i < n; i++)
    for (int j = 1; j < m; j++)
        if (a[i][j] == 0) {
            a[i][0] = 0;
            a[0][j] = 0;
        }
for (int i = 1; i < n; i++)
    if (a[i][0] == 0) {
        fill(a[i].begin(), a[i].end(), 0);
    }
for (int j = 1; j < m; j++)
    if (a[0][j] == 0) {
        for (int i = 1; i < n; i++) a[i][j] = 0;
    }
if (row0) {
    fill(a[0].begin(), a[0].end(), 0);
}
if (col0) {
    for (int i = 0; i < n; i++) a[i][0] = 0;
}
```

`fill` se poori row saaf karna `a[i][0]` ko bhi set karta hai, par wo cell pehle se 0 hai (wo mark tha), to kuch nahi khota. Column wala loop row 1 se shuru hota hai, row 0 ke marks ko kabhi nahi chhoota.

**Java: wahi kadam.**

```java
boolean row0 = false, col0 = false;
for (int j = 0; j < m; j++)
    if (a[0][j] == 0) row0 = true;
for (int i = 0; i < n; i++)
    if (a[i][0] == 0) col0 = true;
for (int i = 1; i < n; i++)
    for (int j = 1; j < m; j++)
        if (a[i][j] == 0) {
            a[i][0] = 0;
            a[0][j] = 0;
        }
for (int i = 1; i < n; i++)
    if (a[i][0] == 0) {
        Arrays.fill(a[i], 0);
    }
for (int j = 1; j < m; j++)
    if (a[0][j] == 0) {
        for (int i = 1; i < n; i++) a[i][j] = 0;
    }
if (row0) {
    Arrays.fill(a[0], 0);
}
if (col0) {
    for (int i = 0; i < n; i++) a[i][0] = 0;
}
```

`Arrays.fill(a[i], 0)` `long[]` row par chalta hai kyunki literal 0 `long` me badal jaata hai. Chart 1 `StringBuilder` se print karo.

## Code likho

Agar 5 kadam saaf hain, to code unhe line by line follow karta hai. Pehle sanity checks:

- Kya `row0` aur `col0` kisi bhi cell ke badalne se **pehle** nikaale gaye?
- Kya marking loop `i = 1` aur `j = 1` se shuru hota hai?
- Kya row aur column ki safaai marks padhti hai, aur column loop row 0 / column 0 ko target nahi banata?
- Kya row 0 aur column 0 **aakhir me** saaf hote hain, har ek apne boolean se?
- Kya output `m` numbers ki `n` lines hai, single spaces ke saath?

[[code-tabs]]

Saare 5 programs wahi 5 kadam follow karte hain. C chart ko 1 flat array me rakhta hai (cell `(i, j)` `i * m + j` par); baaki rows ki list use karte hain. Python reference saaf hui row ko nayi list `[0] * m` se badal deta hai, jo bharne ke barabar hai. 2 · 10^5 numbers print karna har language me 1 jode hue string se hota hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise marks chart ki row 1 aur column 1 me aate hain, phir use hote hain, phir saaf hote hain.

[[visual:marking-dry-run]]

Flags pehle bachaaye jaate hain (yahan dono 1 hain). Andar ka 0 row 5 aur column 4 mark karta hai. Rows 4 aur 5 aur columns 3 aur 4 marks se saaf hote hain. Uske baad hi row 1 aur column 1 bachaaye flags se saaf hote hain.

**Time complexity:** O(n · m). Har kadam chart par zyada se zyada 1 pass hai. 2 · 10^5 cells ke liye ye lagbhag 10^6 seedhe kadam hain.

**Space complexity:** O(1) extra: 2 booleans aur loop counters. 2-list brute force O(n + m) leta hai, copy O(n · m).

Dilchasp observations:

- **Sirf 2 lists jawab tay karti hain,** rows ke andar 0s ki jagah nahi.
- **Jo cell waise bhi saaf hoga wo muft storage hai.** Isi liye `a[i][0]` aur `a[0][j]` marks rakh sakte hain.
- **Pehli row aur column data bhi hain aur notebook bhi,** to marking se pehle unki apni kahani bachani padti hai.
- **Row 0 ya column 0 ka asli 0 pehle se apna mark hai.**
- **Kram maayne rakhta hai:** sab mark karo, phir andar saaf karo, phir notebook saaf karo.

Humne kaise test kiya:

- 2 lists wale brute force ne har chhota test check kiya.
- Tirchhe 0s (`(t, t + 1)`) wale charts scan karte hue safaai ko pakadte hain, jo poore chart par fail jaati hai.
- Jin charts ke 0 sirf row 1 me, ya sirf column 1 me hain, wo `a[0][0]` ko saajha flag banana pakadte hain.
- Andar 1 zero wala chart sirf rows saaf karne ko pakadta hai.
- Bina 0 wale aur har cell 0 wale charts dono sire test karte hain.
- 2 · 10^5 cells wale charts speed aur output size test karte hain.

Aam galtiyan:

- Scan ke dauraan saaf karna.
- `row0` / `col0` marking ke baad nikaalna, jab wo pehle se ganda ho chuka ho.
- Row 0 ya column 0 ko andar se pehle saaf karna, jo saare marks ko "sab saaf karo" bana deta hai.
- `a[0][0]` ko 2 flags ke liye use karna.
- Marking loop 0 se shuru karna aur phir bhool jaana ki row 0 ab apne hi marks rakhti hai.

Is chapter ke related problems: `sorted-grid-search-steps` (wo bhi row ya column ko ek ikaai maanta hai, par dhoondhne ke liye), `life-step-in-place` (ek aur in-place grid update, jahan naye aur purane values mile nahi), aur `layer-sums-rings` (grid ke kinaaron par layer by layer chalna).

Interview follow-ups:

- **Kya 2 ki jagah 1 boolean se ho sakta hai?** Haan: `a[0][0]` ko row 0 ka flag banao aur column 0 ke liye 1 boolean rakho. Phir andar ko neeche se upar aur daayein se baayein saaf karo, aur `a[0][0]` aur column 0 aakhir me sambhaalo. Ye 1 boolean bachata hai aur saafi kho deta hai.
- **Agar niyam fail-ta, yaani naye 0 bhi failte?** Tab jo row ya column kisi 0 ko chhoota hai wo har us line par failta hai jise wo kaatta hai; jaise hi 1 zero ho aur `n` aur `m` dono kam se kam 1 hon, jawab poora 0 hai. Is failaav ke baare me sochna dikhata hai ki "sirf asli" niyam kyun maayne rakhta hai.
- **Agar chart bahut bada ho aur disk par row by row rakha ho?** 2 lists memory me rakho (`n + m` booleans), file do baar padho: ek baar lists bharne ke liye, ek baar nateeja likhne ke liye.
- **Agar 0 ki jagah koi value `v` safaai shuru kare?** Wahi tareeka, par marks ko aisi value chahiye jo data se confuse na ho; 0 ke saath mark aur nateeja ek hi value hain, isi liye yahan ye itna saaf chalta hai.
- **Agar sirf 0 ke bagal wale cells (uske 4 padosi) saaf karne hon?** Tab marks 1 row aur 1 column me nahi aate; alag boolean grid ya koi khaas value use karo.

**Revision card:** `row0`, `col0` bacha lo; andar ke har 0 ke liye `a[i][0]`, `a[0][j]` mark karo; marks se rows `i ≥ 1` aur columns `j ≥ 1` saaf karo; row 0 aur column 0 aakhir me unke flags se saaf karo. O(n · m) time, O(1) extra space.

**Pehle dekho, phir chhoo: jab grid apni hi notebook ho, to notebook ke panno par likhne se pehle bacha lo ki unme kya tha.**
