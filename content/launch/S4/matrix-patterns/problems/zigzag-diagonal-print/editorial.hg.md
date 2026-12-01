## Samasya

**Token numbers ka ek `n × m` grid diya hai; uske diagonals `i + j = 0, 1, ..., n + m - 2` print karo, har line me 1, even diagonals up-right aur odd diagonals down-left chalte hue.**

```
Input:
3 4
1 2 3 4
5 6 7 8
9 10 11 12

Output:
1
2 5
9 6 3
4 7 10
11 8
12
```

`3 + 4 - 1 = 6` diagonals hain. Diagonal 2 me desks `(2, 0)`, `(1, 1)` aur `(0, 2)` hain; wo even hai, to up-right chala jaata hai, row 2 se row 0 tak: `9 6 3`. Diagonal 3 odd hai, to down-left chala jaata hai, column 3 se column 1 tak: `4 7 10`.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki yahan "diagonal" kya hai aur uski desks kis order me aati hain.

Poori samasya ka mool idea 1 jod hai: **diagonal `d` par har desk ka `i + j = d` hai**. Sample ko har token ki row aur column ke saath dekho:

```
         col 0  col 1  col 2  col 3
row 0:     1      2      3      4
row 1:     5      6      7      8
row 2:     9     10     11     12
```

- `i + j = 0`: sirf `(0, 0)`, token 1.
- `i + j = 1`: `(0, 1)` aur `(1, 0)`, tokens 2 aur 5.
- `i + j = 2`: `(0, 2)`, `(1, 1)`, `(2, 0)`, tokens 3, 6, 9.
- `i + j = 3`: `(0, 3)`, `(1, 2)`, `(2, 1)`, tokens 4, 7, 10.
- `i + j = 4`: `(1, 3)`, `(2, 2)`, tokens 8 aur 11.
- `i + j = 5`: `(2, 3)`, token 12.

Sabse chhota jod `0 + 0 = 0` hai aur sabse bada `(n - 1) + (m - 1) = n + m - 2`. To diagonals **`d = 0, 1, ..., n + m - 2`** hain, yaani **`n + m - 1` diagonals**. Sample ke liye `3 + 4 - 1 = 6`. Us range ke har diagonal me kam se kam 1 desk hai, to koi line khaali nahi.

Ab diagonal ke andar ka order:

- **Even `d`, up-right:** row 1 ghatti hai, column 1 badhta hai. To ye us diagonal ki **sabse badi row** wali desk se shuru hota hai. `d = 2` ke liye wo `(2, 0)` hai: phir `(1, 1)`, phir `(0, 2)`. Tokens `9 6 3`.
- **Odd `d`, down-left:** row 1 badhti hai, column 1 ghatta hai. To ye us diagonal ke **sabse bade column** wali desk se shuru hota hai. `d = 3` ke liye wo `(0, 3)` hai: phir `(1, 2)`, phir `(2, 1)`. Tokens `4 7 10`.

Wo details jo output tay karti hain:

- **Hall square hona zaroori nahi.** `n` aur `m` kuch bhi ho sakte hain jab tak `n · m ≤ 2 · 10^5`, 1 row ya 1 column bhi.
- **Hum har line me 1 diagonal print karte hain,** kul `n + m - 1` lines, tokens spaces se alag.
- **Tokens repeat ho sakte hain.** Isse farak nahi padta: hum position se print karte hain, value se nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
read the grid -> for d = 0 .. n + m - 2: find the start desk, walk the diagonal in its direction -> print it
```

> **Note:** Jab grid ki samasya "diagonals" ki baat kare, to pehle tay karo kaunse wale. Same `i + j` wale cells top-right se bottom-left tak ki line par hain (anti-diagonal). Same `i - j` wale cells top-left se bottom-right tak ki line par. Yahan `i + j` hai.

### Input ke baare me sawaal

- Hall kitna bada hai? **`n · m` zyaada se zyaada 2 · 10^5.** Ye 1 × 200000, 200000 × 1, ya beech me kuch bhi ho sakta hai.
- Tokens kya hain? **1 se 99.** Unhe sirf copy karna hai, kabhi jodna nahi.
- Kya row 0 pehli line hai? **Haan.** Row 0 aage wali row hai, aur column 0 har line ka left sira.

### Output ke baare me sawaal

- Kitni lines? **Theek `n + m - 1`.** Aakhri line chhoot jaana ek classic chook hai.
- Ek line kitni lambi? **1 se `min(n, m)` tokens tak.** 2 corners par chhoti, beech me sabse lambi.
- Output kitna bada? **Lagbhag input jitna,** lagbhag 600 KB tak, to use 1 string me banao.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** upar wala 3 × 4 hall → `1 / 2 5 / 9 6 3 / 4 7 10 / 11 8 / 12`.

**Kyun ye example?** Ye gehra kam aur chauda zyaada hai. Diagonals 2 aur 3 poori lambai ke hain (3 desks), aur diagonals 4 aur 5 neeche ki deewar se kat jaate hain: diagonal 4 row 2 se shuru hota hai, kyunki row 4 hai hi nahi.

**Example 2:** 4 × 2 hall `1 2 / 3 4 / 5 6 / 7 8` → `1 / 2 3 / 5 4 / 6 7 / 8`.

**Kyun ye example?** Ye chauda kam aur gehra zyaada hai. Agar hum deewar bhool jaayein to diagonal 3 column 3 se shuru hota, par hall me sirf columns 0 aur 1 hain. To down-left walk ko column `min(d, m - 1) = 1`, row `3 - 1 = 2`, token 6 se shuru hona chahiye. Jo program `n` aur `m` mila deta hai wo theek yahin galat hota hai.

**Example 3:** akeli row `7 8 9` → `7 / 8 / 9`.

**Kyun ye example?** 1 row ke saath har diagonal me theek 1 desk hai. Ye jaanchta hai ki `n + m - 1 = 3` lines niklein, aur walks turant ruk jaayein.

Index 0 se shuru karke Example 2 haath se chalte hain, ye dekhne ke liye ki har diagonal ki shuruaat kaise milti hai. Hall me `n = 4` rows aur `m = 2` columns hain, to `d` 0 se `4 + 2 - 2 = 4` tak jaata hai.

- `d = 0`, even: us par sabse badi row `min(0, 3) = 0` hai, to shuruaat `(0, 0)`. Up-right chalo: `(0, 0)` → agla `(-1, 1)` hota, bahar. Line: `1`.
- `d = 1`, odd: us par sabse bada column `min(1, 1) = 1` hai, to shuruaat `(0, 1)`. Down-left chalo: `(0, 1)`, `(1, 0)`, phir `(2, -1)` bahar hai. Line: `2 3`.
- `d = 2`, even: shuruaati row `min(2, 3) = 2`, to `(2, 0)`. Up-right chalo: `(2, 0)`, `(1, 1)`, phir `(0, 2)` bahar hai (column 2 nahi hai). Line: `5 4`.
- `d = 3`, odd: shuruaati column `min(3, 1) = 1`, to `(2, 1)`. Down-left chalo: `(2, 1)`, `(3, 0)`, phir `(4, -1)` bahar hai. Line: `6 7`.
- `d = 4`, even: shuruaati row `min(4, 3) = 3`, to `(3, 1)`. Up-right chalo: `(3, 1)`, phir `(2, 2)` bahar hai. Line: `8`.

Ye expected output hai.

Observations:

- **Diagonal par 1 coordinate pata ho to doosra mil jaata hai:** `j = d - i`.
- **Up-right walk us sabse badi row se shuru hoti hai jo abhi bhi diagonal par hai:** `i = min(d, n - 1)`. Rows `n - 1` par rukti hain, to row `n` se cap hoti hai.
- **Down-left walk diagonal ke sabse bade column se shuru hoti hai:** `j = min(d, m - 1)`. Columns `m - 1` par rukte hain, to column `m` se cap hota hai.
- **Har walk tab rukti hai jab agli desk hall se bahar jaaye.** Up-right top (`i < 0`) ya right (`j ≥ m`) se nikalti hai; down-left bottom (`i ≥ n`) ya left (`j < 0`) se.

### Brute force

Ek seedha aur alag tareeka: **desks ko `i + j` ke hisaab se buckets me baanto.** Hall ko row dar row, upar se neeche scan karo, aur har token ko bucket `i + j` me jodo.

```
for i = 0 to n - 1:
    for j = 0 to m - 1:
        bucket[i + j].append(g[i][j])
for d = 0 to n + m - 2:
    if d is even: print bucket[d] reversed
    else:         print bucket[d]
```

Ye kyun chalta hai? Bucket `d` ke andar tokens apni rows ke order me aate hain, sabse chhoti row pehle. Anti-diagonal par sabse chhoti row pehle ka matlab sabse bada column pehle: ye down-left order hai. To odd buckets pehle se sahi hain, aur even buckets, jinhe up-right jaana hai (sabse badi row pehle), bas ulat diye jaate hain. Ye hamara `brute.py` hai.

Ye kitna dheema hai? Har desk 1 bucket me jaati hai aur ek baar nikalti hai, to ye O(n · m) hai, lagbhag 2 · 10^5 steps. Ye tez hai. Kharch memory hai: buckets har token ki doosri copy rakhte hain. Ye achha checker hai, aur ek saaf idea, par ye geometry chhupa deta hai: tum kabhi nahi kehte ki diagonal kahan shuru hota hai.

> **Note:** "`i + j` se group karo" aur "`i - j` se group karo" diagonals ke 2 standard tools hain. Jab tum buckets use na bhi karo, yaad rakho ki 1 number poore diagonal ka naam hai.

### Optimal

Hum har diagonal ko seedha chalte hain, bina buckets ke. Har `d` ke liye 2 cheezein chahiye: **wo kahan shuru hota hai** aur **kab rukta hai**.

```
for d = 0 to n + m - 2:
    if d is even:                  // up-right
        i = min(d, n - 1)
        j = d - i
        while i >= 0 and j < m:
            print g[i][j]
            i = i - 1, j = j + 1
    else:                          // down-left
        j = min(d, m - 1)
        i = d - j
        while i < n and j >= 0:
            print g[i][j]
            i = i + 1, j = j - 1
    end the line
```

Example 1 par 2 shuruaatein jaanchte hain, jahan `n = 3`, `m = 4`.

- `d = 2`, even: `i = min(2, 2) = 2`, `j = 0`. Shuruaat `(2, 0)`, token 9. Walk: 9, 6, 3, phir `(-1, 3)` bahar. Sahi.
- `d = 3`, odd: `j = min(3, 3) = 3`, `i = 0`. Shuruaat `(0, 3)`, token 4. Walk: 4, 7, 10, phir `(3, 0)` bahar. Sahi.
- `d = 4`, even: `i = min(4, 2) = 2`, `j = 2`. Shuruaat `(2, 2)`, token 11. Walk: 11, 8, phir `(0, 4)` bahar. Sahi.
- `d = 5`, odd: `j = min(5, 3) = 3`, `i = 2`. Shuruaat `(2, 3)`, token 12. Walk: 12, phir `(3, 2)` bahar. Sahi.

Kya shuruaat hamesha hall ke andar hai? Up-right ke liye `i = min(d, n - 1)` 0 aur `n - 1` ke beech hai. Aur `j = d - i`: agar `d ≤ n - 1`, to `i = d` aur `j = 0`; warna `i = n - 1` aur `j = d - n + 1`, jo zyaada se zyaada `(n + m - 2) - n + 1 = m - 1` hai. To `j` 0 aur `m - 1` ke beech hai. `n` aur `m` ki jagah badal kar yahi tark down-left ke liye chalta hai. To pehli desk hamesha asli hai, aur loop condition baaki ko andar rakhti hai.

**Ye sahi kyun hai?** 0 se `n + m - 2` tak har `d` ek baar visit hota hai. Har ek ke liye walk diagonal ke us sire se shuru hoti hai jo direction maangti hai (up-right ke liye sabse badi row, down-left ke liye sabse bada column), diagonal ke saath chalti hai, kyunki `i + j` `d` hi rehta hai, aur theek tab rukti hai jab hall se bahar nikle. To ye diagonal ki har desk ek baar, sahi order me print karti hai. Har desk `(i, j)` theek 1 diagonal, `d = i + j`, par hai, to kul milake har desk theek ek baar print hoti hai.

Ab lalchaane wale galat mod.

Pehla hai **kabhi alternate na karna**: har diagonal up-right chalna, kyunki pehli walk up-right thi aur loop "bas dohrata hai". Example 1 par diagonal 1 `2 5` ki jagah `5 2` nikalta hai. **Par ye galat jawab deta hai!** Zigzag hi samasya ka mudda hai. Fix hai `if d % 2 == 0` jo direction chunta hai. Achhi aadat: jab statement "alternate" kahe, to wo 1 variable dhoondho jo direction tay karta hai (yahan `d % 2`) aur pakka karo ki wo use ho raha hai.

Doosra galat mod hai **shuruaat me `n` aur `m` mila dena.** Up-right shuruaat row ko cap karti hai: `min(d, n - 1)`. Down-left shuruaat column ko cap karti hai: `min(d, m - 1)`. Pehli line copy karke sirf left wale variable ka naam badalna aasaan hai, `j = min(d, n - 1)` likhte hue. Square hall par `n = m`, aur har test pass hota hai. Example 2 (`n = 4`, `m = 2`) par diagonal 3 ko `j = min(3, 3) = 3` milta hai, par hall me column 3 nahi hai: program row 0 ke end ke aage padhta hai. C++ me ye undefined behaviour hai; ye kachra print kar sakta hai ya crash ho sakta hai. Example 1 jaise chaude hall par `j = min(3, 2) = 2` walk ko `(1, 2)` se shuru karta hai aur token 4 chhod deta hai. Seekh: row index rows ki ginti se cap hota hai, column index columns ki ginti se. Ise zor se bolo, aur non-square hall dono taraf se test karo.

Teesra galat mod hai **aakhri diagonal chhootna.** Diagonals 0 se `n + m - 2` tak numbered hain, to loop `d <= n + m - 2` hai, ya `d < n + m - 1`. `d < n + m - 2` likhne se aakhri line gir jaati hai, peeche-right wali akeli desk. Bade test par ise miss karna aasaan hai, kyunki sirf 1 token gayab hai. Lines gino: `n + m - 1` honi chahiye.

> **Note:** "Diagonals ki ginti" wali samasyaon ke liye 2 chhote hall jaancho: 1 × 1 me 1 diagonal hai, aur 1 × `m` me `m`. Formula `n + m - 1` dono deta hai. Agar tumhara loop kuch aur deta hai, to uski bound 1 se galat hai.

**C++: har diagonal 1 `while` loop hai.**

```cpp
for (int d = 0; d <= n + m - 2; d++) {
    vector<int> line;
    if (d % 2 == 0) {
        int i = min(d, n - 1), j = d - i;
        while (i >= 0 && j < m) line.push_back(g[i--][j++]);
    } else {
        int j = min(d, m - 1), i = d - j;
        while (i < n && j >= 0) line.push_back(g[i++][j--]);
    }
    // append line to the output, then '\n'
}
```

`g[i--][j++]` pehle cell padhta hai aur phir hilta hai, to loop chhota hai. Poora program ise 3 lines me likhta hai, jo pehli baar padhne me aasaan hai.

**Java: wahi, `Math.min` ke saath.**

```java
for (int d = 0; d <= n + m - 2; d++) {
    StringBuilder line = new StringBuilder();
    if (d % 2 == 0) {
        int i = Math.min(d, n - 1), j = d - i;
        while (i >= 0 && j < m) {
            if (line.length() > 0) line.append(' ');
            line.append(g[i][j]);
            i--;
            j++;
        }
    } else {
        int j = Math.min(d, m - 1), i = d - j;
        while (i < n && j >= 0) {
            if (line.length() > 0) line.append(' ');
            line.append(g[i][j]);
            i++;
            j--;
        }
    }
    out.append(line).append('\n');
}
```

Poora output 1 `StringBuilder` me jaata hai. 2 · 10^5 tak tokens ke saath, unhe `System.out.print` se ek-ek karke print karna bahut dheema hoga.

## Code likho

Agar har walk ki shuruaat saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `d` 0 se `n + m - 2` tak inclusive chalta hai?
- Kya direction `d % 2` se chuni jaati hai: even up-right, odd down-left?
- Kya up-right shuruaati row `n - 1` se aur down-left shuruaati column `m - 1` se cap hai?
- Kya har walk turant rukti hai jab cell hall se bahar jaaye?
- 4 × 2 aur 2 × 4 hall par kya har token theek ek baar aata hai?
- Kya output 1 string me banta hai?

[[code-tabs]]

Saare 5 programs `d` par loop karte hain, shuruaat `min` se nikaalte hain, aur 1 loop se chalte hain. C version `printf` se turant print karta hai, line ke pehle token ko chhod kar har token se pehle ek space lagata hai. JavaScript version tokens ko kabhi number nahi banata: wo har token ka text copy karta hai, jo wahi print hota hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki har diagonal apni shuruaat kaise dhoondhta hai.

[[visual:zigzag-diagonal-dry-run]]

Even diagonals apni sabse neeche wali desk se shuru hote hain (row 0, phir row 2, phir row 2), aur odd wale sabse right wali desk se (column 1, phir column 3, phir column 3). Har line 1 chhoti walk hai.

**Time complexity:** O(n · m). Har desk ek baar print hoti hai, aur har diagonal apni shuruaat aur line break ke liye O(1) extra leta hai. `n + m - 1 ≤ n · m + 1` diagonals ke saath kul O(n · m) hai, lagbhag 2 · 10^5 steps.

**Space complexity:** grid aur output text ke liye O(n · m), aur walk ke liye O(1) extra. Bucket brute force tokens ki doosri copy rakhta hai.

Dilchasp observations:

- **1 number diagonal ka naam hai:** is tarah ke liye `i + j`, doosri tarah ke liye `i - j`.
- **Walk ki shuruaat hi akela mushkil hissa hai.** Row ke liye `min(d, n - 1)`, column ke liye `min(d, m - 1)`.
- **Square hall `n` / `m` ki adla-badli chhupa deta hai.** Sirf non-square test, dono shapes me, use pakadta hai.
- **Diagonals ki ginti `n + m - 1` hai,** `n + m` nahi aur `max(n, m)` nahi.
- **Bucket idea aur walk idea same order dete hain,** kyunki row dar row buckets bharna pehle se down-left order hai.

Humne kaise test kiya:

- Bucket brute force ne har chhota test jaancha.
- Jis test me diagonal par 2 ya zyaada desks hon, wo kabhi alternate na karne wala program pakadta hai.
- Columns se zyaada rows wale hall (5 × 2, 7 × 3, 2000 × 100) `n` se cap hui down-left shuruaat pakadte hain; zyaada columns wale hall use doosri taraf se pakadte hain.
- Har test gayab aakhri diagonal pakadta hai, kyunki peeche-right wali desk hamesha apni line par akeli hai.
- Akeli rows aur akele columns jaanchte hain ki walks turant rukein.
- 2-digit tokens ke saath 300 × 666 ka hall sabse bada output deta hai.

Aam galtiyan:

- Har diagonal ke liye wahi direction use karna.
- Column ko `n - 1` se ya row ko `m - 1` se cap karna.
- `d < n + m - 2` tak loop chalana aur aakhri line kho dena.
- Har diagonal ko row 0 ya column 0 se shuru karna aur hall ke end tak chalna; non-square hall par aisi walk bahar se shuru hoti hai.
- Aakhir me extra space ya khaali line print karna; har line me spaces sirf tokens ke beech rakho.

Is chapter ke related problems: `spiral-kth-cell` (grid par ek aur fixed walk, 4 boundaries ke saath), `rotate-anticlockwise-in-place` (`i` aur `j` par formula se tiles hilana), `diagonal-sort-matrix` (doosri tarah ka diagonal, `i - j` constant, har ek alag se sorted) aur `sorted-grid-search-steps` (ek walk jo `i` aur `j` ko ek baar me 1 step badalti hai).

Interview follow-ups:

- **Agar har diagonal ko up-right hi jaana ho to?** `if` hata do: har `d` ke liye up-right walk use karo.
- **Agar doosre diagonals chahiye, top-left se bottom-right?** `k = j - i` use karo, `-(n - 1)` se `m - 1` tak. `k ≥ 0` wala diagonal `(0, k)` se shuru hota hai, `k < 0` wala `(-k, 0)` se, aur walk `i` aur `j` dono me 1 jodti hai.
- **Agar sab 1 line me print karna ho, saare diagonals ek ke baad ek?** Wahi walk, par diagonals ke beech line break ki jagah space rakho.
- **Agar grid bahut bada ho par tumhe zigzag ki position `p` wala token hi chahiye?** Har diagonal ki lambai gino (`min(d + 1, n, m, n + m - 1 - d)`) taaki poore diagonals chhod sako, phir 1 diagonal ke andar step lo. Ye O(n · m) ki jagah O(n + m) hai.
- **Agar grid jagged ho, rows alag lambai ki?** Bucket brute force phir bhi chalta hai; shuruaat ka formula nahi, kyunki `m` ab 1 number nahi hai.

**Revision card:** diagonals `d = 0 .. n + m - 2`; even `d` up-right `i = min(d, n - 1)`, `j = d - i` se; odd `d` down-left `j = min(d, m - 1)`, `i = d - j` se; andar rehne tak chalo; `n + m - 1` lines.

**Diagonal bas `i + j = d` hai: `d % 2` se direction chuno, us sire se shuru karo jo direction maangti hai, rows ko `n` se aur columns ko `m` se cap karo, aur `n + m - 1` lines gino.**
