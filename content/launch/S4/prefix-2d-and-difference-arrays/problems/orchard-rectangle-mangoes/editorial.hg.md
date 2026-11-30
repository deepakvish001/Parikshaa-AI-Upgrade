## Samasya

**`n × m` aam ke pedon ka ek grid diya hai, har ped par `a[i][j]` aam. `q` sawaalon ka jawab do. Har sawaal ek block ko uske top-left ped `(r1, c1)` aur bottom-right ped `(r2, c2)` se batata hai, aur us block ke kul aam poochta hai.**

```
Input:
3 4 3
2 0 5 1
3 4 1 2
6 1 0 3
1 1 3 4
2 2 3 3
1 3 2 4

Output:
28
6
9
```

Pehla block poora baag hai: `8 + 10 + 10 = 28`. Doosra block rows 2 se 3 aur columns 2 se 3 hai, 4 ped `4, 1, 1, 0`, jo 6 banate hain. Teesra block rows 1 se 2 aur columns 3 se 4 hai, ped `5, 1, 1, 2`, jo 9 banate hain.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki block kya hai aur hum kya print karte hain.

Block pedon ka ek **rectangle** hai. Usme har wo ped hai jiski row `r1` aur `r2` ke beech hai aur jiska column `c1` aur `c2` ke beech hai, **dono sire shaamil**. To block `2 2 3 3` me `2` rows aur `2` columns hain, kul 4 ped. `3 1 3 1` jaise block me `r1 = r2` aur `c1 = c2` hai: wo ek akela ped hai.

Rows 1 se gini jaati hain, upar se neeche, aur columns 1 se, baayen se daayen. Jodi ka pehla number hamesha **row** hai, doosra **column**. Jab `n` aur `m` alag hon, inhe mila dena galat block deta hai ya grid ke bahar padhta hai, isliye hum har jagah kram `(row, column)` rakhte hain.

Ye chapter ka **blank-file problem** hai: starter me sirf khaali `main` hai. Sab kuch tum likhoge, input padhna bhi. Input ke 3 hisse hain, isi kram me:

```
n m q            <- 1 line
a[1][1] ... a[1][m]   <- n lines, one row of the orchard each
...
r1 c1 r2 c2      <- q lines, one block each
```

Output `q` lines hai, har block ka ek total, sawaalon ke kram me.

Hal ka dhaancha, use jaanne se pehle hi:

```
read the grid -> prepare something once -> for each block: total in O(1) -> print it
```

> **Note:** Jab blank file se likho, to pehle input padhna likho aur ek chhote case par jo padha wo print karke dekho. Uske baad hi logic jodo. Galat padhna (rows aur columns ulte, ek line chhoot gayi) bilkul galat formula jaisa dikhta hai, aur akele me use dhoondhna kahin aasaan hai.

### Input ke baare me sawaal

- Grid kitna bada hai? **`1000 × 1000` tak, yaani 10^6 ped tak.**
- Kitne vyapaari? **2 · 10^5 tak.**
- 1 ped par kitne aam? **0 se 10^9 tak.** Kabhi negative nahi.
- Kya block hamesha grid ke andar hai, `r1 ≤ r2` aur `c1 ≤ c2` ke saath? **Haan.** Hume kabhi check ya swap nahi karna.
- Total kitna bada ho sakta hai? **`10^6 · 10^9 = 10^15` tak.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`. 10^9 ke 3 ped bhi `3 · 10^9` banate hain, jo ek `int` (lagbhag `2.1 · 10^9`) se zyada hai.

### Output ke baare me sawaal

- Kya total 0 ho sakta hai? **Haan,** jab block ke har ped ne kuch nahi diya.
- Kya jawab hamesha hai? **Haan.** Block me hamesha kam se kam 1 ped hota hai.
- Kya hum sawaalon ke kram me print karte hain? **Haan,** har vyapaari ki 1 line.

Har chhota jawab code badalta hai: 64-bit type, 1-based rows, row aur column ka kram, aur kai blocks ke liye tez hone ki zaroorat.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se karte hain.

**Example 1:** upar wala 3 × 4 baag, blocks `1 1 3 4`, `2 2 3 3` aur `1 3 2 4` ke saath → `28, 6, 9`.

**Kyun ye example?** Isme ek block poora grid hai, ek block beech me hai jo na pehli row chhoota hai na pehla column, aur ek block row 1 se shuru hota hai. Ye wo 3 tarah ke blocks hain jo formula ko sambhaalne hain, aur beech wala wahi hai jahan chhoota hua term pakda jaata hai.

**Example 2:** 2 × 2 baag jisme har ped par `1000000000` aam, blocks `1 1 2 2` aur `2 1 2 2` → `4000000000, 2000000000`.

**Kyun ye example?** Ye chhota hai, par iska pehla jawab, `4 · 10^9`, 32-bit `int` me nahi samaata. `int` table wala program yahan ek ajeeb negative number print karta hai.

**Example 3:** 4 × 3 baag (`1 2 3`, `4 5 6`, `7 8 9`, `1 1 1`), blocks `2 2 4 3` aur `3 1 3 1` → `30, 7`.

**Kyun ye example?** `n` aur `m` alag hain, to ulte rows aur columns galat block dete hain. Doosra block ek akela ped hai, sabse chhota block jo ho sakta hai.

Chalo index 0 se Example 1 par, beech wale block `2 2 3 3` ke saath, haath se jodte hain. Row 2, columns 2 se 3: `4 + 1 = 5`. Row 3, columns 2 se 3: `1 + 0 = 1`. Total `6`. Ek 2 × 2 block ke liye 4 jod lage. Poore grid me 12 lage.

Observations:

- **Block ko haath se jodne ki keemat uska area hai.** `h` rows aur `w` columns ke block ko `h · w` jod chahiye.
- **Blocks bahut overlap karte hain.** Alag vyapaari baar baar unhi pedon ke baare me poochte hain.
- **1D me prefix sum ne kisi bhi range ko 1 ghataav bana diya tha.** Hume rectangle ke liye wahi chahiye.
- **Har block "top-left kone se grid" hai jisme se tukde kaate gaye.** Yahi soch formula deti hai.

### Brute force

Seedha tareeka har block ke har ped par chalta hai.

```
for each block (r1, c1, r2, c2):
    total = 0
    for i = r1 to r2:
        for j = c1 to c2:
            total = total + a[i][j]
    print total
```

Ye saaf taur par sahi hai: ye block ke theek wahi ped jodta hai, har ek ek baar.

Ye kitna dheema hai? Ek block poora grid ho sakta hai, `10^6` ped. `2 · 10^5` vyapaariyon ke saath ye `2 · 10^5 · 10^6 = 2 · 10^11` jod hai. Tez C++ bhi ek second me lagbhag `10^9` simple kadam karta hai, to isme minute lagenge, aur limit 1 second hai. Hamare tests me ek `500 × 500` baag hai `3.2 · 10^4` poore-grid blocks ke saath: `8 · 10^9` jod, aur C++ ka brute force wahan time se bahar ho jaata hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Jab problem me kai queries hon, to guna karo: (1 query ki keemat) × (queries ki ginti). Yahan ek sasta dikhne wala double loop `2 · 10^11` ban jaata hai. Ilaaj lagbhag hamesha yahi hai: "kaam ek baar karo, phir har query ka jawab tez do".

### Optimal

1D me `pre[i]` pehle `i` items ka jod rakhta tha, aur range `pre[r] - pre[l - 1]` thi. Chalo iska 2D roop banate hain. Define karo

```
P[i][j] = the mangoes in rows 1..i and columns 1..j
```

To `P[i][j]` top-left kone `(1, 1)` se `(i, j)` tak ka block hai. Row 0 aur column 0 zero ka border hain: `P[0][j] = 0` aur `P[i][0] = 0`, kyunki bina rows ya bina columns ka block khaali hai.

**`P` kaise bharein?** `(i, j)` par khatam hone wala kona-block lo. Wo ped `a[i][j]` hai, plus uske upar ka block, `P[i - 1][j]`, plus uske baayen ka block, `P[i][j - 1]`. Par ye 2 blocks overlap karte hain: dono me block `P[i - 1][j - 1]` hai. Wo hissa humne do baar joda, to use ek baar ghataate hain:

```
P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]
```

Hum row dar row, baayen se daayen bharte hain, to jo 3 cells chahiye wo hamesha taiyaar hote hain.

**Block ka jawab kaise dein?** Bade kona-block `P[r2][c2]` se shuru karo. Usme hamara block hai, par uske upar aur baayen ke extra ped bhi.

- Upar ki patti kaato: rows `1..r1 - 1`, columns `1..c2`. Wo `P[r1 - 1][c2]` hai.
- Baayen ki patti kaato: rows `1..r2`, columns `1..c1 - 1`. Wo `P[r2][c1 - 1]` hai.
- Top-left kona, rows `1..r1 - 1` aur columns `1..c1 - 1`, **dono** pattiyon me tha, to humne use do baar kaata. Use ek baar waapas jodo: `P[r1 - 1][c1 - 1]`.

```
block = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]
```

Ye **inclusion-exclusion** hai: poora jodo, hisse ghataao, jo do baar ghata use waapas jodo.

Chalo Example 1 ke liye `P` bharte hain. Grid aur uski table (row 0 aur column 0 zero ka border hain):

```
a:            P:
               0   0   0   0   0
2 0 5 1        0   2   2   7   8
3 4 1 2        0   5   9  15  18
6 1 0 3        0  11  16  22  28
```

Ek cell jaancho: `P[2][3] = a[2][3] + P[1][3] + P[2][2] - P[1][2] = 1 + 7 + 9 - 2 = 15`. Haath se, rows 1 se 2 aur columns 1 se 3 `2 + 0 + 5 + 3 + 4 + 1 = 15` hain. Mel khaata hai.

Ab 3 blocks:

- `1 1 3 4`: `P[3][4] - P[0][4] - P[3][0] + P[0][0] = 28 - 0 - 0 + 0 = 28`.
- `2 2 3 3`: `P[3][3] - P[1][3] - P[3][1] + P[1][1] = 22 - 7 - 11 + 2 = 6`.
- `1 3 2 4`: `P[2][4] - P[0][4] - P[2][2] + P[0][2] = 18 - 0 - 9 + 0 = 9`.

Haath wale jawab hi. Dekho kaise zero border pehle block ko bina kisi special case ke chala deta hai: `r1 = 1` ka matlab hai hum "row 0" kaat rahe hain, jo khaali hai.

**Ye sahi kyun hai?** Bharne ke niyam se, `P[i][j]` theek kona-block `(1, 1)..(i, j)` ka jod hai; har kadam naya ped jodta hai aur overlap ko ek baar ginta hai. Query me, block ke andar ka ped `P[r2][c2]` me ek baar gina jaata hai aur kisi kaat me nahi. Block ke upar par baayen nahi wala ped `P[r2][c2]` aur `P[r1 - 1][c2]` me hai: `1 - 1 = 0`. Block ke baayen par upar nahi wala ped `P[r2][c2]` aur `P[r2][c1 - 1]` me hai: `1 - 1 = 0`. Top-left kone ka ped sabhi 4 me hai: `1 - 1 - 1 + 1 = 0`. To sirf block ke ped bachte hain.

Ab lalchaane wale galat mod.

Pehla hai **waapas jodna bhoolna**. Tum upar ki patti aur baayen ki patti ghataate ho, aur ruk jaate ho. Example 1 ke pehle block par ye phir bhi 28 print karta hai, kyunki kona khaali row 0 hai. Teesre block par bhi isi wajah se 9 print karta hai. **Par ye galat jawab deta hai!** `2 2 3 3` par ye 6 ki jagah `22 - 7 - 11 = 4` print karta hai: 2 aam wala kone ka ped do baar kata. Seekh: aisa block test karo jo **na** pehli row chhoota ho **na** pehla column. Row 1 ya column 1 se shuru hone wala har block is bug ko chhupa leta hai.

Doosra galat mod hai **`int` table**. Har ginti `int` me samaati hai, to `int P[1001][1001]` theek lagta hai. Example 2 par `P[2][2]` `4 · 10^9` hai, aur `int` ghoom kar `-294967296` ban jaata hai. Java me ye ghoomna chupchaap hota hai; program bas galat number print karta hai. C++ me ye undefined behaviour hai. Table 64-bit honi chahiye, aur Java me jod `long` me hone chahiye, to har ginti `nextLong()` se padho ya pehle `long` me rakho.

Teesra hai **off-by-one**: `P[r1 - 1][c2]` ki jagah `P[r1][c2]` likhna. Ye row `r1` ko bhi kaat deta hai, jo block ka hissa hai. Shabdon me bolo: "upar ki patti row `r1` se **pehle** ka sab kuch hai", to wo `r1 - 1` par khatam hoti hai.

> **Note:** 4 terms me se har ek ka matlab hai. `P[r1 - 1][c2]` hai "block ke upar ka sab". `P[r2][c1 - 1]` hai "uske baayen ka sab". `P[r1 - 1][c1 - 1]` hai "kona, upar aur baayen". Agar tum har term ko shabdon me bol sako, to unhe na ulat paoge na khiska paoge.

**C++: `long long` ki `(n + 1) × (m + 1)` table, 1-based.**

```cpp
vector<vector<long long>> P(n + 1, vector<long long>(m + 1, 0));
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++)
        P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
for (int k = 0; k < q; k++) {
    int r1, c1, r2, c2;
    cin >> r1 >> c1 >> r2 >> c2;
    long long total = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];
    cout << total << "\n";
}
```

Kyunki table me `n + 1` rows aur `m + 1` columns hain, `r1 - 1 = 0` aur `c1 - 1 = 0` asli cells hain, zero border. Kuch bhi range se bahar nahi jaata. `2 · 10^5` tak lines print karni hon to `"\n"` use karo, `endl` nahi, jo har line par flush karta hai.

**Java: wahi `long[][]` ke saath.**

```java
long[][] P = new long[n + 1][m + 1];
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++)
        P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
StringBuilder out = new StringBuilder();
for (int k = 0; k < q; k++) {
    int r1 = in.nextInt(), c1 = in.nextInt(), r2 = in.nextInt(), c2 = in.nextInt();
    long total = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];
    out.append(total).append('\n');
}
System.out.print(out);
```

Java me naya `long[][]` 0 se bhara hota hai, to border ke liye extra code nahi chahiye. Jawab `StringBuilder` me jama karo aur ek baar print karo; 2 · 10^5 alag `println` calls dheemi hain.

Kyunki tum blank file se shuru karte ho, input padhna bhi maayne rakhta hai. Input me `10^6` numbers ho sakte hain. C++ me `ios::sync_with_stdio(false); cin.tie(nullptr);` `cin` ko kaafi tez bana deta hai. Java me itne input ke liye `Scanner` bahut dheema hai; `BufferedReader` ke saath `StringTokenizer` use karo, jaise hamara `In` reader karta hai. Python me sab ek saath `sys.stdin.buffer.read().split()` se padho aur ek index se tokens par chalo.

## Code likho

Agar formula saaf hai, to code chhota hai. Pehle sanity checks:

- Kya input padhna `n m q`, phir `m` numbers ki `n` rows, phir 4 ki `q` lines leta hai?
- Kya `P` 64-bit hai, `n + 1` rows aur `m + 1` columns ke saath, aur row 0 aur column 0 poore 0?
- Kya bharna sabhi 4 terms use karta hai, `- P[i - 1][j - 1]` ke saath?
- Kya query `r1 - 1` aur `c1 - 1` use karti hai, aur aakhir me `+ P[r1 - 1][c1 - 1]`?
- Kya pehla index hamesha row aur doosra column hai?
- Kya output jama karke ek baar print hota hai?

[[code-tabs]]

Sabhi 5 programs table 1 pass me banaate hain aur har block ka jawab 4 lookups se dete hain. C++, Java aur C 64-bit integers use karte hain. JavaScript numbers `2^53` tak, lagbhag `9 · 10^15`, exact hain, to `10^15` tak ke totals safe hain; JavaScript program `P` ko `(n + 1) · (m + 1)` cells ke ek flat `Float64Array` me rakhta hai, jahan `P[i][j]` `i · (m + 1) + j` par baithta hai. C program ko `a` ki zaroorat hi nahi: wo har ginti padh kar seedhe `P[i][j]` me daal deta hai, kyunki bharne ko sirf abhi padha cell chahiye.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur table bharte aur har block ko 4 lookups bante dekhte hain.

[[visual:orchard-dry-run]]

3 rows ke aakhri cells 8, 18 aur 28 hain: upar ki 1, 2 aur 3 rows ke aam. Phir 3 blocks `28 - 0 - 0 + 0`, `22 - 7 - 11 + 2` aur `18 - 0 - 9 + 0` dete hain.

**Time complexity:** O(n · m + q). Table bharna har ped par 1 kadam hai, `10^6` tak, aur har block 4 lookups hai, kul `8 · 10^5` tak. Brute force ke `2 · 10^11` ke saamne ye lagbhag 10^5 guna kam kaam hai.

**Space complexity:** table ke liye O(n · m), 8 bytes ke `10^6` cells, 8 MB. Ye 256 MB se kaafi kam hai. Tum `a` ko rakhna bhi chhod sakte ho, jaise C program karta hai.

Dilchasp observations:

- **2D prefix table "kona-blocks" hai.** Har cell batata hai "top-left kone se yahan tak kitna".
- **Banana aur poochna dono inclusion-exclusion use karte hain.** Bharna 2 blocks jodta hai aur unka overlap ghataata hai; query 2 pattiyan ghataati hai aur unka overlap waapas jodti hai.
- **Zero border special cases hata deta hai.** Row 1 ya column 1 se shuru hone wale block ko koi `if` nahi chahiye.
- **Waapas-jodne wala bug kinaare ke blocks par chhupta hai.** Sirf `r1 > 1` aur `c1 > 1` wala block use dikhata hai.
- **Chhoti ginti bhi bade total bana sakti hai.** 10^9 ki 4 values hi `int` tod deti hain.

Humne kaise test kiya:

- Brute force ne, har block ka har ped jod kar, har chhota test jaancha.
- `r1 > 1` aur `c1 > 1` wale blocks chhoote hue `+ P[r1 - 1][c1 - 1]` ko pakadte hain.
- 10^9 se bhare baag, poore-grid blocks ke saath, `6.25 · 10^13` tak ke totals dete hain aur `int` table pakadte hain.
- Akeli rows, akele columns aur `n` se alag `m` wale grids ulte rows aur columns pakadte hain.
- Aakhri row ya aakhri column chhoone wale blocks jaanchte hain ki table `P[n][m]` tak pahunchti hai.
- `3.2 · 10^4` poore-grid blocks wala `500 × 500` baag har-block loop se `8 · 10^9` jod karwata hai.

Aam galtiyan:

- `+ P[r1 - 1][c1 - 1]` bhoolna.
- `r1 - 1` aur `c1 - 1` ki jagah `P[r1][c2]` ya `P[r2][c1]` use karna.
- `int` table, ya `long` me rakhne se pehle `int` me jod.
- `(n + 1) × (m + 1)` ki jagah `n × m` size ki table, jisse `P[0][...]` range se bahar ho ya border gayab ho.
- Jab `n` aur `m` alag hon, row aur column ulat dena.
- Har line par `endl` ya `println` se print karna aur output par dheema chalna.

Is chapter ke related problems: `hall-seat-count` (wahi table, par `.` aur `#` ke map se khaali seats ginna), `best-square-plot` (wahi block formula, har `k × k` square ki tulna ke liye), aur `updates-then-range-queries` (pehle difference array se grid badlo, phir rectangle sums poochho).

Interview follow-ups:

- **Agar sawaalon ke beech kisi ped ki ginti badle to?** Tab table dobara banani padegi, har badlaav par O(n · m). Kai badlaav aur sawaal mile-jule hon to 2D Fenwick tree dono ke liye O(log n · log m) deta hai, jo course me aage aata hai.
- **Agar saare badlaav pehle aur saare sawaal baad me aayein to?** Badlaavon ke liye 2D difference array use karo, use ek prefix pass se grid banao, phir `P` banao. Yahi `updates-then-range-queries` hai.
- **Agar memory tang ho aur `n · m` bahut bada ho to?** Sawaalon ka jawab offline do, row ke hisaab se sort karke, aur ek waqt me `P` ki sirf ek row rakho, saath me jo totals chahiye.
- **Block me prati ped aam ka average kaise nikaaloge?** `P` se total, `(r2 - r1 + 1) · (c2 - c1 + 1)` pedon se bhaag.
- **3D ka kya, jaise grids ka dher?** Wahi soch: inclusion-exclusion se 8 terms wala `P[i][j][k]`, aur ek box 8 lookups hai.

**Revision card:** `P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]`, border row 0 aur column 0 = 0; block = `P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]`; O(n · m + q), 64-bit.

**Rectangle ek kona-block hai jisse 2 pattiyan kaati gayi aur 1 kona waapas rakha gaya: kona-blocks ek baar banao, aur har sawaal 4 lookups ban jaata hai.**
