## Samasya

**Colour codes ka ek `n × n` square diya hai; use left ki taraf chauthai ghumaav (90° anticlockwise) in place do aur print karo.**

```
Input:
4
11 12 13 14
21 22 23 24
31 32 33 34
41 42 43 44

Output:
14 24 34 44
13 23 33 43
12 22 32 42
11 21 31 41
```

Codes aise chune gaye hain ki har ek batata hai wo kahan se shuru hua: 23 row 2, column 3 me baitha tha. Left ghumaav ke baad purana right column `14 24 34 44` naya top row hai, aur purana left column `11 21 31 41` naya bottom row.

## Samasya samjho

Turant code par mat koodo. "Ghumaav" bolna aasaan hai aur ulta karna bhi aasaan, to pehle pakka karte hain ki har tile theek kahan jaati hai.

Design ko apne saamne pakdo aur left ghumao, jaise page ko counterclockwise ghumaate ho:

- **right kinaara** upar **top** par aata hai;
- **top kinaara** **left** par jaata hai;
- **left kinaara** neeche **bottom** par jaata hai;
- **bottom kinaara** **right** par jaata hai.

Ab sample ke 4 corners follow karo:

- top-right `14` → top-left;
- top-left `11` → bottom-left;
- bottom-left `41` → bottom-right;
- bottom-right `44` → top-right.

Output se milao: top row 14 se shuru hoti hai aur 44 par khatam, bottom row 11 se shuru hoti hai aur 41 par khatam. Badhiya.

Ab corners ko formula me badlo, kyunki code ko formula chahiye, tasveer nahi. Code me hum rows aur columns 0 se ginte hain, to corners `(0, 0)`, `(0, n - 1)`, `(n - 1, 0)` aur `(n - 1, n - 1)` hain. Row `i`, column `j` wali koi bhi tile lo. Ghumaav ke baad:

- uski **nayi row** ye hai ki wo **right kinaare** se kitni door thi: `n - 1 - j`;
- uska **naya column** ye hai ki wo **top** se kitni door thi: `i`.

To `(i, j)` wali tile **`(n - 1 - j, i)`** par jaati hai. Ise `14` par test karo, jo `n = 4` ke saath `(0, 3)` par hai: nayi position `(4 - 1 - 3, 0) = (0, 0)`, top-left. Sahi. `(0, 0)` wale `11` par: `(3, 0)`, bottom-left. Sahi.

Ulta padho, to print karne ka niyam milta hai: jo tile `(i, j)` par pahunchti hai wo `(j, n - 1 - i)` se aayi. To nayi row `i` purana column `n - 1 - i` hai, upar se neeche padha hua. Nayi row 0 purana aakhri column hai. Ye phir se sample hai.

Wo details jo output tay karti hain:

- **Ghumaav left ki taraf hai.** Right ki taraf (clockwise) ghumaav alag jawab hai. Sample par wo top par `41 31 21 11` rakhta.
- **Grid square hai,** to ghuma hua grid same size ka hai, aur usi array me store ho sakta hai.
- **Hum saari `n` rows print karte hain,** har ek me `n` codes.

Hal ka dhaancha, hal jaanne se pehle:

```
read the grid -> move every tile (i, j) to (n - 1 - j, i), in place -> print the grid
```

> **Note:** Grid ke kisi bhi move ke liye, formula likhne se pehle 2 corners haath se follow karo. 2 corners left ghumaav ko right ghumaav se, aur flip ko ghumaav se alag batane ke liye kaafi hain.

### Input ke baare me sawaal

- Design kitna bada hai? **`n` 1 se 500 tak,** to zyaada se zyaada 250000 tiles.
- Codes kya hain? **0 se 99 tak ke poore numbers.** Codes repeat ho sakte hain; ghumaav ke liye isse farak nahi padta.
- Kya grid hamesha square hai? **Haan.** Isi se in-place ghumaav mumkin hai.

### Output ke baare me sawaal

- Kitna print karte hain? **`n` codes ki `n` lines.** `n = 500` par ye lagbhag 750 KB hai, to output 1 string me banao aur ek baar print karo.
- Kya 1 se zyaada sahi jawab ho sakte hain? **Nahi.** Ghumaav fixed hai.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** `11` se `44` codes wala 4 × 4 design → top row `14 24 34 44`.

**Kyun ye example?** Har code apni row aur column dikhata hai, to kisi bhi galat move ke baad turant dikh jaata hai ki har tile kahan gayi. Isme `n` even hai, to har tile hilti hai; koi tile beech me nahi rukti.

**Example 2:** `n = 1`, akeli tile `7` → `7`.

**Kyun ye example?** Ye sabse chhota case hai. Har loop 0 baar chale ya tile ko chhod de, aur program phir bhi use print kare.

**Example 3:** `1` se `9` codes ke saath `n = 3` → `3 6 9 / 2 5 8 / 1 4 7`.

**Kyun ye example?** Isme `n` odd hai, to centre tile `5` wahin rehti hai. Aur ye right ghumaav se farak dikhata hai, jo `7 4 1 / 8 5 2 / 9 6 3` print karta. Jo program galat taraf ghumata hai wo yahan fail hota hai.

Index 0 se shuru karke Example 3 ka jawab formula se banate hain. Nayi row `i` purana column `n - 1 - i` hai, upar se neeche padha hua:

- nayi row 0 = purana column 2 = `3 6 9`;
- nayi row 1 = purana column 1 = `2 5 8`;
- nayi row 2 = purana column 0 = `1 4 7`.

Ye expected output se milta hai.

Observations:

- **Jawab ki har row input ka ek column hai.** To ghumaav rows aur columns ki adla-badli, yaani **transpose**, se kaafi juda hai.
- **Par order ulta hai:** naya top row purana **aakhri** column hai, pehla nahi.
- **Tile `(i, j)` `(n - 1 - j, i)` par jaati hai.** 1 formula, 2 hisse: `i` aur `j` jagah badalte hain (ye transpose hai), aur unme se ek `n - 1 - ...` me ulat jaata hai (ye reversal hai).

### Brute force

Sabse safe tareeka ek doosra grid hai. Har nayi position `(i, j)` ke liye tile wahan se laao jahan se wo aayi:

```
for i = 0 to n - 1:
    for j = 0 to n - 1:
        b[i][j] = a[j][n - 1 - i]
print b
```

Ye saaf taur par sahi hai: ye khud formula hai. Ye hamara `brute.py` hai.

Ye kitna dheema hai? Ye `n^2` tiles me se har ek ko ek baar chhoota hai, to `n = 500` par 250000 steps. Ye tez hai. Iska kharch memory hai: `n^2` codes ka doosra grid, wo "doosra kaagaz" jo Meenal ke paas nahi hai. Interview me "image ko in place rotate karo" ka matlab bilkul yahi hai: koi doosra grid nahi, sirf O(1) extra memory.

### Optimal

Hum ghumaav ko 2 moves me todte hain, jo dono in place karna aasaan hai.

**Move 1: transpose.** `a[i][j]` ko `a[j][i]` se swap karo. Iske baad `(i, j)` wali tile `(j, i)` par baithti hai: rows aur columns ne jagah badal li. In place ye 2 cells ka swap hai, aur har pair **ek baar** karna hai. Diagonal ke upar ke pairs wo hain jinme `j > i`. To:

```
for i = 0 to n - 1:
    for j = i + 1 to n - 1:
        swap a[i][j] and a[j][i]
```

Diagonal cells `(i, i)` wahin rehte hain; apne aap se swap hui tile nahi hilti.

**Move 2: har column ulto.** Transpose ke baad `(i, j)` wali tile `(j, i)` par hai. Hume wo `(n - 1 - j, i)` par chahiye. Same column `i`, par row `j` ko `n - 1 - j` banna hai: ye column ulta padha hua hai. Har column ulatna **rows ka order** ulatne jaisa hi hai: row 0 ko row `n - 1` se swap karo, row 1 ko row `n - 2` se, aur aise hi, jab tak 2 sire mil na jaayein.

```
top = 0, bot = n - 1
while top < bot:
    swap row top and row bot
    top = top + 1
    bot = bot - 1
```

C++ me 2 `vector<int>` rows par `swap(a[top], a[bot])` unke andar ka saaman O(1) me swap karta hai. Java me `int[][]` row references ka array hai, to `a[top]` aur `a[bot]` swap karna 2 pointers swap karta hai, wo bhi O(1). Tiles khud memory me nahi hilti.

Example 1 chalte hain. Transpose ke baad row `i` purana column `i` rakhti hai:

```
11 21 31 41
12 22 32 42
13 23 33 43
14 24 34 44
```

Ab rows ka order ulto: rows 0 aur 3 swap karo, phir rows 1 aur 2.

```
14 24 34 44
13 23 33 43
12 22 32 42
11 21 31 41
```

Ye expected output hai.

**Ye sahi kyun hai?** Transpose `(i, j)` ko `(j, i)` par bhejta hai. Column reversal kisi bhi `(r, c)` ko `(n - 1 - r, c)` par bhejta hai. Ek ke baad ek karne par `(i, j)` pehle `(j, i)` par aur phir `(n - 1 - j, i)` par jaata hai, jo theek left ka ghumaav hai. Dono moves swaps se in place hote hain, to extra memory O(1) hai.

Ek doosra, utna hi achha order bhi hai: **pehle har row ulto, phir transpose.** Har row ulatna `(i, j)` ko `(i, n - 1 - j)` par bhejta hai, aur phir transpose use `(n - 1 - j, i)` par. Wahi jawab. Dono chalte hain; bas ye mat milao ki kaunsa reversal kis order ke saath jaata hai.

Ab lalchaane wale galat mod.

Pehla hai **transpose ke baad har row ulatna,** kyunki photo ko right ghumaane se tumhe yahi yaad ho sakta hai. Example 1 par ye top row `41 31 21 11` print karta hai. **Par ye galat jawab deta hai!** Transpose ke baad har row ulatna `(i, j)` ko `(j, n - 1 - i)` par bhejta hai: ye **right** ka ghumaav hai. 2 ghumaav wahi transpose use karte hain aur sirf is baat me alag hain ki tum kis taraf ulatte ho. Seekh: "transpose aur reverse" ki yaad par bharosa mat karo; 1 corner follow karo. Left ghumaav me top-right `14` ko top-left par pahunchna chahiye.

Doosra galat mod hai **transpose ke baad ruk jaana,** kyunki transpose "pehle hi rows ko columns bana deta hai". Example 1 par ye top row `11 21 31 41` print karta hai: purana pehla column, jahan hume purana aakhri column chahiye tha. Transpose diagonal ke paar ek mirror image hai, ghumaav nahi. Jis design ki rows palindromes hon, jaise `1 2 1 / 3 4 3 / 5 6 5`, us par transpose sanyog se sahi jawab deta hai, isliye aisa bug aalsi test se bach sakta hai.

Teesra galat mod hai **double swap.** Transpose ko 2 poore loops ki tarah likhna natural hai:

```
for i = 0 to n - 1:
    for j = 0 to n - 1:
        swap a[i][j] and a[j][i]
```

Ye symmetric aur poora dikhta hai. Par pair `(0, 1)` `i = 0, j = 1` par swap hota hai, aur `i = 1, j = 0` par wapas swap. Har pair do baar swap hota hai, to grid theek wahin khatam hota hai jahan shuru hua tha. Phir row reversal design ko sirf ulta (upside down) kar deta hai. Example 1 par top row `41 42 43 44` ban jaati hai. Fix hai `j` ko `i + 1` se chalana: har pair ek baar.

> **Note:** Pairs par in-place swap loop ko har pair theek ek baar visit karna chahiye. "(i, j) ko (j, i) se swap" ke liye iska matlab `j > i` hai, diagonal ke upar ka triangle. Array ulatne ke liye bhi yahi niyam hai: jab 2 sire milen tab ruko, warna tum use wapas ulat doge.

**C++: transpose, phir poori rows swap.**

```cpp
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++)
        swap(a[i][j], a[j][i]);
int top = 0, bot = n - 1;
while (top < bot) {
    swap(a[top], a[bot]);
    top++;
    bot--;
}
```

`a` ek `vector<vector<int>>` hai, to `swap(a[top], a[bot])` 2 rows ko O(1) me swap karta hai. Output 1 string me banta hai, kyunki 250000 codes ko `endl` ke saath 1 baar me ek print karna dheema hoga.

**Java: wahi, row references swap karke.**

```java
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++) {
        int t = a[i][j]; a[i][j] = a[j][i]; a[j][i] = t;
    }
int top = 0, bot = n - 1;
while (top < bot) {
    int[] r = a[top]; a[top] = a[bot]; a[bot] = r;
    top++;
    bot--;
}
```

Java me array cells ke liye `swap` nahi hai, to hum ek temporary `t` use karte hain. Rows ke liye `a[top]` ek `int[]` ka reference hai, aur 3 assignments references swap kar dete hain. Output ek `StringBuilder` me jaata hai aur ek baar print hota hai.

## Code likho

Agar 2 moves saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya transpose loop `j = i + 1` se shuru hota hai?
- Transpose ke baad kya hum **columns** ulatte hain (poori rows swap), har row nahi?
- Kya row swap loop `top` ke `bot` se milne par rukta hai, taaki odd `n` ki beech wali row chhoot jaaye?
- Sample par kya top-right `14` top-left par pahunchta hai?
- Kya output 1 badi string se ek baar print hota hai?

[[code-tabs]]

Saare 5 programs `j > i` ke saath transpose karte hain, phir rows ka order ulatte hain. C version rows ko cell dar cell swap karta hai, kyunki uska grid ek fixed 2D array hai; nateeja wahi hai. JavaScript version `a.reverse()` use karta hai, jo rows ke array ko in place ulatta hai, bilkul column reversal.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur 6 transpose swaps aur 2 row swaps dekhte hain.

[[visual:rotate-left-dry-run]]

Transpose sirf diagonal ke upar ke 6 pairs chhoota hai: `(0, 1)`, `(0, 2)`, `(0, 3)`, `(1, 2)`, `(1, 3)` aur `(2, 3)`. Iske baad row 0 `11 21 31 41` padhti hai. Phir 2 row swaps `14 24 34 44` ko top par rakhte hain.

**Time complexity:** O(n^2). Transpose `n · (n - 1) / 2` swaps karta hai, aur row reversal `n / 2` row swaps, har ek C++ aur Java me O(1). `n = 500` par ye lagbhag 125000 swaps hain. `n^2` codes padhna aur print karna bhi O(n^2) hai.

**Space complexity:** O(1) extra. Grid khud input hai; ghumaav sirf kuch variables use karta hai. Brute force ko `n^2` codes ka doosra grid chahiye.

Dilchasp observations:

- **Chauthai ghumaav = ek transpose + ek reversal.** Kaunsa reversal, ye direction tay karta hai: left ke liye columns, right ke liye rows.
- **Formula hi referee hai.** Left ke liye `(i, j) → (n - 1 - j, i)`, right ke liye `(i, j) → (j, n - 1 - i)`.
- **In-place pair swaps har pair ek baar visit karte hain.** Transpose ke liye `j > i`, reversal ke liye `top < bot`.
- **Kuch designs bugs chhupa dete hain.** Symmetric design gayab transpose chhupata hai; palindrome rows wala design gayab reversal chhupata hai. Random tests dono pakadte hain.
- **Columns ulatna rows ka order ulatna hai,** jo O(1) per row hai jab rows alag arrays hon.

Humne kaise test kiya:

- Doosre grid wale brute force ne har chhota test jaancha.
- `11` se `44` codes wala sample aur alag codes wala har test right ghumaav pakadta hai.
- Jin designs ki har row palindrome hai, unhe akela transpose pass kar leta hai; baaki tests use pakadte hain.
- Symmetric designs ko double swap pass kar leta hai; baaki tests use pakadte hain.
- Odd `n` jaanchta hai ki beech wali row aur column beech me hi rahein.
- 2-digit codes ke saath `n = 500` sabse bada output deta hai, lagbhag 750 KB.

Aam galtiyan:

- Har column ki jagah har row ulatna (right ghoomta hai).
- Sirf transpose karna.
- `j` 0 se transpose karna, jo har pair do baar swap karta hai.
- `top <= bot` se ulatna, jo yahan nuksaan nahi karta, ya `n / 2` ki jagah `n` tak loop, jo sab wapas ulat deta hai.
- `n^2` codes ko `endl` ya `System.out.println` ke saath ek-ek karke print karna, jo dheema hai.

Is chapter ke related problems: `spiral-kth-cell` (4 boundaries), `rotation-match-check` (kya ek design doosre ka ghumaav hai?), `rotate-layer-k-steps` (sirf rings ghumao, ek-ek step) aur `zigzag-diagonal-print` (grid ko uske diagonals se chalne ka ek aur tareeka).

Interview follow-ups:

- **Right ki taraf kaise ghumaate ho?** Transpose, phir har row ulto. Ya pehle rows ka order ulto, phir transpose.
- **180° kaise ghumaate ho?** Rows ka order ulto aur har row ulto. Transpose ki zaroorat nahi. Tile `(i, j)` `(n - 1 - i, n - 1 - j)` par jaati hai.
- **Kya 2 ki jagah 1 pass me ghuma sakte ho?** Haan: ek baar me 4 tiles ghumao, ring dar ring. Har ring aur uske top side ki har position ke liye 4 tiles ko 1 temporary ke saath cycle me hilao. Moves utne hi hain, par indices sahi karna mushkil hai.
- **Agar grid square na ho to?** Tab ghuma hua grid `m × n` hai, alag shape, aur wo usi `n × m` array me nahi reh sakta. Naya grid chahiye, `b[i][j] = a[j][m - 1 - i]`.
- **Agar `k` chauthai ghumaav maange jaayein to?** Sirf `k % 4` maayne rakhta hai: 0, 1, 2 ya 3 chauthai ghumaav.

**Revision card:** left ghumaav = transpose (`j > i`) + har column ulto (row `top` ko row `bot` se swap); right ghumaav = transpose + har row ulto; tile `(i, j)` `(n - 1 - j, i)` par jaati hai; top-right corner se check karo.

**Har chauthai ghumaav ek mirror aur ek flip hai: ek baar transpose karo, direction se milta reversal chuno, aur 1 corner ko batane do ki tum sahi ho ya nahi.**
