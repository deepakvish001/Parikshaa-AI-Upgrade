## Samasya

**`t` grounds diye hain, har ek `n` rows aur `m` columns ki grid, aur har plot par `a[i][j]` visitors. Har ground ke liye wo sabse bada total dhoondho jo ek drone dekh sakta hai, jab wo apna plot aur uske through jaane wali 2 poori tirchhi lines dekhta hai.**

```
Input:
1
3 3
1 7 1
3 1 4
1 5 1

Output:
16
```

4 visitors wale plot (row 2, column 3) ke upar drone apne upar-left me 7 aur neeche-left me 5 dekhta hai. Uska count `4 + 7 + 5 = 16` hai, aur koi doosra plot isse accha nahi karta. Sabse zyada visitors wala plot, 7, sirf 14 tak pahunchta hai.

## Samasya samjho

Turant code par mat koodo. Pehle theek theek banao ki drone kya dekhta hai.

Drone ko plot `(r, c)` ke upar rakho. Wo 4 tirchhi dishaon me dekhta hai: upar-left, upar-right, neeche-left aur neeche-right. Har disha me wo chalta rehta hai, har kadam par 1 row aur 1 column, jab tak ground se bahar na ho jaaye. To wo **2 poori lines dekhta hai jo uske apne plot par kat-ti hain**: ek line jo top-left se bottom-right jaati hai (ise hum `\` line kahenge), aur ek line jo top-right se bottom-left jaati hai (ek `/` line). Wo apni row ya apna column **nahi** dekhta. Yahi kahani ka X hai.

Ab wo details jo output tay karti hain:

- **Drone ke neeche wala plot ek baar gina jaata hai.** Wo dono lines par hai, aur statement kehta hai har plot ek baar gina jaata hai.
- **Lines kinaare par kat jaati hain.** Kone ke paas ki line sirf 1 plot lambi ho sakti hai. 1 row wale ground par har tirchha kadam ground se bahar jaata hai, to har plot sirf khud ko dekhta hai.
- **Ground square hona zaroori nahi.** `n` aur `m` bahut alag ho sakte hain, jaise 1000 rows aur 100 columns.
- **1 file me `t` grounds hain.** Har ek nayi samasya hai, aur ek ground se kuch bhi agle ground me nahi risna chahiye.
- **Visitors 0 ho sakte hain,** to jawab 0 ho sakta hai, par kabhi negative nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
read t -> for each ground: read the grid -> count for every plot -> print the largest
```

> **Note:** Ye blank-file problem hai: `t` grounds ka reading loop tum khud likhte ho. Ground ka har number padho, tab bhi jab lage ki jawab pata chal gaya, warna agla ground is ground ke beech se shuru ho jaayega.

### Input ke baare me sawaal

- Kul kitne plots? **Poori file me zyada se zyada 10^5.** Ek ground me sab ho sakte hain, 1 row, 1 column ya lagbhag 316 x 316 ki tarah.
- Ek plot par kitne visitors? **0 se 10^9 tak.** Har value 32-bit `int` me samaati hai.
- Ek tirchhi line kitni lambi ho sakti hai? **Zyada se zyada `min(n, m)` plots.** 316 x 316 ground par centre se jaane wali 2 lines me 316 plots hain.

### Output ke baare me sawaal

- Count kitna bada ho sakta hai? **Lagbhag `2 · min(n, m) · 10^9`.** 3 x 3 me bhi har jagah 10^9 ho to centre par 5 · 10^9 milta hai, jo `2^31 - 1`, lagbhag 2.1 · 10^9, se zyada hai. To totals 64-bit hone chahiye: C++ me `long long`, Java me `long`.
- Kya hamesha jawab hai? **Haan.** Har ground me kam se kam 1 plot hai.
- Kya plot print karna hai? **Nahi,** sirf count. Tie se fark nahi padta.

In chhote jawabon me se har ek code badalta hai: 64-bit totals, kinaaron par line ki sahi lambai, aur har ground ke liye naye arrays.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Statement hume auzaar nahi batata. Chalo clue dhoondhte hain. Drone **poori lines** dekhta hai, aur wahi line kai drone positions se dekhi jaati hai: `\` line ka har plot wo poori `\` line dekhta hai. Jab wahi total baar baar chahiye ho, to S4 ki aadat hai **use ek baar nikaalo aur dekh lo**. To sawaal ye ban jaata hai: har tirchhi line ko naam kaise dein, taaki uska total store kar sakein?

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** 3 x 3 ground `1 7 1 / 3 1 4 / 1 5 1` → `16`.

**Kyun ye example?** Best plot wo nahi jahan sabse zyada visitors hain. Greedy andaaza, "sabse bheed wale plot ke upar udo", 14 deta hai, 16 nahi. Isme 1, 2 aur 3 lambai ki lines bhi hain.

**Example 2:** 3 grounds: 0 wala `1 x 1`, `3 1 4 1` wala `1 x 4`, aur `4 x 2` ground `2 9 / 6 1 / 1 3 / 8 2` → `0`, `4`, `18`.

**Kyun ye example?** Ye 1 file se alag shapes ke 3 grounds padhta hai. 1 row wala ground dikhata hai ki tirchhi lines sirf khud plot ho sakti hain. 4 x 2 ground chauda kam aur lamba zyada hai.

**Example 3:** 3 x 3, har plot par 10^9 → `5000000000`.

**Kyun ye example?** Centre 5 plots dekhta hai, aur 5 · 10^9 32-bit `int` me nahi samaata. `int` totals wala program galat, ghooma hua number print karta hai.

Chalo Example 1 par index 0 se shuru karke haath se ginte hain. Code ke andar hum 0-based rows aur columns lete hain, to 4 visitors wala plot `(1, 2)` hai.

- `(0, 0)` par 1 hai. Uski `\` line `1, 1, 1` hai (plots `(0,0), (1,1), (2,2)`). Uski `/` line sirf wo khud hai. Count: `1 + 1 + 1 = 3`.
- `(0, 1)` par 7 hai. Uski `\` line `7, 4` hai, `/` line `7, 3`. Count: `7 + 4 + 3 = 14`.
- `(1, 1)` par 1 hai, centre. Dono lines me 3 plots hain: `1, 1, 1` aur `1, 1, 1`. Count: `1 + 1 + 1 + 1 + 1 = 5`.
- `(1, 2)` par 4 hai. Uski `\` line `7, 4` hai, `/` line `4, 5`. Count: `4 + 7 + 5 = 16`.

Baaki plots 3, 15, 3, 12 aur 3 dete hain. Sabse bada 16 hai.

Observations:

- **Har count "meri `\` line + meri `/` line - main" hai.** Plot khud dono lines par hai, to 2 line totals jodne se wo do baar gina jaata hai.
- **1 line ke saare plots us line ka total share karte hain.** `(0, 1)` aur `(1, 2)` same `\` line par hain, aur dono uska total 11 use karte hain.
- **Grid me har kism ki sirf `n + m - 1` lines hain.** 3 x 3 grid me 5 `\` lines aur 5 `/` lines hain. To store karne ko kam totals hain.

### Brute force

Seedha tareeka har plot se bahar chalta hai.

```
best = -1
for every plot (r, c):
    total = a[r][c]
    for each of the 4 directions (dr, dc):
        i = r + dr, j = c + dc
        while (i, j) is on the ground:
            total += a[i][j]
            i += dr, j += dc
    best = max(best, total)
print best
```

Ye saaf taur par sahi hai: ye theek wahi plots jodta hai jo statement batata hai, centre ek baar. Kitna dheema hai? Har plot ke liye ye zyada se zyada lagbhag `2 · min(n, m)` plots chalta hai. 316 x 316 ground par ye lagbhag `10^5 · 632` hai, kareeb **6 · 10^7 kadam**. C++ me ye pass ho jaata hai, par brute force hamara Python wala `brute.py` hai, jahan bade tests par ye bahut dheema hai. Aur ye galat aadat hai: wahi line uske har plot ke liye phir chali jaati hai. 316 plots ki `\` line par, wo line 316 baar chali jaati hai.

> **Note:** Poocho "aur kisko iski zaroorat hai?" Jab ek value (yahan line total) kai positions use karti hain, to use ek baar nikaalo. Ye 1 sawaal kai contest problems ko `O(n · m · something)` se `O(n · m)` bana deta hai.

### Optimal

Ab asli sawaal: tirchhi line ko naam kaise dein?

`\` line par chalo: `(0, 0), (1, 1), (2, 2)`. Har kadam row me 1 jodta hai aur column me 1, to **`i - j` same rehta hai**. `/` line par chalo: `(0, 2), (1, 1), (2, 0)`. Har kadam row me 1 jodta hai aur column se 1 ghataata hai, to **`i + j` same rehta hai**. Alag lines ki alag values hain. To:

- `/` line ka naam `i + j` hai, jo `0` se `n + m - 2` tak chalta hai;
- `\` line ka naam `i - j` hai, jo `-(m - 1)` se `n - 1` tak chalta hai.

Array ka index negative nahi ho sakta, to hum `\` key ko `m - 1` se khiskaate hain: `i - j + m - 1` `0` se `n + m - 2` tak chalta hai. Dono arrays me `n + m - 1` dabbe hain.

Plan:

1. Grid par 1 pass: `slash[i + j] += a[i][j]` aur `back[i - j + m - 1] += a[i][j]`.
2. Doosra pass: `(i, j)` ka count `slash[i + j] + back[i - j + m - 1] - a[i][j]` hai. Sabse bada rakho.

Chalo Example 1 chalaate hain. `/` totals, `i + j = 0, 1, 2, 3, 4` ke hisaab se:

```
i + j = 0: (0,0)                 -> 1
i + j = 1: (0,1) (1,0)           -> 7 + 3 = 10
i + j = 2: (0,2) (1,1) (2,0)     -> 1 + 1 + 1 = 3
i + j = 3: (1,2) (2,1)           -> 4 + 5 = 9
i + j = 4: (2,2)                 -> 1
```

`\` totals, `i - j + 2 = 0, 1, 2, 3, 4` ke hisaab se:

```
i - j + 2 = 0: (0,2)             -> 1
i - j + 2 = 1: (0,1) (1,2)       -> 7 + 4 = 11
i - j + 2 = 2: (0,0) (1,1) (2,2) -> 3
i - j + 2 = 3: (1,0) (2,1)       -> 3 + 5 = 8
i - j + 2 = 4: (2,0)             -> 1
```

Ab 4 wala plot `(1, 2)`: `slash[3] + back[1] - 4 = 9 + 11 - 4 = 16`. 7 wala plot `(0, 1)`: `slash[1] + back[1] - 7 = 10 + 11 - 7 = 14`. Dono haath wali ginti se milte hain, jo keys ka accha self-check hai.

**Ye sahi kyun hai?** `(i, j)` wala drone jo bhi plot dekhta hai wo ya to key `i + j` wali `/` line par hai ya key `i - j` wali `\` line par, aur un 2 lines ka har plot dikhta hai. 2 lines theek 1 plot share karti hain, `(i, j)` khud, kyunki 2 alag tirchhi dishayein zyada se zyada ek baar milti hain. To 2 totals ka jod har dikhne wale plot ko ek baar ginta hai, siwaay `(i, j)` ke, jise wo do baar ginta hai. `a[i][j]` ko ek baar ghataane se ye theek ho jaata hai. Saare plots par maximum lene se jawab milta hai.

Ab lalchaane wale galat mod.

Pehla hai `- a[i][j]` bhool jaana. Example 1 me plot `(1, 2)` ko `9 + 11 = 20` milega, aur program 20 print karega. **Par ye galat jawab deta hai!** Statement har plot ko ek baar ginta hai. Seekh: jab 2 sets overlap karte hain, to unke size ka jod unke union se zyada hota hai. Ye wahi "overlap ghataao" niyam hai jo 2D range sum use karta hai.

Doosra hai `int` totals. Har plot `int` me samaata hai, to totals bhi `int` me rakhna natural lagta hai. Example 3 me centre ka count 5 · 10^9 hai, aur `int` use ghuma kar 705032704 bana deta hai. Is stage ka niyam: jab values judti hain, to sabse bada jod check karo, sabse badi akeli value nahi.

Teesra sirf kai grounds ke saath kaat-ta hai. Agar totals global arrays hain, ground 1 ke liye bhare gaye, to ground 2 ground 1 ke totals andar rakhe hue shuru hota hai. Kismat achhi ho to Example 2 ise chhupa leta hai, par bade pehle ground aur chhote doosre ground wala test ise turant dikhata hai. Har ground ke liye arrays naye banao, `n + m - 1` size ke.

**C++: 2 passes, har ground ke liye naye 64-bit arrays.**

```cpp
vector<long long> slash(n + m - 1, 0), back(n + m - 1, 0);
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++) {
        slash[i + j] += a[i][j];
        back[i - j + m - 1] += a[i][j];
    }
long long best = -1;
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++) {
        long long seen = slash[i + j] + back[i - j + m - 1] - a[i][j];
        if (seen > best) best = seen;
    }
cout << best << "\n";
```

Vectors grounds wale loop ke andar bante hain, to har ground ko naye zeros milte hain. Unka size, `n + m - 1`, theek har kism ki lines ki ginti hai.

**Java: wahi `long` ke saath.**

```java
long[] slash = new long[n + m - 1];
long[] back = new long[n + m - 1];
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++) {
        slash[i + j] += a[i][j];
        back[i - j + m - 1] += a[i][j];
    }
long best = -1;
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++) {
        long seen = slash[i + j] + back[i - j + m - 1] - a[i][j];
        if (seen > best) best = seen;
    }
out.append(best).append('\n');
```

Java me naya `long[]` 0 se bhara hota hai. Jawab ek `StringBuilder` me jama karo aur end me ek baar print karo, kyunki 10^4 tak grounds matlab 10^4 tak lines.

## Code likho

Agar keys aur overlap saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya tum `t` padhte ho, aur phir har ground ke liye `n`, `m` aur saare `n · m` numbers?
- Kya `/` key `i + j` hai aur `\` key `i - j + m - 1`, dono 0 se `n + m - 2` tak?
- Kya tum `a[i][j]` ko ek baar ghataate ho?
- Kya totals 64-bit hain?
- Kya har ground ke liye arrays naye (ya clear) hain?
- Kya best har sambhav count se neeche shuru hota hai? Counts kam se kam 0 hain, to `-1` (ya pehle plot ka count) safe hai.

[[code-tabs]]

Saare 5 programs har ground ke liye wahi 2 passes karte hain. C++, Java aur C 64-bit integers use karte hain; C version `calloc` se naye zero wale arrays leta hai aur har ground ke baad unhe free karta hai. JavaScript numbers 2^53, lagbhag 9 · 10^15, tak exact hain, to lagbhag 2 · 10^14 ke counts safe hain. Java `In` reader se padhta hai aur `StringBuilder` se ek baar print karta hai.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur dekhte hain ki har plot 2 lookups aur 1 ghataav kaise banta hai.

[[visual:drone-dry-run]]

`/` totals `1 10 3 9 1` hain aur `\` totals `1 11 3 8 1`. Counts 3, 14, 3, 15, 5, 16, 3, 12 aur 3 hain. Best 3 par, phir 14, phir 15, phir 16 par kudta hai, aur wahin rehta hai.

**Time complexity:** har ground ke liye O(n · m), to poori file ke liye O(10^5): totals bharne ke liye 1 pass aur unhe padhne ke liye 1 pass. Brute force har line ko us par ke har plot ke liye ek baar chalta hai, 316 x 316 ground par lagbhag 6 · 10^7 kadam.

**Space complexity:** grid rakhne ke liye O(n · m), aur totals ke 2 arrays ke liye O(n + m).

Dilchasp observations:

- **Tirchhi lines ke naam simple hain.** `/` ke liye `i + j`, `\` ke liye `i - j`. Yahi keys queens problems me aur "har diagonal sort karo" me aati hain.
- **Negative key ko khiskana padta hai.** `i - j + m - 1` use `0..n + m - 2` me rakhta hai. Python me negative index crash nahi karta: wo chupchaap list ke end se ginta hai, to galat key bina kisi error ke galat totals de sakti hai.
- **Overlap 1 plot hai.** 2 totals jodo, shared plot ek baar ghataao.
- **Jo kai positions share karti hain use pehle nikaalo.** Poori speed-up ye hai ki 1 line total us line ke har plot ke kaam aata hai.

Humne kaise test kiya:

- Brute force, 4 dishaon me chalkar, ne har chhota test check kiya.
- 1 row aur 1 column ki grids, jahan har plot sirf khud ko dekhta hai.
- Chaudi aur lambi grids (3 x 5, 4 x 3, 1000 x 100), jahan galat shift (`m - 1` ki jagah `n - 1`) toot jaata hai.
- Har jagah 10^9 wale grounds, 250 x 250 tak, jahan `int` totals ghoom jaate hain.
- 10^4 tak grounds wali files, bada ground aur uske baad chhote, un arrays ke khilaaf jo clear nahi hote.
- Aisi grids jahan 1 `/` line aur 1 `\` line visitors se bhari hain, to best plot theek wahan hai jahan wo kat-ti hain.

Common mistakes:

- Centre ko do baar ginna (`- a[i][j]` bhoolna). Ye chapter "2D prefix sums and difference arrays" ka overlap niyam hai, jahan rectangle sum bhi wo wapas jodta hai jo do baar hataya.
- `int` totals: stage ki galti number 1, **overflow**. Har value samaati hai; jod nahi.
- Test cases ke beech global arrays clear na karna. Ye multi-test reading ki galti hai, jiske baare me chapter "Contest skills I" har blank-file solution ke liye chetaata hai.
- `i - j` ko `m - 1` ki jagah `n - 1` se khiskaana, ya arrays `max(n, m)` size ke banana. Dono square grids par chalte hain aur baaki par fail, isliye tests me chaude aur lambe grounds hain. Ye **off-by-one / index range** galti hai, window bound wali galtiyon ki kareebi rishtedaar.
- Python me har plot ke liye 4 dishaon me chalna: sahi par dheema. Chapter "Matrix patterns" ne `i + j` / `i - j` keys theek isi se bachne ke liye sikhaayi.

Is ladder ke related problems: `quarter-turn-board-repaint` (ek aur grid jahan cells ke group banate ho aur har group ka faisla karte ho), `same-house-neighbour-queries` (ek baar gino, kai sawaalon ka jawab do), aur `telegraph-retries-letter-count` (gino ki har position kitni baar use hoti hai, phir guna karo).

Interview follow-ups:

- **Agar drone apni row aur column bhi dekhe?** 2 aur arrays jodo, row totals aur column totals, aur centre ko ek baar ki jagah kul 3 baar ghataao: plot par 4 lines milti hain.
- **Agar visitors negative ho sakte hain?** Keys wahi rehti hain; best ko pehle plot ke count se (ya sabse chhoti 64-bit value se) shuru karo, -1 ya 0 se nahi.
- **Agar lens har disha me sirf `k` plots tak pahunche?** Poori line ka total zyada hai. Har tirchhi line par prefix sum rakho, aur uski ek range lo: `k` plots upar-left se `k` plots neeche-right tak.
- **Agar organisers 2 drones udaayein aur dono ka dekha plot ek baar gina jaaye?** Tab best jodi chahiye, aur 2 X shapes ka overlap chessboard ke rangon par nirbhar hai: `i + j` even aur odd wale plots kabhi tirchhi line share nahi karte. Ye ek jaana-maana mushkil follow-up hai.

**Revision card:** `/` line key `i + j`, `\` line key `i - j + m - 1`; dono totals 1 pass me bharo; count = `slash[i + j] + back[i - j + m - 1] - a[i][j]`; 64-bit; har ground ke liye naye arrays; O(n · m).

**Jab kai positions wahi poori line share karti hain, to line ko naam do, uska total ek baar store karo, aur wo 1 plot ghataana yaad rakho jahan 2 lines kat-ti hain.**
