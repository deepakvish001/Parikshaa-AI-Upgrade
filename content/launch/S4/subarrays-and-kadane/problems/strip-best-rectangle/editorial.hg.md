## Samasya

**`n` rows aur `m` columns ke plots ka ek map diya hai, jahan har plot ka munafa `a[i][j]` negative bhi ho sakta hai. Kisi block ka sabse bada total print karo: row `r1` se `r2` aur column `c1` se `c2` tak plots ka ek rectangle, kam se kam 1 plot ke saath.**

```
Input:
3 4
2 -1 -4 3
-3 4 2 -1
1 3 -2 -5

Output:
7
```

Sabse achha block rows 2 se 3 aur column 2 hai: `4 + 3 = 7`. Rows 2 se 3 columns 2 se 3 ke saath bhi `4 + 2 + 3 - 2 = 7` dete hain, to 2 blocks barabar hain, aur hum sirf total print karte hain. 1 row ka koi block `4 + 2 = 6` se behtar nahi karta, aur saari 3 rows lene wala koi block bhi 6 se behtar nahi karta.

## Samasya samjho

Turant code par mat koodo. Ye problem ek naye tarah ki problem lagti hai, ek grid problem, par asal me ye **ek row ka sabse achha stretch** hai, is chapter ki Kadane wali problem, bhes badal kar. Bhes pehchaanne ke liye pehle bilkul saaf hona chahiye ki block kya hai aur hum kya jodte hain.

Chalo statement ko uske zaroori hisson me todte hain.

- **Map** numbers ka ek grid hai, `n` rows aur `m` columns ke saath. Rows upar se neeche chalti hain, columns baayen se daayen.
- **Block** 4 numbers se chuna jaata hai: upar ki row `r1`, neeche ki row `r2`, baayan column `c1` aur daayan column `c2`. Isme har plot `(i, j)` hai jiske liye `r1 ≤ i ≤ r2` aur `c1 ≤ j ≤ c2`. Ye poora rectangle hai: koi chhed nahi, koi row ya column chhoota nahi.
- **Block ka munafa** uske saare plots ka jod hai. Negative plots use neeche kheenchte hain.
- **Block me kam se kam 1 plot hai.** Ye zaroori hai: total 0 wala khaali block allowed nahi hai. Agar har plot me paisa doobta hai, to jawab negative hai.
- **Hum 1 number print karte hain**, sabse bada munafa. Block ke kone nahi.

> **Note:** Interview me sabse pehle 2 sawaal poochho: "Kya values negative ho sakti hain?" aur "Kya block khaali nahi ho sakta?". Sirf positive values ho to jawab poora map hai, aur khaali block allowed ho to jawab kabhi 0 se neeche nahi jaata. Dono jawab hal badal dete hain.

Hal ka dhaancha, hal jaane se pehle:

```
read n, m and the map -> look at blocks in some clever order -> keep the best total -> print it
```

### Input ke sawaal

- Kitni rows? **1 se 100 tak.**
- Kitne columns? **1 se 2000 tak.** To map ek lambi, patli patti hai: rows se kahin zyada columns.
- Ek plot kitna bada? **-10^9 se 10^9 tak.** Ye 0, positive ya negative ho sakta hai.
- Kya map 1 plot ka ho sakta hai? **Haan,** `n = m = 1`. Tab jawab wahi plot hai.
- Kya map 1 row ya 1 column ka ho sakta hai? **Haan.** Tab ye seedhi 1-row problem hai.

### Output ke sawaal

- Kitne numbers? **1.**
- Kya ye negative ho sakta hai? **Haan,** jab har plot negative ho. Tab ye sabse bada akela plot hai.
- Kya ye 0 ho sakta hai? **Haan,** jaise jab har plot 0 ho, ya jab sabse achha block 0 tak jude.
- Ye kitna bada ho sakta hai? Ek block me zyada se zyada `100 · 2000 = 2 · 10^5` plots hain, har ek `10^9` tak, to total size me `2 · 10^14` tak ja sakta hai. Ek `int` sirf `2,147,483,647` tak rakhta hai, lagbhag `2.1 · 10^9`. **`10^9` ke 3 plots hi isse aage nikal jaate hain.** Isliye har total 64-bit hona chahiye: C++ me `long long`, Java me `long`.

Ab hume theek pata hai ki hum kya dhoondh rahe hain. Chalo use dhoondhne ka tareeka nikaalte hain.

## Hal tak pahuncho

Chalo kuch chhote maps haath se dekhte hain.

**Example 1:** Sample 1, upar wala 3 × 4 map → `7`.

**Kyun ye example?** Ye itna chhota hai ki dimaag me aa jaaye, aur isme positive aur negative plots mile hue hain. Sabse achha block 3 me se 2 rows leta hai: ye na 1 row hai, na poori height. Jo bhi idea sirf akeli rows dekhe, ya sirf saari rows ek saath, wo yahan fail hota hai.

**Example 2:** Sample 2, map `-5 -2 -8` ke neeche `-3 -6 -4` → `-2`.

**Kyun ye example?** Har plot me paisa doobta hai. Block me har extra plot uska total sirf ghata sakta hai, isliye sabse achha block sabse kam nuksaan wala akela plot hai, `-2`. Jo hal apna best 0 se shuru karta hai wo yahan 0 print karta hai, jo kisi block ka total nahi hai.

**Example 3:** Sample 3, 4 × 5 map → `11`, rows 1 se 3 aur columns 2 se 4 se.

**Kyun ye example?** Sabse achha block na neeche ki row chhoota hai, na baayan ya daayan kinaara. Rows 1 se 3 par uske column totals `4, 1, 6` hain, aur beech ka column total 1 chhota hai par phir bhi positive, isliye sabse achha block use paar karta hai. Sabse achhi akeli row 8 deti hai aur poori height 6.

**Example 4:** 1 row ka map, `2 -3 4 -1 2 -5` → `5`.

**Kyun ye example?** 1 row me block bas lagaatar columns ka ek stretch hai, aur problem theek is chapter ki seedhi best-stretch problem hai: `4 - 1 + 2 = 5`. Grids ke liye hum jo bhi banayein, `n = 1` par use yahi jawab dena chahiye.

Ab Example 1 ko dheere se chalate hain, bilkul pehle block se shuru karke. Block apni rows aur apne columns se tay hota hai. Chalo pehle rows fix karte hain aur dekhte hain kya bachta hai.

- **Rows 1 se 1.** Block row 1 ka ek stretch hai: `2 -1 -4 3`. Sabse achha stretch `3` hai (akela column 4), kyunki `2` aur `2 - 1 = 1` chhote hain.
- **Rows 1 se 2.** Ab har block 2 rows dhakta hai, to ek column apne dono plots deta hai. Har column ko 2 rows par jodo: `2 + (-3) = -1`, `-1 + 4 = 3`, `-4 + 2 = -2`, `3 + (-1) = 2`. Rows 1 se 2 aur columns `c1` se `c2` wale block ka total `c1` se `c2` tak in column totals ka jod hai. `-1 3 -2 2` ka sabse achha stretch `3` hai (akela column 2, ya columns 2 se 4: `3 - 2 + 2 = 3`).
- **Rows 1 se 3.** Column totals me row 3 jodo: `-1 + 1 = 0`, `3 + 3 = 6`, `-2 + (-2) = -4`, `2 + (-5) = -3`. `0 6 -4 -3` ka sabse achha stretch `6` hai.
- **Rows 2 se 2.** Akeli row 2: `-3 4 2 -1`. Sabse achha stretch `4 + 2 = 6` hai.
- **Rows 2 se 3.** Column totals `-3 + 1 = -2`, `4 + 3 = 7`, `2 + (-2) = 0`, `-1 + (-5) = -6`. `-2 7 0 -6` ka sabse achha stretch `7` hai.
- **Rows 3 se 3.** Akeli row 3: `1 3 -2 -5`. Sabse achha stretch `1 + 3 = 4` hai.

3-row map me block ki rows chunne ke sirf 6 tareeke hain, aur humne har ek dekh liya. `3, 3, 6, 6, 7, 4` me sabse bada **7** hai, yahi jawab.

Observations:

- **Rows fix hote hi block ek stretch hai.** Rows `r1..r2` fix hon to block sirf apne columns se tay hota hai, aur uska total column totals `col[c1] + ... + col[c2]` ka jod hai, jahan `col[j] = a[r1][j] + ... + a[r2][j]`.
- **To har row jodi ek 1-row problem hai.** Aur 1 row ka sabse achha stretch theek wahi hai jo Kadane 1 pass me dhoondhta hai.
- **Column totals har baar 1 row se badhte hain.** Rows `r1..r2` se rows `r1..r2 + 1` par jaana har `col[j]` me row `r2 + 1` jodta hai. Hum unhe kabhi shuru se dobara nahi banaate.
- **Row jodiyon ki ginti chhoti hai.** `n ≤ 100` ke saath zyada se zyada `100 · 101 / 2 = 5050` jodiyan hain.
- **Best negative ho sakta hai.** Example 2 kehta hai ki best har mumkin total se neeche shuru hona chahiye, 0 par nahi.

**Pehle ek galat raasta.** Kadane aksar aise likha jaata hai: "running total rakho; agar wo 0 se neeche gire to use 0 kar do; jawab sabse bada dekha gaya running total hai", best ko 0 se shuru karke. Example 2 par har column total negative hai, har running total turant 0 ho jaata hai, aur program `0` print karta hai. **Lekin ye galat jawab hai!** Jawab `-2` hai. 0 print karne ka matlab hai "khaali block todo", aur statement ise mana karta hai. **Seekh: jab jawab me kam se kam 1 element hona hi chahiye, to best ko sabse chhoti value (`LLONG_MIN`, `Long.MIN_VALUE`) se shuru karo, aur har stretch me kam se kam 1 element rehne do.** Step ka surakshit roop hai "jab ab tak ka run positive nahi hai to `col[j]` se naya shuru karo, warna badhao": `cur = (cur > 0) ? cur + col[j] : col[j]`.

**Doosra galat raasta.** Koi sochta hai: "block ya to 1 row ka hai, ya saari rows lena aasan hai". To wo har row par akele Kadane chalata hai, aur ek baar saari `n` rows ke column totals par. Example 1 par akeli rows `3`, `6`, `4` deti hain aur saari 3 rows `6`, to program `6` print karta hai. **Lekin ye galat jawab hai!** Jawab `7` hai, rows 2 se 3 se. **Seekh: block ki rows koi bhi range `r1..r2` ho sakti hain, sirf do chhor nahi. Saari `n(n + 1)/2` row ranges aazmaani padengi, aur chaal ye hai ki har ek sasti pade.**

### Brute force

Sabse seedha sahi idea: har block aazmao. `r1 ≤ r2` aur `c1 ≤ c2` chuno, plots jodo, sabse bada rakho.

Block ko cell-cell jodna `n · m` steps tak leta hai, jo bahut zyada dheema hai. Pichhle chapter ki 2D prefix table har block ko O(1) bana deti hai: `P[i][j]` rows `1..i` aur columns `1..j` ka total hai, row 0 aur column 0 zeros se bhare. Tab

```
block(r1, c1, r2, c2) = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]
```

aur brute force 4 loops hai:

```
best = smallest value
for r1 = 1..n:
  for r2 = r1..n:
    for c1 = 1..m:
      for c2 = c1..m:
        best = max(best, block(r1, c1, r2, c2))
print best
```

Ye saaf taur par sahi hai: ye har block ko ek baar dekhta hai. Chhote maps ke liye ye achha checker hai.

Ye kitna dheema hai? `n = 100` ke liye row jodiyon ki ginti `n(n + 1)/2 = 5050` hai. `m = 2000` ke liye column jodiyon ki ginti `m(m + 1)/2 = 2,001,000` hai. Har row jodi aur column jodi ka mel ek block hai, to ye lagbhag `5050 · 2 · 10^6 ≈ 10^10` blocks hain. Har block par 4 lookups aur ek second me ek arab seedhe steps ke hisaab se bhi ye 10 seconds se zyada hai. Hamare sabse bade tests par C++ version 1 second ki limit ke saamne lagbhag 7 seconds chalta hai.

Barbaadi kahan hai? Ek jaisi rows `r1..r2` wale saare blocks dekho. Brute force unke liye saari `2 · 10^6` column jodiyan aazmata hai. Par hum pehle se jaante hain ki rows fix hone par sabse achhi column range ek 1-row best-stretch sawaal hai, aur Kadane uska jawab `m = 2000` steps me deta hai, `2 · 10^6` me nahi.

### Optimal

Har row jodi ke liye ek baar Kadane chalao, aur us jodi ke column totals pichhli jodi se O(m) me banao.

**Step 1: top row fix karo.** Har `top` ke liye 1 se `n` tak, `m` zeros ka ek naya array `col` shuru karo.

**Step 2: bottom row neeche le jao.** Har `bot` ke liye `top` se `n` tak, row `bot` ko column totals me jodo: har column `j` ke liye `col[j] += a[bot][j]`. Ab `col[j] = a[top][j] + ... + a[bot][j]`.

**Step 3: `col` par Kadane.** Rows `top..bot` wala har block `col` ka ek stretch hai. Sabse achha stretch 1 pass me dhoondho:

```
cur = 0, here = smallest value
for j = 1..m:
    cur = (cur > 0) ? cur + col[j] : col[j]   // extend, or start fresh at column j
    here = max(here, cur)
```

`cur` us stretch ka sabse achha total hai jo theek column `j` par khatam hota hai. Agar `j - 1` par khatam hone wale sabse achhe stretch ka total positive hai, to wo madad karta hai, isliye hum use badhaate hain. Agar uska total 0 ya negative hai, to wo sirf nuksaan kar sakta hai, isliye hum `j` se naya shuru karte hain. `here` in sab me sabse achha hai.

**Step 4: best rakho.** `best = max(best, here)`, `best` ko sabse chhoti value se shuru karke.

Chalo ise Example 1 par ek table ki tarah chalate hain. Har line rows ki 1 jodi hai, uske column totals, aur Kadane kya dhoondhta hai.

| rows | col | Kadane | ab tak best |
|---|---|---|---|
| 1 se 1 | 2 -1 -4 3 | 3 | 3 |
| 1 se 2 | -1 3 -2 2 | 3 | 3 |
| 1 se 3 | 0 6 -4 -3 | 6 | 6 |
| 2 se 2 | -3 4 2 -1 | 6 | 6 |
| 2 se 3 | -2 7 0 -6 | 7 | 7 |
| 3 se 3 | 1 3 -2 -5 | 4 | 7 |

Ye haath wale run se milta hai, aur jawab 7 hai. Line "1 se 3" dekho: pehla column total `0` hai. Kadane wahan `cur = 0` rakhta hai, aur column 2 par ab tak ka run positive nahi hai, to wo `6` se naya shuru karta hai. Naya shuru karna ya 0 ke run ko badhana ek hi total deta hai; niyam "sirf `cur > 0` par badhao" bas saaf-suthra chunav hai.

Ab Example 2, `-5 -2 -8` ke neeche `-3 -6 -4`. Rows 1 se 1 par Kadane `-2` deta hai: `cur` `-5` hai, phir `-2` se naya shuru, phir `-8` se naya shuru, aur inme sabse achha `-2` hai. Rows 1 se 2 ke column totals `-8 -8 -12` hain, Kadane `-8`. Rows 2 se 2 `-3` dete hain. Sabse achha `-2` hai. Kyunki `here` aur `best` sabse chhoti value se shuru hote hain, negative jawab bina kisi special case ke sahi nikalta hai.

**Ye sahi kyun hai?** Har block ki koi upar ki row `r1` aur koi neeche ki row `r2` hai. Jab loops `top = r1` aur `bot = r2` par pahunchte hain, `col` me theek un rows ke column totals hain, aur block ka total `col[c1] + ... + col[c2]` hai. Kadane `col` ke kisi bhi stretch ka sabse bada total lautata hai, to wo kam se kam is block ka total lautata hai. Aur Kadane jo bhi lautata hai wo ek asli block ka total hai, rows `top..bot` kuch columns ke saath. To kabhi bhi lautaayi gayi sabse badi value sabse bada block total hai.

**Complexity ke dabbe.** Brute force O(n² · m²) hai. Bachat kahan ho sakti hai? Sorting kuch nahi deti: block ko padosi rows aur columns apni jagah par chahiye. Binary search ko kuch monotone chahiye, aur block totals monotone nahi hain. Hamare paas andar chhupi ek 1-row problem hai, aur 1 row ka sabse achha tareeka ek akela O(m) pass hai. To plan hai "O(n²) row jodiyan guna O(m) har jodi" = O(n² · m). `n = 100` aur `m = 2000` ke liye ye column updates ke liye `5050 · 2000 ≈ 10^7` steps hain aur utne hi Kadane ke liye, brute force se lagbhag 1000 guna kam.

**Kaunsi taraf fix karein?** Humne 2 rows fix ki aur columns ke saath Kadane chalaya. Hum 2 columns fix karke rows ke neeche Kadane bhi chala sakte the: yahan uska kharcha `m(m + 1)/2 · n ≈ 2 · 10^8` steps hai, 20 guna zyada. **Hamesha chhoti taraf ki jodi fix karo.** Agar koi problem `n` ko lambi taraf hone de, to pehle rows aur columns ki bhoomika badal do (map ko dimaag me, ya memory me, transpose kar lo).

> **Note:** Rows `top..bot` aur columns par Kadane hi ek akela kram nahi hai. Koi bhi kram jo har row jodi ko sahi column totals ke saath ek baar dekhe, kaam karta hai. Par "`top` fix, `bot` badhao" wahi kram hai jisme har naya `col` sirf O(m) ka padta hai: 1 row judi, kuch hataya nahi.

**C++.**

```cpp
long long bestRun(const vector<long long>& col) {
    long long cur = 0, here = LLONG_MIN;
    for (size_t j = 0; j < col.size(); j++) {
        cur = (cur > 0) ? cur + col[j] : col[j];
        here = std::max(here, cur);
    }
    return here;
}
// in main, after reading a[n][m]:
long long best = LLONG_MIN;
for (int top = 0; top < n; top++) {
    vector<long long> col(m, 0);
    for (int bot = top; bot < n; bot++) {
        for (int j = 0; j < m; j++) col[j] += a[bot][j];
        long long here = bestRun(col);
        if (here > best) best = here;
    }
}
```

Code 0-based hai: statement ki row 1 `a[0]` hai. Har `top` ke liye `col` zeros ka naya vector hai, to purani top row ke totals andar nahi rehte. `LLONG_MIN` `<climits>` se aata hai (`<bits/stdc++.h>` ise include karta hai), aur `std::max` hamare apne kisi naam se takraata nahi.

**Java.**

```java
static long bestRun(long[] col) {
    long cur = 0, here = Long.MIN_VALUE;
    for (int j = 0; j < col.length; j++) {
        cur = (cur > 0) ? cur + col[j] : col[j];
        here = Math.max(here, cur);
    }
    return here;
}
// in main, after reading a[n][m]:
long best = Long.MIN_VALUE;
for (int top = 0; top < n; top++) {
    long[] col = new long[m];
    for (int bot = top; bot < n; bot++) {
        for (int j = 0; j < m; j++) col[j] += a[bot][j];
        long here = bestRun(col);
        if (here > best) best = here;
    }
}
```

`new long[m]` zeros se bhara shuru hota hai, to har top row ko saaf column totals milte hain. Map khud bhi `long[][]` hai, to `col[j] += a[bot][j]` kabhi `int` aur `long` nahi milaata. Java me `int` overflow crash nahi karta: wo ghoom jaata hai aur chupchaap galat number print karta hai, isliye type shuru se sahi hona chahiye.

## Code likho

Agar upar ki table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya har naye `top` ke liye `col` zeros par reset hota hai, har `bot` ke liye nahi?
- Kya har `bot` theek 1 row, row `bot`, `col` me jodta hai?
- Kya Kadane `here` ko sabse chhoti value se shuru karta hai aur kam se kam 1 column leta hai?
- Kya step "`cur > 0` par badhao, warna `col[j]` se naya shuru" hai?
- Kya `best` sabse chhoti value se shuru hota hai, 0 se nahi, aur har jodi ke baad update hota hai?
- Kya map, `col`, `cur`, `here` aur `best` sab 64-bit hain?
- Kya loops rows ki jodi (chhoti taraf, `n ≤ 100`) fix karte hain aur columns ke saath Kadane chalate hain?

**Input ke size ke baare me.** Sabse bade map me `2 · 10^5` plots hain, hamare tests me lagbhag 900 KB input. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`). Output ek akela number hai, to print karna koi chinta nahi.

**Python ke baare me.** Lagbhag `10^7` Kadane steps ek seedhe Python loop ke liye bahut hain: 2 nested `for` loops me likhne par ye kai seconds leta hai. Python reference wahi idea rakhta hai par andar ke loops built-in functions se karwata hai: `map(add, col, a[bot])` ek row ko column totals me jodta hai, aur `accumulate` ek chhote `lambda` ke saath Kadane step chalata hai jo badhata hai ya naya shuru karta hai. Un running totals ka `max` Kadane ka jawab hai. Ye sabse bade test par lagbhag 1.2 seconds me chalta hai.

**Brute force ke saamne test karo.** Ispar bharosa karne ka sabse tez tareeka stress test hai: `n, m ≤ 6` wale random maps, values `-9..9` me, tez hal 4-loop brute force ke saamne, pehle farak par ruko. Ye "best = 0" wala bug tabhi pakad leta hai jab koi map poora negative ho (aise maps banane wala ek mode jodo), aur "sirf akeli rows ya poori height" wala bug kuch hi koshishon me, kyunki kai chhote maps ka sabse achha block beech ki rows me hota hai. Ye `int` overflow nahi pakdega, kyunki chhoti values chhote totals deti hain; uske liye jaan-boojh kar `10^9` ke paas ke plots wala test chahiye, isliye hidden tests me wo hain.

[[code-tabs]]

C++ aur Java code step-dar-step milte hain: map padho, phir har top row ke liye column totals har baar 1 row jodkar banao aur un par Kadane chalao. C version andar ke 2 loops ko 1 me mila deta hai: wo row ko `col[j]` me jodta hai aur usi pass me `col[j]` par Kadane step karta hai, jisse columns par doosra chakkar bachta hai. JavaScript `col` ko `Float64Array` me rakhta hai: har total size me `2 · 10^14` se neeche hai, `2^53` se bahut kam, to ek seedha Number use theek-theek rakhta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum rows ki har jodi ke column totals, us jodi ke liye Kadane ka jawab, aur ab tak ka best dekhte hain.

[[visual:tea-block-dry-run]]

6 row jodiyan `3, 3, 6, 6, 7, 4` deti hain. Best 3 baar update hota hai, `3`, phir `6`, phir `7`, aur `7` print hota hai.

**Time complexity:** `n(n + 1)/2` row jodiyan, aur har ek ke liye O(m) kaam (1 row `col` me judi, 1 Kadane pass), to kul O(n² · m). `n = 100` aur `m = 2000` ke liye ye lagbhag `10^7` steps hain, brute force ke lagbhag `10^10` ke saamne.

**Space complexity:** map rakhne ke liye O(n · m), aur `col` ke liye O(m).

Dilchasp observations:

- **Ek 2D problem kai 1D problems ban gayi.** 2 rows fix karne se un rows wala har block column totals ki 1 row ka stretch ban jaata hai. Ye "2 seemaayein fix karo, dabao, 1D hal karo" wali chaal kai grid problems me laut kar aati hai.
- **Kadane ka niyam nahi badla.** Run positive ho tab tak badhao, warna naya shuru karo, aur best ko kabhi 0 se shuru mat karo. Ye plots ki jagah column totals par chalta hai, bas itna hi.
- **Column totals khud running totals hain.** `bot` ko 1 badhana 1 row jodta hai, bilkul jaise prefix sum 1 element jodta hai. Pichhle chapter ka idea aur is chapter ka idea saath kaam karte hain.
- **Chhoti taraf speed tay karti hai.** 2 rows fix karna `n² · m / 2` ka padta hai; 2 columns fix karna `m² · n / 2` ka padta. 100 × 2000 ki patti me ye 20 ka farak hai.
- **Barabari se farak nahi padta.** Kai blocks ka sabse achha total ek ho sakta hai, jaise Sample 1 me. Sirf total print hota hai, to koi tie niyam nahi chahiye.

Humne kaise test kiya:

- 2D prefix table wale 4-loop brute force ne har chhota map check kiya.
- Aise maps jahan har plot negative hai, aur har plot `-10^9` hai, 0 se shuru best ko pakadte hain.
- Aise maps jinme ek achha block lagaaya gaya hai jo kam se kam 2 rows ooncha hai aur upar aur neeche ki rows chhodta hai, "sirf akeli rows" aur "sirf poori height" ko pakadte hain.
- 1 mazboot row aur kahin aur usse mazboot 2-row block wala map bhi akeli row wale idea ko pakadta hai.
- `10^9` ke paas ke plots, aur ek map jahan har plot `10^9` hai (jawab `7 · 10^13` hai), `int` total ko pakadte hain.
- 1 row, 1 column aur 1 plot ke maps sabse chhoti shakalein check karte hain.
- 100 × 2000 ke maps O(n² · m²) brute force ko pakadte hain: wo lagbhag 7 seconds chalta hai.

Aam galtiyan:

- Best ko 0 se shuru karna, ya run ko 0 par reset karke kabhi negative stretch na lena.
- Sirf 1 row ke blocks, ya sirf saari rows ke blocks aazmana.
- Nayi top row ke liye `col` reset karna bhoolna, to purani rows totals me reh jaati hain.
- Har bottom row ke liye `col` reset karna, to block hamesha bas 1 row ka hota hai.
- Totals ko `int` me rakhna.
- Lambi taraf fix karna: 2 columns aur 100 rows ke neeche Kadane yahan 20 guna dheema hai.

Is chapter ki judi problems: `repeated-tape-best-sum` (kai baar dohraaye gaye pattern par Kadane), `circular-ring-best-sum` (sabse achha stretch jab row ghoom kar judi ho), aur `two-disjoint-best-stretches` (1 ki jagah 2 stretches). Pehle ki problem `best-square-plot` ek fixed size ka sabse achha square poochhti hai, jiska jawab 2D prefix table seedhe deti hai.

Interview follow-ups:

- **Kya tum block bhi print kar sakte ho?** Kadane me track karo ki current run kahan shuru hua (har baar naya shuru karne par wo `j` par aa jaata hai) aur `here` kahan set hua. Jab `best` sudhre, `top`, `bot`, wo shuru ka column aur wo ant ka column rakh lo.
- **Agar `n` aur `m` dono 2000 tak ho sakein to?** Tab O(n² · m) lagbhag `4 · 10^9` steps hai, 1 second ke liye bahut dheema. General problem ke liye koi seedha tareeka isse bahut behtar nahi karta; interview me ye saaf kaho aur poochho ki kya values ki koi khaas shakal hai (jaise saari positive, jahan poora map turant jeet jaata hai).
- **Agar block square hi hona chahiye to?** Tab bhujaayein aapas me bandh jaati hain. 2D prefix table use karo aur har top-left kone ko har size ke saath aazmao, ya fixed size `k` ke liye har `k × k` square O(1) me.
- **Agar map baayen se daayen ghoom kar juda ho, pahaadi ke chaaron taraf ek patti ki tarah?** Pehle ki tarah rows fix karo, aur `col` par Kadane ka circular version chalao: seedhe stretch aur total minus sabse bure stretch me se behtar.
- **Agar total kisi limit `K` se zyada nahi hona chahiye to?** Tab Kadane kaam nahi karta, kyunki "positive ho tab tak badhao" limit ko nazarandaaz karta hai. Har row jodi ke liye `col` ke prefix sums lo aur har prefix ke liye sorted set se sabse chhota pichhla prefix dhoondho jo kam se kam `prefix - K` ho. Ye O(n² · m log m) hai.

**Revision card:** `top` fix, `bot` badhao, row `bot` ko `col` me jodo; `col` par Kadane, `here` aur `best` sabse chhoti value se; chhoti taraf fix karke O(n² · m); 64-bit totals; kabhi 0 se shuru nahi, kabhi sirf 1 row ya saari rows nahi.

**Jab grid ka sawaal sabse achha rectangle maange, uski 2 seemaayein fix karo, baaki ko 1 row me dabao, aur jo 1-row auzaar tum pehle se jaante ho wahi kaam karta hai.**
