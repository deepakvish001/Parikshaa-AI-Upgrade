## Samasya

**`n` rows aur `m` columns ke crop codes ka ek khet diya hai, aur ek number `k`. Tractor top-left plot se clockwise spiral me plots visit karta hai. Jo `k`-th plot wo visit karta hai uska code print karo, ya `-1` agar khet me `k` se kam plots hain.**

```
Input:
3 4 11
7 3 5 2
4 9 1 8
6 2 7 3

Output:
9
```

Tractor top row par right jaata hai (`7 3 5 2`), right column me neeche (`8 3`), bottom row par left (`7 2 6`) aur left column me upar (`4`). Ye bahar ki ring hai, 10 plots. 11th plot andar ki ring ka pehla plot hai: row 2, column 2, code 9.

## Samasya samjho

Turant code par mat koodo. Pehle bilkul pakka karte hain ki yahan "spiral" ka matlab kya hai, kyunki poori samasya visits ka order hi hai.

Tractor hamesha bache hue (abhi tak visit na hue) khet par **4 seedhi walks** karta hai:

1. **top row**, left se right;
2. **right column**, upar se neeche (us corner ke bina jo step 1 me le chuka);
3. **bottom row**, right se left (us corner ke bina jo step 2 me le chuka);
4. **left column**, neeche se upar (un 2 corners ke bina jo pehle le chuka).

In 4 walks ke baad bahar ki ring khatam. Jo bachta hai wo ek chhota khet hai, 2 rows chhota aur 2 columns patla. Tractor us par bhi yahi 4 walks karta hai, aur aise hi.

3 × 4 example me bahar ki ring me `4 + 2 + 3 + 1 = 10` plots hain. Jo bachta hai wo 2 plots ki 1 row hai: row 2, columns 2 aur 3 (1 se ginte hue). Tractor us row ko left se right chalta hai, to plot 11 code 9 hai aur plot 12 code 1. Aur phir kaam khatam: saare `3 · 4 = 12` plots visit ho gaye.

Ab wo details jo output tay karti hain:

- **`k` 1 se ginta hai.** 1st plot top-left plot hai. To `k = 1` hamesha top-left code print karta hai.
- **Har plot theek ek baar visit hota hai.** To theek `n · m` visits hain. Agar `k` usse bada hai, to `k`-th plot hai hi nahi, aur hum `-1` print karte hain.
- **Khet ek akeli row ya ek akela column ho sakta hai.** Tab koi "ring" hai hi nahi, sirf 1 seedhi walk. Zyaadatar spiral code yahin tootta hai.
- **Hum 1 number print karte hain:** ek crop code, ya `-1`.

Hal ka dhaancha, hal jaanne se pehle:

```
read the grid -> walk the spiral, counting plots -> at count k print that code -> if the walk ends first print -1
```

> **Note:** Spiral koi 1 chaalak loop nahi hai. Ye 4 seedhe loops hain ek ke baad ek, baar baar. Agar tum bina galti ke "is row ko yahan se wahan tak chalo" likh sakte ho, to spiral likh sakte ho. Sirf mushkil hissa ye jaanna hai ki kab ek walk chhodni hai.

### Input ke baare me sawaal

- Khet kitna bada hai? **`n` aur `m` dono kam se kam 1, aur `n · m` zyaada se zyaada 2 · 10^5.** To 1 × 200000 ka khet allowed hai, aur 447 × 447 wala bhi.
- `k` kitna bada hai? **1 se 10^9 tak.** Ye plots ki ginti se kaafi bada ho sakta hai.
- Codes kya hain? **1 se 99 tak ke poore numbers.** Koi code 0 ya negative nahi hai, to `-1` kabhi asli code se confuse nahi hoga.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Nahi.** Agar `k > n · m`, to jawab `-1` hai.
- Kya 2 alag plots "`k`-th" ho sakte hain? **Nahi.** Spiral order fixed hai, to output unique hai.
- Kya 64-bit numbers chahiye? **Codes ke liye nahi.** Visits ki ginti zyaada se zyaada 2 · 10^5 hai, aur `k` zyaada se zyaada 10^9, jo 32-bit `int` me fit hota hai. Phir bhi hum `k` aur ginti ke liye `long long` / `long` lete hain, kyunki isme kuch kharch nahi.

Chhote sawaal, par har ek code badalta hai: `-1` wala case, 1 se ginti, aur akeli row ya column.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** upar wala 3 × 4 khet `k = 11` ke saath → `9`.

**Kyun ye example?** Isme poori bahar ki ring hai (saari 4 walks hoti hain) aur phir andar ka hissa jo sirf 1 row hai. To ye normal ring aur bachi hui akeli row dono dikhata hai, aur `k = 11` ring ke theek baad girta hai.

**Example 2:** 1 row `4 8 1 6 2` aur `k = 6` → `-1`.

**Kyun ye example?** Akeli row me pehli row ke neeche koi right column nahi, top row se alag koi bottom row nahi, aur koi left column nahi. Tractor 5 plots ki 1 walk karta hai aur ruk jaata hai. Plot 6 maangne par `-1` aana chahiye. Jo spiral usi row ko right se left wapas chalta hai, wo yahan ek 6th plot "dhoondh" leta hai, code 6, aur wo galat hai.

**Example 3:** 1 column `5 9 2 7` aur `k = 3` → `2`.

**Kyun ye example?** Akela column doosra patla case hai. "Top row" sirf plot 5 hai, phir "right column" baaki column hai: 9, 2, 7. To 3rd plot 2 hai. Walk ko usi column me wapas upar nahi aana chahiye.

Index 0 se shuru karke Example 1 haath se chalte hain, 4 boundaries rakhte hue. Code me hum rows aur columns 0 se ginte hain, to khet me rows 0 se 2 aur columns 0 se 3 hain. Shuru me `top = 0`, `bottom = 2`, `left = 0`, `right = 3`.

- **Top row** (row `top = 0`), columns 0 se 3: codes 7, 3, 5, 2. Ginti 4. Ye row ho gayi, to `top` 1 ban jaata hai.
- **Right column** (column `right = 3`), rows 1 se 2: codes 8, 3. Ginti 6. Ye column ho gaya, to `right` 2 ban jaata hai.
- **Bottom row** (row `bottom = 2`), columns 2 se neeche 0 tak: codes 7, 2, 6. Ginti 9. `bottom` 1 ban jaata hai.
- **Left column** (column `left = 0`), rows 1 se neeche 1 tak: code 4. Ginti 10. `left` 1 ban jaata hai.

Ab `top = 1`, `bottom = 1`, `left = 1`, `right = 2`. Ye andar ka hissa hai: row 1, columns 1 aur 2.

- **Top row** (row 1), columns 1 se 2: code 9 plot 11 hai. Ye `k` hai, to hum 9 print karke ruk jaate hain.

Agar `k` 13 hota, to hum aage chalte: code 1 plot 12 hai, phir `top` 2 ban jaata hai. Ab `top > bottom`, to kuch nahi bacha. Right column ki walk "rows 2 se 1" hai, jo khaali hai. Aur yahan aata hai jaal: bottom row. `bottom` abhi bhi 1 hai, aur row 1 wahi row hai jo humne abhi chali! Agar hum use right se left phir chalte hain, to plots 1 aur 9 doosri baar visit hote hain, plots 13 aur 14 ban kar. Bilkul yahi bug Example 2 me hai.

Observations:

- **Har walk sirf 4 boundaries use karti hai.** Top row ki walk row `top` par `left` se `right` jaati hai; right column ki walk column `right` par `top` se `bottom` jaati hai; aur aise hi.
- **Har walk ke baad 1 boundary 1 andar khiskti hai.** Top row ho gayi, to `top + 1`; right column ho gaya, to `right - 1`; phir `bottom - 1`; phir `left + 1`.
- **Jab bhi `top > bottom` ya `left > right`, kuch nahi bachta.** Khet me koi unvisited row ya column nahi rehta.
- **Ye ring ke beech me bhi ho sakta hai,** top row ke baad ya right column ke baad. Isliye bottom row se pehle aur left column se pehle ise phir check karna padta hai.

### Brute force

Spiral ke baare me sochne ka sabse natural tareeka hai ise asli tractor ki tarah chalana. Current cell aur ek direction rakho: right, down, left, up. Har visit hue cell par mark lagao. Har step par current direction ka agla cell dekho. Agar wo khet ke bahar hai, ya pehle visit ho chuka hai, to clockwise mudo (right → down → left → up → right) aur us taraf step lo.

```
r = 0, c = 0, direction = right
for step = 1 to n * m:
    mark (r, c) visited
    if step == k: print g[r][c] and stop
    if the next cell in this direction is outside or visited: turn clockwise
    move 1 cell
print -1
```

Ye saaf taur par sahi hai: tractor theek khet ke kinaare par aur pehle visit hue hisse ke kinaare par mudta hai, aur spiral yahi hai. Ye hamara `brute.py` hai.

Ye kitna dheema hai? Ye zyaada se zyaada `n · m` steps karta hai, har ek O(1), to zyaada se zyaada 2 · 10^5 steps. Ye tez hai. Kharch kahin aur hai: ise `n · m` "visited" marks ka doosra grid chahiye, aur mudne ke niyam me zyaada hisse hain (2 direction arrays, range check, visited check) jahan chhoti si chook tractor ko khet ke bahar bhej deti hai. Is samasya me brute force bahut dheema nahi hai. Bas zaroorat se zyaada code aur memory hai.

> **Note:** Har brute force bahut dheema nahi hota. Kabhi seedha idea kaafi tez hota hai, aur behtar idea memory, saafai, ya isliye jeet ta hai ki use aage badhaya ja sakta hai. Yahan 4-boundary walk ko visited grid nahi chahiye, aur yahi walk hai jis par aage ke problems, jaise ek ring ko ghumana, bante hain.

### Optimal

Visited grid ki jagah, bache hue hisse ki **4 boundaries** rakho: `top`, `bottom`, `left`, `right`. Saari 4 inclusive hain: unvisited hissa rows `top..bottom` aur columns `left..right` hai. Tab 1 ring 4 loops hai:

```
while top <= bottom and left <= right:
    for j = left to right:        visit (top, j)        // top row
    top = top + 1
    for i = top to bottom:        visit (i, right)      // right column
    right = right - 1
    if top <= bottom:
        for j = right down to left:  visit (bottom, j)  // bottom row
        bottom = bottom - 1
    if left <= right:
        for i = bottom down to top:  visit (i, left)    // left column
        left = left + 1
```

"Visit" ka matlab: ginti me 1 jodo, aur agar ginti ab `k` hai, to jawab is plot ka code hai. Agar `while` loop khatam ho jaaye aur ginti kabhi `k` tak na pahunche, to jawab `-1` hai.

Top row aur right column ko check kyun nahi chahiye? `while` condition ne abhi kaha `top <= bottom` aur `left <= right`, to top row asli hai. Uske baad `top` 1 badhta hai, aur right column ka loop `for i = top to bottom` bas 0 baar chalta hai agar `top > bottom`. Ye safe hai: kuch nahi karta. Bottom row aur left column alag hain. Bottom row ka loop `for j = right down to left` `top` par bilkul **depend nahi** karta. Agar `top > bottom`, to row `bottom` pehle hi top row ban kar chal li gayi, aur loop use phir chalega. Yahi left column aur `left > right` ke saath. Ye 2 `if` checks hi spiral ko patle kheton par sahi banate hain.

Chalo 3 patle cases par checks jaanchte hain.

**1 row, `1 5`** (`n = 1, m = 5`): top row saare 5 plots visit karti hai, phir `top = 1 > bottom = 0`. Right column ka loop 0 baar chalta hai, `right = 3`. Check `top <= bottom` false hai, to bottom row chhoot jaati hai. Check `left <= right` true hai (0 ≤ 3), to hum left column ki walk me jaate hain: `for i = bottom down to top` = `for i = 0 down to 1`, jo 0 baar chalta hai. `left = 1`. `while` khatam kyunki `top > bottom`. Kul: 5 visits. Sahi.

**1 column, `4 1`** (`n = 4, m = 1`): top row 1 plot visit karti hai, `top = 1`. Right column rows 1 se 3 visit karta hai: 3 plots, `right = -1`. Ab `top <= bottom` true hai (1 ≤ 3), to hum bottom row ki walk me jaate hain: `for j = -1 down to 0`, 0 baar. `bottom = 2`. Check `left <= right` false hai (0 > -1), to left column chhoot jaata hai. Kul: 4 visits. Sahi.

**3 × 5**: bahar ki ring me `5 + 2 + 4 + 1 = 12` plots hain. Phir `top = 1, bottom = 1, left = 1, right = 3`: 3 ki 1 row. Top row 3 plots visit karti hai (kul 15), `top = 2`. Right column khaali, `right = 2`. Check `top <= bottom` false: chhodo. Iske bina tractor row 1 ko column 2 se column 1 tak wapas chalta aur 2 nakli plots ginta, 16 aur 17. `k = 16` ke saath sahi jawab `-1` hai, aur bina check wala code ek code print karta hai.

**Ye sahi kyun hai?** Har `while` round ki shuruaat me unvisited plots theek rectangle `top..bottom × left..right` hain. 4 walks uske border ko ek-ek baar visit karti hain, uske top-left corner se clockwise order me, aur 4 boundary moves rectangle ko uske andar tak sikod dete hain. 2 checks pakka karte hain ki jab rectangle sirf 1 row ya 1 column mota ho, to uska border ek baar chala jaaye, do baar nahi. To walk saare `n · m` plots visit karti hai, har ek ek baar, spiral order me, aur `k`-th visit ki ginti theek `k`-th plot hai.

Ab lalchaane wale galat mod.

Pehla hai **2 checks hata dena**, kyunki "`while` pehle hi `top <= bottom` check karta hai". Square khet par, ya Example 1 par `k = 11` ke saath, sab theek dikhta hai. **Par ye galat jawab deta hai!** Example 2 par akeli row aage aur phir peeche chal li jaati hai, to program sochta hai ki 9 plots hain, aur `k = 6` ke liye `-1` ki jagah 6 print karta hai. `while` condition sirf ring ki shuruaat me check hoti hai, par khet ring ke beech me khatam ho sakta hai. Seekh: har walk jo purani row ya column dohra sakti hai, use apna check chahiye.

Doosra galat mod hai **0 se ginna**. Code me ye natural hai: "`seen = 0`, `seen == k` check karo, phir `seen++`". Par tab pehla plot visit 0 ki tarah check hota hai, to program sahi plot ke baad wala print karta hai. Example 1 par ye 9 ki jagah 1 (plot 12) print karta hai. Fix: pehle 1 jodo aur phir compare karo, taaki pehla plot visit 1 ho. Ise `k = 1` se test karo: jawab top-left code hona chahiye.

Teesra galat mod hai **`-1` bhool jaana**. Agar tum pehle spiral order me codes ki poori list banao aur phir `order[k - 1]` print karo, to ye har `k ≤ n · m` ke liye chalta hai, par bade `k` par index list ke bahar hai. Python me ye crash hota hai, C++ me undefined behaviour. Hamesha pehle `k ≤ n · m` check karo, ya walk ko jaldi roko aur agar wo khatam ho jaaye to `-1` print karo.

> **Note:** 3 chhote khet lagbhag har spiral bug pakadte hain: 1 × 5, 5 × 1 aur 3 × 5. Har ek par gino ki tumhara code kitne plots visit karta hai. Agar koi ginti `n · m` nahi hai, to koi check gayab hai ya koi boundary galat waqt khisakti hai.

**C++: walk `k`-th plot par rukti hai.**

```cpp
int walk(long long k) {
    int top = 0, bottom = n - 1, left = 0, right = m - 1;
    long long seen = 0;
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++)
            if (++seen == k) return g[top][j];
        top++;
        for (int i = top; i <= bottom; i++)
            if (++seen == k) return g[i][right];
        right--;
        if (top <= bottom) {
            for (int j = right; j >= left; j--)
                if (++seen == k) return g[bottom][j];
            bottom--;
        }
        if (left <= right) {
            for (int i = bottom; i >= top; i--)
                if (++seen == k) return g[i][left];
            left++;
        }
    }
    return -1;
}
```

`++seen == k` pehle 1 jodta hai aur phir compare karta hai, to top-left plot visit 1 hai. Loops ke andar se return karna 4 nested walks ko ek saath rokne ka sabse aasaan tareeka hai.

**Java: wahi walk.**

```java
static int walk(long k) {
    int top = 0, bottom = n - 1, left = 0, right = m - 1;
    long seen = 0;
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++)
            if (++seen == k) return g[top][j];
        top++;
        for (int i = top; i <= bottom; i++)
            if (++seen == k) return g[i][right];
        right--;
        if (top <= bottom) {
            for (int j = right; j >= left; j--)
                if (++seen == k) return g[bottom][j];
            bottom--;
        }
        if (left <= right) {
            for (int i = bottom; i >= top; i--)
                if (++seen == k) return g[i][left];
            left++;
        }
    }
    return -1;
}
```

Java me `g` ek `int[][]` hai jo `In` reader se padha jaata hai. 1 × 200000 ka khet 200000 numbers ki 1 row hai, to tez reader zaroori hai; `Scanner` dheema hoga.

## Code likho

Agar 4 walks saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya saari 4 boundaries inclusive hain, `0, n - 1, 0, m - 1` se shuru?
- Kya har walk ke turant baad apni boundary khiskti hai: `top++`, `right--`, `bottom--`, `left++`?
- Kya bottom row se pehle `if (top <= bottom)` aur left column se pehle `if (left <= right)` hai?
- Kya comparison se pehle ginti badhti hai, taaki pehla plot visit 1 ho?
- Agar walk `k` tak pahunche bina khatam ho jaaye, to kya `-1` print hota hai?
- 1 × 5, 5 × 1 aur 3 × 5 par kya walk theek `n · m` plots visit karti hai?

[[code-tabs]]

Saare 5 programs 4 boundaries ke saath rings chalte hain aur jaise hi ginti `k` par pahunche, ruk jaate hain. Python version walk ko ek function me rakhta hai taaki `return` saare loops ek saath chhod sake. C version grid ko 1 flat array me rakhta hai, plot `(i, j)` index `i * m + j` par, kyunki `n` aur `m` padhne ke baad hi pata chalte hain. JavaScript version codes ko number me tab tak badalta bhi nahi jab tak jawab print na kare.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur boundaries ko khiskte dekhte hain.

[[visual:spiral-kth-dry-run]]

Bahar ki ring ki 4 walks ke baad ginti 10 hai, aur boundaries `top = 1`, `bottom = 1`, `left = 1`, `right = 2` hain. Agli top row walk row 1, column 1 se shuru hoti hai, aur wahi 11th plot hai, code 9.

**Time complexity:** O(min(k, n · m)). Har visit O(1) hai, aur walk `k`-th plot par ya saare `n · m` plots ke baad rukti hai. Input padhna waise bhi O(n · m) hai, to kul O(n · m), zyaada se zyaada lagbhag 2 · 10^5 steps.

**Space complexity:** padhe gaye grid ke liye O(n · m), aur extra O(1): 4 boundaries aur ek counter. Brute force ko visited marks ka doosra `n · m` grid chahiye.

Dilchasp observations:

- **Spiral har ring me 4 seedhi walks hai.** Har walk 1 boundary ke saath ek seedha `for` loop hai.
- **Har walk 1 boundary sikodti hai.** 4 walks ke baad khet 2 rows aur 2 columns chhota.
- **Khet ring ke beech me khatam ho sakta hai.** Isliye bottom row aur left column ko apne checks chahiye.
- **Patle khet hi asli tests hain.** Square khet gayab checks kabhi nahi dikhata.
- **`k`-th visit order store kiye bina mil sakta hai.** Gino aur ruko; `n · m` codes ki list ki zaroorat nahi.

Humne kaise test kiya:

- Brute force, direction aur visited marks wala tractor, ne har chhota test jaancha.
- `k = n · m + 1` ke saath akeli rows aur akele columns bina 2 checks wali walk pakadte hain.
- `k = 16` ke saath 3 × 5 aur 5 × 3 khet use bade khet ke beech me pakadte hain.
- `k = n · m`, bilkul aakhri plot, aur `k = 1` wale tests 0 se ginti pakadte hain.
- `n · m` se bade `k`, 10^9 tak, wale tests bina check list index karne wala program pakadte hain.
- 1 × 200000, 200000 × 1 aur 447 × 447 ke khet sabse bade size par boundaries jaanchte hain.

Aam galtiyan:

- Bottom row se pehle `if (top <= bottom)` nahi, ya left column se pehle `if (left <= right)` nahi.
- Right column ko purane `top` se shuru karna, to top-right corner do baar visit hota hai.
- Visits 0 se ginna.
- `k ≤ n · m` check kiye bina `order[k - 1]` print karna.
- Rows aur columns mila dena: `g[top][j]` ki jagah `g[j][top]`.
- Khet square na ho tab `m` ki jagah `n` use karna; square test ise nahi pakdega.

Is chapter ke related problems: `layer-sums-rings` (wahi rings, par har ring ka jod), `rotate-anticlockwise-in-place` (square grid ko ghumana), `zigzag-diagonal-print` (grid visit karne ka ek aur fixed order), aur `spiral-cell-value-query` (wahi sawaal bahut bade spiral ke saath, jahan chalna bahut dheema hai).

Interview follow-ups:

- **Agar ek hi khet par bahut saare sawaal `k` hon to?** Poora spiral order ek baar `n · m` codes ki list me banao, phir har sawaal ka jawab O(1) me do.
- **Agar khet bahut bada ho, maan lo 10^9 × 10^9, aur codes ek formula se aate hon to?** Tum use chal nahi sakte. Gino ki poori bahar ki rings me kitne plots hain: ring `r` me `2 · (n - 2r) + 2 · (m - 2r) - 4` plots hain. Poori rings chhodo, phir 1 ring ke andar position thode arithmetic se nikalo. Ye `spiral-cell-value-query` hai.
- **Agar tractor anticlockwise chale, ya kisi aur corner se shuru kare to?** Wahi 4 walks doosre order me: top-left se anticlockwise ke liye, pehle left column me neeche jao, phir bottom row par, phir right column me upar, phir top row par wapas.
- **Agar sawaal ulta ho: plot `(r, c)` kaunse number ka visit hai?** `(r, c)` ki ring `min(r, c, n - 1 - r, m - 1 - c)` hai. Uske bahar ki rings chhodo, phir dekho us ring ki 4 walks me se kaunsi use rakhti hai.
- **Agar field ko bina extra memory ke spiral order me print karna ho to?** Upar wali walk pehle se sirf 4 numbers aur ek counter use karti hai.

**Revision card:** 4 boundaries `top, bottom, left, right`; top row phir `top++`; right column phir `right--`; `if (top <= bottom)` bottom row phir `bottom--`; `if (left <= right)` left column phir `left++`; 1 se gino, `k` par ruko, walk pehle khatam ho to `-1` print karo.

**Spiral ek sikudte rectangle ke chaaron taraf 4 seedhi walks hai: har walk ke baad uski boundary khiskao, wapas chalne se pehle phir check karo, aur ise ek akeli row aur ek akele column par test karo.**
