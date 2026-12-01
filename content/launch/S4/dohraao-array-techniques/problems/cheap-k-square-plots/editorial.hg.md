## Samasya

**Roz ke plot kirayon `a[i][j]` ka `n × m` grid, square ka size `k` aur budget `S` diye hain. Un `k × k` squares ko gino jo poore grid ke andar hain aur jinka kul kiraya zyada se zyada `S` hai.**

```
Input:
3 4 2 7
2 0 3 1
4 1 0 5
1 2 2 0

Output:
4
```

`2 × 2` ke 6 squares hain. Row 1 me top-left plot wale squares ke kiraye `7, 4, 9` hain aur row 2 wale ke `8, 5, 7`. Jin squares ka kiraya `7, 4, 5, 7` hai wo 7 ke budget ke andar hain, isliye jawab 4 hai. Theek 7 wale 2 squares ginte hain.

## Samasya samjho

Turant code par mat koodo. Ye timed checkpoint hai: statement nahi batata ki kaunsi technique lagani hai, isliye pehla kaam use dhyaan se padhna hai aur uske shabdon ko auzaar ki taraf ishaara karne dena hai.

Key hisse, bold me:

- Input hai **`n` rows aur `m` columns ka grid**, har plot ka 1 kiraya. Kiraye **kabhi negative nahi**, 0 se `10^9` tak.
- Hum **har `k × k` square** dekhte hain jo grid ke andar fit hota hai. Square ka naam uske top-left plot `(r, c)` se hai.
- Top-left row 1 se **`n - k + 1`** tak chalti hai, aur top-left column 1 se **`m - k + 1`** tak. Kul `(n - k + 1) · (m - k + 1)` squares. Off-by-one galtiyan inhi 2 seemaaon me rehti hain.
- Square ka kiraya **uske `k · k` plots ka jod** hai.
- Hum un squares ko ginte hain jinka kiraya **zyada se zyada `S`** hai. "Zyada se zyada" matlab `≤`: jis square ka kiraya theek `S` hai wo ginta hai. Ye zaroori hai.
- Hum **1 number** print karte hain, ek ginti. Squares nahi, sabse sasta nahi.

> **Note:** Interview me comparison likhne se pehle zor se bolo: "zyada se zyada `S`, isliye `total <= S`". "Budget ke andar", "zyada se zyada" aur "se zyada nahi" sab ka matlab `≤` hai; "budget se kam" ya "less than" ka matlab `<`. 1 character un aadhe tests ka faisla karta hai jo theek budget par baithe hain.

Hal ka dhaancha, hal jaane se pehle:

```
read n, m, k, S and the grid -> prepare something -> for every top-left (r, c): get the square's rent fast -> count those <= S -> print
```

Abhi nahi pata ki "square ka kiraya tez kaise nikalein", par input, output aur squares par loop saaf hain.

### Input ke baare me sawaal

- Grid kitna bada? **600 × 600 tak,** yaani `3.6 · 10^5` plots tak.
- `k` kitna bada? **1 se `min(n, m)` tak.** `k = 1` par har square 1 plot hai; `k = n = m` par sirf 1 square hai, poora ground.
- Kya kiraya 0 ho sakta hai? **Haan.** Gate ke paas free plots. Kya negative ho sakta hai? **Nahi.**
- Kiraya kitna bada? **`10^9` tak.** Akela `int` me fit hota hai, par bahut saare jode hue nahi.
- `S` kitna bada? **0 se `10^18` tak.** Ise khud hi, kisi jod se pehle, 64-bit type chahiye.

### Output ke baare me sawaal

- Kitne squares ho sakte hain? Zyada se zyada `600 · 600 = 3.6 · 10^5`, jab `k = 1`. Isliye ginti `int` me fit hoti hai; hum phir bhi 64-bit counter lete hain, isme kuch kharch nahi.
- Kya jawab 0 ho sakta hai? **Haan,** jab har square `S` se zyada ka ho.
- Ek square ka kiraya kitna bada ho sakta hai? Zyada se zyada `k · k · 10^9 ≤ 600 · 600 · 10^9 = 3.6 · 10^14`. **Isko 64 bits chahiye:** C++ me `long long`, Java me `long`. `10^9` ke paas ke kirayon wala `2 × 2` square bhi lagbhag `4 · 10^9` ka hai, jo `int` ki limit `2,147,483,647` se pehle hi paar hai.

Sawaal chhote hain par zaroori: agar `S` chhota hota ya kiraye 1 digit ke hote, to `int` kaafi hota aur neeche ka ek jaal gayab ho jaata. Yahan aisa nahi hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle, ishaare. Chapter array techniques ka dohraao hai, aur statement chhupata hai ki use kaunsi chahiye. Chalo ishaare padhte hain.

- **"`k × k` plots ka square"** aur **"kiraya kirayon ka jod hai"** → har sawaal hai "grid ke ek rectangle ka jod". Rectangle ke jod **2D prefix table** ka ghar hain.
- **"squares gino"**, **saare** → hume bahut se rectangles ke jod chahiye, aur wo bahut overlap karte hain. Padosi squares `k · (k - 1)` plots share karte hain. Share hue plots dobara jodna wahi barbaadi hai jo prefix table hatati hai.
- **"kiraye 0 se `10^9` tak"**, **"`S` `10^18` tak"** → har jagah 64-bit.
- **"zyada se zyada `S`"** → `≤`, `<` nahi.

Sliding window bhi kaam kar sakti hai (rows ki har patti par `k` chaudi column window khiskao), par 2D me wo jhanjhat wali hai. Prefix table kisi bhi rectangle ka jawab 4 lookups me deti hai, aur formula pata ho to galti mushkil hai. Chalo ideas haath se jaanchte hain.

**Example 1:** Sample 1, upar wala `3 × 4` grid, `k = 2` aur `S = 7` → `4`.

**Kyun ye example?** Isme 6 squares hain, haath se jodne layak kam, aur unme se 2 ka kiraya theek budget, 7, hai. Isme free plots (kiraya 0) hain aur top-left plots ki dono rows me squares, isliye jo loop 1 row ya 1 column pehle rukta hai wo jawab ka kuch hissa kho deta hai.

**Example 2:** Sample 2, `2 × 2` grid `0 3 / 0 0`, `k = 1` aur `S = 0` → `3`.

**Kyun ye example?** Ye sabse chhota square size hai. `k = 1` par square 1 plot hai, aur budget 0 par sirf free plots fit hote hain. Ye jaanchta hai ki `k = 1` par top-left range `1..n` aur `1..m` hai, aur kiraya 0 "zyada se zyada 0" hai.

**Example 3:** Sample 3, `2 × 3` grid `5 1 4 / 2 3 6`, `k = 2` aur `S = 10` → `0`.

**Kyun ye example?** Yahan `k = n`, isliye top-left plots ki sirf 1 row hai, aur koi square fit nahi hota: jawab 0 hai. Jo hal kuch print nahi karta, ya ginti 1 se shuru karta hai, wo fail hota hai.

**Example 4:** ek `3 × 3` grid jisme har kiraya `10^9` hai, `k = 2`, `S = 3999999999` → `0`.

**Kyun ye example?** Har square ka kiraya `4 · 10^9` hai, budget se theek 1 upar. 32 bits me `4 · 10^9` ghoom kar `-294967296` ban jaata hai, jo budget se bahut neeche hai, isliye `int` wala hal saare 4 squares gin leta hai. Is example me koi dikhne wali trick nahi; sirf type galat hai.

Haath se chalaane ke liye Example 1 chunte hain: iska jawab na 0 hai na sab kuch, budget par ties hain, aur ye dimaag me rakhne layak chhota hai.

**Seedha idea, pehle square se.** Har top-left plot ke liye uske square ke 4 plots jodo aur 7 se compare karo.

- `(1, 1)`: rows 1 se 2, columns 1 se 2: `2 + 0 + 4 + 1 = 7`. `7 ≤ 7`, ginti 1.
- `(1, 2)`: `0 + 3 + 1 + 0 = 4`. `4 ≤ 7`, ginti 2.
- `(1, 3)`: `3 + 1 + 0 + 5 = 9`. `9 > 7`, nahi.
- `(2, 1)`: `4 + 1 + 1 + 2 = 8`. `8 > 7`, nahi.
- `(2, 2)`: `1 + 0 + 2 + 2 = 5`. `5 ≤ 7`, ginti 3.
- `(2, 3)`: `0 + 5 + 2 + 0 = 7`. `7 ≤ 7`, ginti 4.

Jawab 4 hai. Ye brute force hai, aur ye sahi hai.

Haath se chalaane ke observations:

- **Squares bahut overlap karte hain.** `(1, 1)` aur `(1, 2)` plots `0` aur `1` share karte hain. Bade `k` par padosi squares lagbhag sab kuch share karte hain, phir bhi seedha idea har plot dobara jodta hai.
- **Har square ek rectangle ka jod hai.** Agar kisi bhi rectangle ka jod O(1) me mile, to har square O(1) ka hoga.
- **Ties maayne rakhti hain.** Gine gaye 4 me se 2 squares theek budget par baithe hain.
- **Neeche-right ke squares maayne rakhte hain.** `(2, 3)` aakhri top-left plot hai, `(n - k + 1, m - k + 1)`, aur wo ginta hai.

**Recap.** 3 baatein ab saaf hain: (1) jawab ko har square ka kiraya chahiye, (2) har kiraya ek rectangle ka jod hai, aur (3) rectangles itna overlap karte hain ki plots dobara jodna hi wo kharch hai jise hatana hai. Jo bhi banayein, use 1 rectangle ka jod sasta karna hoga.

**Pehle ek galat raasta.** Budget "jitna kharch kar sakte ho" hai, aur haath `if (total < S)` likh deta hai. Example 1 par ye sirf 4 aur 5 wale squares ginta hai: 2. **Lekin ye galat jawab hai!** Jawab 4 hai. "Zyada se zyada `S`" me `S` shaamil hai. **Seekh: code se pehle statement ke shabdon ko operator me badlo, aur ek case test karo jo theek seema par baitha ho.**

**Doosra galat raasta.** 0-based soch me "squares row `n` se pehle khatam hote hain" ban jaata hai `for r in 1 .. n - k` (`n - k + 1` ke bina). Example 1 par `n = 3`, `m = 4`, `k = 2` ke saath ye sirf `r = 1` aur `c = 1, 2` try karta hai: squares `(1, 1)` aur `(1, 2)`, ginti 2. **Lekin ye galat jawab hai!** Aakhri top-left row `n - k + 1 = 2` hai aur aakhri column `m - k + 1 = 3`. **Seekh: chhote grid par squares haath se gino (yahan 3 ki 2 rows) aur jaancho ki loop ki seemaayein theek utne hi deti hain.**

### Brute force

```
count = 0
for r = 1 .. n - k + 1:
    for c = 1 .. m - k + 1:
        total = 0
        for i = r .. r + k - 1:
            for j = c .. c + k - 1:
                total += a[i][j]
        if total <= S: count += 1
print count
```

Ye saaf taur par sahi hai, aur 64-bit `total` ke saath isme overflow nahi. Ye kitna dheema hai? `(n - k + 1) · (m - k + 1)` squares hain aur har ek `k^2` jod ka hai. `n = m = 600` ke liye ye `k = 300` ke paas sabse bada hai: `301 · 301 · 300 · 300`, lagbhag `8 · 10^9` jod. Hamara C++ version aise tests par 1 second ki limit ke saamne lagbhag 3.5 seconds leta hai. Chhote grids ke liye ye phir bhi achha checker hai.

Barbaadi kahan hai? Square ki rows har us square ke liye dobara judti hain jo unhe share karta hai, aur har row ka tukda plot-dar-plot judta hai.

### Better

Pehle aadhi barbaadi hatao. Har row ka prefix sum banao: `R[i][j] = a[i][1] + ... + a[i][j]`, `R[i][0] = 0` ke saath. Tab square ke andar row `i` ke `k` plots 1 subtraction ke hain, `R[i][c + k - 1] - R[i][c - 1]`, aur square `k^2` jod ki jagah `k` subtractions ka hai.

Ye `(n - k + 1) · (m - k + 1) · k` steps hain. Sabse bura `k` lagbhag `n / 3` hai: `401 · 401 · 200`, lagbhag `3.2 · 10^7`. Yahan ye kaafi tez hai. Par wahi idea ek baar aur, rows ke neeche ki taraf, lagaakar hum har square ko O(1) bana sakte hain, aur wo version likhne me bhi chhota hai.

### Optimal

**Kadam 1: prefix table.** Maan lo `P[i][j]` row 1 se row `i` aur column 1 se column `j` tak ke rectangle ka kiraya hai, `P[0][*] = P[*][0] = 0` ke saath. Ise row-dar-row ek running row total ke saath banaya ja sakta hai:

```
for i = 1 .. n:
    run = 0
    for j = 1 .. m:
        run += a[i][j]              (the rent of row i, columns 1..j)
        P[i][j] = P[i - 1][j] + run (the rows above, plus this row's part)
```

Ye textbook wale roop `P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]` jaisa hi hai; running row total bas subtraction se bachata hai.

**Kadam 2: koi bhi square 4 lookups me.** Maan lo `r2 = r + k - 1` aur `c2 = c + k - 1`, square ka neeche-right plot. Tab

```
rent(r, c) = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1]
```

Ise ek tasveer ki tarah padho. `P[r2][c2]` `(1, 1)` se `(r2, c2)` tak ka poora kone wala rectangle hai. Square ke upar ki patti, `P[r - 1][c2]`, aur uske left ki patti, `P[r2][c - 1]`, ghatao. Upar-left ka block, `P[r - 1][c - 1]`, dono pattiyon ke andar tha, isliye wo do baar ghata: use ek baar waapas jodo. Jo bacha wo theek square hai.

**Kadam 3: gino.** `r` ko 1 se `n - k + 1` tak aur `c` ko 1 se `m - k + 1` tak chalao, aur jo kiraye `≤ S` hain unhe gino.

Chalo Example 1 ke liye `P` banate hain:

| P | j = 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| i = 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 2 | 2 | 5 | 6 |
| 2 | 0 | 6 | 7 | 10 | 16 |
| 3 | 0 | 7 | 10 | 15 | 21 |

Misaal ke liye `P[2][3] = 10` rows 1 se 2 aur columns 1 se 3 ka kiraya hai: `2 + 0 + 3 + 4 + 1 + 0 = 10`. Aur `P[3][4] = 21` poora ground hai.

Ab 6 squares, `k = 2` ke saath:

- `(1, 1)`: `P[2][2] - P[0][2] - P[2][0] + P[0][0] = 7 - 0 - 0 + 0 = 7`. Gina.
- `(1, 2)`: `P[2][3] - P[0][3] - P[2][1] + P[0][1] = 10 - 0 - 6 + 0 = 4`. Gina.
- `(1, 3)`: `P[2][4] - P[0][4] - P[2][2] + P[0][2] = 16 - 0 - 7 + 0 = 9`. Nahi gina.
- `(2, 1)`: `P[3][2] - P[1][2] - P[3][0] + P[1][0] = 10 - 2 - 0 + 0 = 8`. Nahi gina.
- `(2, 2)`: `P[3][3] - P[1][3] - P[3][1] + P[1][1] = 15 - 5 - 7 + 2 = 5`. Gina.
- `(2, 3)`: `P[3][4] - P[1][4] - P[3][2] + P[1][2] = 21 - 6 - 10 + 2 = 7`. Gina.

Kiraye `7, 4, 9, 8, 5, 7` haath wale run se milte hain, aur ginti 4 hai. Row 1 ke squares dekho: unke `P[r - 1][...]` terms row 0 ke hain, saare zero. Zero border hi formula ko ground ke kinaare par bina kisi `if` ke chalaata hai.

> **Note:** `P` ko `(n + 1) × (m + 1)` size ka banao, row 0 aur column 0 zeros se bhare, aur grid ko 1-based rakho. Tab `P[r - 1][...]` aur `P[...][c - 1]` hamesha valid hain, `r = 1` ya `c = 1` par bhi, aur statement ki 1-based rows code se milti hain.

**Ye sahi kyun hai?** `P` ki definition se, formula ke 4 rectangles sab `(1, 1)` se shuru hote hain. Square ke andar ka plot sirf `P[r2][c2]` me hai: `+1` gina. Square ke upar ka plot (rows `< r`, columns `c..c2`) `P[r2][c2]` aur `P[r - 1][c2]` me hai: `+1 - 1 = 0`. Left ka plot (rows `r..r2`, columns `< c`) `P[r2][c2]` aur `P[r2][c - 1]` me hai: `0`. Upar-left ka plot 4 me se har ek me hai: `+1 - 1 - 1 + 1 = 0`. To theek square ke plots jude, har ek ek baar. Ye inclusion-exclusion hai, `pre[r] - pre[l - 1]` ka 2D roop.

**Overflow kaisa dikhta hai.** Example 4 lo, `10^9` ka `3 × 3` grid, `S = 3999999999` ke saath. `P[1][2] = 2 · 10^9` abhi `int` me fit hai, par `P[2][2] = 4 · 10^9` nahi: 32 bits me wo `4 · 10^9 - 2^32 = -294967296` ban jaata hai. Kyunki har term par ghoomna same hai, har square ka 4-lookup total bhi `-294967296` aata hai, jo budget se neeche hai, isliye `int` wala hal 0 ki jagah 4 print karta hai. Kuch crash nahi hota aur koi warning nahi. Isiliye type loops likhne se pehle, limits se chuna jaata hai.

**Kitna kaam hai?** `P` banana har plot par 1 step hai: `n · m`. Ginna har square par 1 step hai: zyada se zyada `n · m`. To kul O(n · m), `600 × 600` ground ke liye lagbhag `7 · 10^5` seedhe steps, `k` kuch bhi ho.

**Complexity ke dabbe.** Brute force sabse bure case me O(n · m · k^2) hai; row-prefix version O(n · m · k). O(n · m) ke liye kya chahiye? Har square O(1) me, jo 2D prefix table deti hai. Sorting ya binary search yahan kuch nahi dete: hume har square dekhna hi hai, aur grid O(n · m) se kam me padh nahi sakte.

**C++.**

```cpp
vector<vector<long long>> P(n + 1, vector<long long>(m + 1, 0));
for (int i = 1; i <= n; i++) {
    long long run = 0;
    for (int j = 1; j <= m; j++) {
        long long x;
        cin >> x;
        run += x;
        P[i][j] = P[i - 1][j] + run;
    }
}
long long count = 0;
for (int r = 1; r <= n - k + 1; r++) {
    for (int c = 1; c <= m - k + 1; c++) {
        int r2 = r + k - 1, c2 = c + k - 1;
        long long total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1];
        count += (total <= S) ? 1 : 0;
    }
}
cout << count << '\n';
```

`P`, `run`, `total` aur `S` sab `long long` hain. Grid khud kabhi store nahi hota: har kiraya padha jaata hai, running row total me juda, aur bhula diya. Loops `n - k + 1` aur `m - k + 1` ke saath `<=` use karte hain.

**Java.**

```java
long[][] P = new long[n + 1][m + 1];
for (int i = 1; i <= n; i++) {
    long run = 0;
    for (int j = 1; j <= m; j++) {
        run += in.nextLong();
        P[i][j] = P[i - 1][j] + run;
    }
}
long count = 0;
for (int r = 1; r <= n - k + 1; r++) {
    for (int c = 1; c <= m - k + 1; c++) {
        int r2 = r + k - 1, c2 = c + k - 1;
        long total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1];
        count += (total <= S) ? 1 : 0;
    }
}
System.out.println(count);
```

`new long[n + 1][m + 1]` zeros se bhara shuru hota hai, isliye row 0 aur column 0 muft me milte hain. Java me `int` overflow crash nahi karta; wo ghoom kar bina warning ek galat number deta hai, isiliye `P` shuru se `long` hona chahiye.

## Code likho

Agar table aur tasveer saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `P` `(n + 1) × (m + 1)` size ka hai, row 0 aur column 0 par 0 ke saath?
- Kya `P` upar ki rows (`P[i - 1][j]`) plus is row ke running total se banta hai?
- Kya `r` `n - k + 1` tak aur `c` `m - k + 1` tak chalte hain, dono shaamil?
- Kya 4 lookups `P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1]` hain, `- 1` upar aur left par, neeche aur right par nahi?
- Kya comparison `total <= S` hai?
- Kya `P`, total aur `S` 64-bit hain? Akela `S` `10^18` ho sakta hai.
- Kya input tez padha jaata hai? `600 × 600` grid lagbhag 720 KB hai, isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java `Scanner` ki jagah chhoti `In` class.

**Brute force ke khilaaf test karo.** 4-lookup formula par bharosa karne ka sabse tez tareeka ek chhota stress test hai: `n` aur `m` 6 tak ke random grids banao, random `k` aur kisi random square ke kiraye se liya budget, fast hal aur brute force chalao, aur pehle fark par ruko. Formula me galat sign, chhoota `+ P[r - 1][c - 1]` ya 1 pehle rukne wala loop kuch hi koshishon me dikh jaata hai, aur fail hone wala grid haath se jaanchne layak chhota hota hai. Overflow aise nahi dikhega, kyunki chhote random grids ke totals chhote hote hain; uske liye jaan-boojh kar bade kirayon wala test chahiye, isiliye hidden tests me ek hai.

[[code-tabs]]

C++, Java aur Python code same kadam chalte hain. Python version 2 row references rakhta hai, `top = P[r - 1]` aur `bot = P[r + k - 1]`, taaki andar ka loop kam lookups kare. C version `P` ko `(n + 1) · (m + 1)` size ke 1 flat array me rakhta hai aur use `P[i * (m + 1) + j]` se index karta hai. JavaScript version `S` ko `BigInt` me padhta hai, kyunki `10^18` ek seedhe number me exact nahi aata; har square ka kiraya `3.6 · 10^14` se neeche rehta hai, seedhe number ki exact range ke kaafi andar, isliye table aur totals seedhe numbers hain.

Dekho ye hissa kitna chhota hai. Asli kaam "bahut se overlap karte rectangle jod" pehchaanne aur 4-lookup formula likhne me tha.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Pehle prefix table row-dar-row bharti hai, phir har square ka jawab 4 lookups me aata hai.

[[visual:tent-square-dry-run]]

`P` ke row ant 6, 16 aur 21 hain. Squares ke kiraye `7, 4, 9, 8, 5, 7` hain, aur unme se 4 zyada se zyada 7 hain.

**Time complexity:** O(n · m). Table har plot par 1 step hai, aur zyada se zyada `n · m` squares me se har ek 4 lookups ka. `600 × 600` ground ke liye ye kisi bhi `k` par `10^6` se kam steps hain, `k = 300` par brute force ke lagbhag `8 · 10^9` ke saamne.

**Space complexity:** table `P` ke liye O(n · m). Grid khud store karne ki zaroorat nahi.

Dilchasp observations:

- **Prefix table "rectangle ka jod" ko 4 lookups me badal deti hai.** Ye `pre[r] - pre[l - 1]` ka 2D roop hai: bada kona jodo, 2 pattiyan hatao, do baar hata block waapas jodo.
- **Brute force ka kharch `k` par nirbhar hai.** Bahut chhote `k` par ye tez hai (har square me kam plots) aur `n` ke paas `k` par bhi (kam squares); beech me, `k = n / 2` ke paas, sabse bura. Use pakadne ke liye tests ko wahi beech chhoona padta hai.
- **Zero border har edge case hata deta hai.** Row 0 aur column 0 ke bina, top row aur left column ke squares ko har ek ko ek `if` chahiye hota.
- **Type kisi jod se pehle maayne rakhta hai.** Akele `S` ko 64 bits chahiye, aur bade kirayon wala `2 × 2` square hi `2^31 - 1` paar kar deta hai.
- **Prefix ka har level `k` ka 1 factor hatata hai.** Seedha jodna har square par `k^2` hai, row prefixes ise `k` banate hain, 2D table 1.

Humne kaise test kiya:

- Har square ka har plot jodne wale brute force ne har chhota test jaancha.
- Kisi random square ke kiraye se liye budget kam se kam 1 square ko theek `S` par rakhte hain (ye `<` pakadte hain); 0 se 2 ke kirayon wale grids aisi bahut si ties banate hain.
- Jin grids me sirf neeche-right ka square fit hota hai wo 1 row ya 1 column pehle rukne wale loops pakadte hain.
- `10^9` ke paas ke kiraye (aur har kiraya `10^9`) totals ko `2^31 - 1` ke paar le jaate hain; Example 4, `3999999999` ke budget ke saath, `3 × 3` grid par bhi `int` pakad leta hai.
- `k = 1`, `k = min(n, m)`, 1 row ya 1 column ke ground, aur 0 budget ke saath all-zero ground kone dhakte hain.
- 200 se 350 tak ke `k` wale `600 × 600` ground brute force pakadte hain.

Aam galtiyan:

- `total <= S` ki jagah `total < S`.
- Top-left loops jo `n - k` ya `m - k` par ruk jaate hain.
- `int` prefix table, ya `int` total, ya `S` ko `int` me padhna.
- `- 1` galat taraf lagana: `P[r - 1][...]` ki jagah `P[r2 - 1][...]`.
- `P[r - 1][c - 1]` waapas jodna bhoolna, jisse top row ya left column par na hone wala har square bahut sasta ho jaata hai.

Is chapter ke related problems: `row-col-total-match` (grid ke row aur column totals, wo 1D jod jinhe 2D table aage badhati hai), `all-stretch-totals-sum` (har subarray ke jod, jahan har subarray ki jagah har element ka hissa gina jaata hai) aur `shortest-k-different-crops` (ek aur timed checkpoint problem, jahan ishaara prefix table ki jagah window ki taraf hai).

Interview follow-ups:

- **Agar kiraye negative ho sakein to?** Kuch nahi badalta: 4-lookup formula ko signs ki parwaah nahi. Sirf kisi "best" ki shuruaati value par dhyaan chahiye hota, aur yahan hum ginte hain.
- **Agar ginti nahi, sabse sasta square chahiye to?** Counter ki jagah sabse chhota total aur uska top-left plot rakho. Interviewer ke saath tay karo ki ties kaise todein.
- **Agar tent tay area ka koi bhi `h × w` rectangle ho sake to?** Un pairs `(h, w)` par loop karo jinka `h · w` area ke barabar hai; har pair alag shape ke saath wahi ginti hai.
- **Agar `q` alag budgets poochhe jaayein to?** Saare square kiraye ek baar nikaalo, unhe sort karo, aur har budget ka jawab binary search se do: `≤ S` wale kirayon ki ginti. Sorting aur binary search agle modules me aate hain.
- **Agar sawaalon ke beech grid badle to?** Update ke baad prefix table purani ho jaati hai. 2D Fenwick tree dono ka jawab O(log n · log m) me deta hai.

**Revision card:** `P[i][j]` = rows `1..i`, columns `1..j` ka kiraya, zero row 0 aur column 0 ke saath; square `(r, c)` = `P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1]`; `r ≤ n - k + 1`, `c ≤ m - k + 1`; `total <= S`; 64-bit; O(n · m).

**Jab sawaal ko bahut se overlap karte rectangles ke jod chahiye, to 2D prefix table ek baar banao aur har rectangle ko 4 lookups ka banne do.**
