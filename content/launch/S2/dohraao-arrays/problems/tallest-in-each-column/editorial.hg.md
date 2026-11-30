## Samasya

**Hume heights ka ek `n × m` grid milta hai. Har column ke liye uske sabse lambe student ka row number (1 se) print karna hai, tie par sabse aage wali row.**

```text
Input              Output
4 3                2 3 4
150 162 148
171 158 148
171 165 139
160 165 152
```

Column 1 me `150, 171, 171, 160` hain. Rows 2 aur 3 171 par barabar hain, aur row 2 aage hai, isliye pehla jawab 2 hai.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Revision set me pattern shabdon me chhupa hota hai. "Rows aur columns" grid kehta hai; "sabse lamba, aur kahan" max ke saath index kehta hai; "har column ke liye" batata hai ki kaunsa loop bahar jaata hai.

Chalo statement ko uske **key parts** me todte hain:

- Hume `m` heights ki `n` **rows** milti hain. Row 1 grid ki **pehli line** hai.
- Jawab **har column ka** hai, isliye output me `m` numbers hain, `n` nahi. Ye zaroori hai.
- Jawab ek **row number** hai, height nahi.
- Rows **1 se** gini jaati hain, boxes 0 se.
- **Tie** par **sabse chhota** row number jeet-ta hai.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
int main() {
    // read n and m, read the grid g[r][c]
    // for each column c:
    //     find the box row of the tallest in column c
    //     print it + 1
    return 0;
}
```

### Grid ke baare me sawaal

- Kya grid me ek hi row ho sakti hai? **Haan**. Tab har jawab 1 hai.
- Kya ek hi column ho sakta hai? **Haan**. Tab ek hi jawab hai.
- Kitna bada? **`n · m ≤ 10^5`**, to `n` `10^5` ho sakta hai `m = 1` ke saath, ya ulta.

### Heights ke baare me sawaal

- Range? **90 se 200.** `int` kaafi hai, aur hum sirf compare karte hain.
- Kya ek column me heights dohra sakti hain? **Haan**, aksar. Tie ka niyam maayne rakhta hai.

### Output ke baare me sawaal

- Ek line, 1 se `n` tak ke `m` numbers, single spaces.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
150 162 148
171 158 148
171 165 139
160 165 152      ->  2 3 4
```

**Kyun ye example?** Har column kuch jaanchta hai: beech me tie (column 1), neeche tie (column 2), aur aakhri row me jeetne wala (column 3).

```text
140 140
140 139
141 140          ->  3 1
```

**Kyun ye example?** Grid me 3 rows aur 2 columns hain. Jo code columns ki jagah rows par chalta hai wo 3 numbers print karta hai, to output ki shakal hi bug bata deti hai.

```text
150
150
150              ->  1
```

**Kyun ye example?** Har height barabar hai. Sirf tie ka niyam faisla karta hai, aur jawab sabse aage ki row honi chahiye.

Kuch observations:

- Ek column boxes `g[0][c], g[1][c], ..., g[n - 1][c]` hai. Sirf **pehla** index hilta hai.
- Ye "max ke saath index" wala pattern hai, har column ke liye ek baar.
- "Tie par pehla" ka matlab hai ki baad wali row ko jagah lene ke liye **strictly** lamba hona padega.

### Brute force

Har column ko apni list me copy karo, sabse badi height dhoondho, phir list me uski pehli row khojo:

```python
for c in range(m):
    col = [g[r][c] for r in range(n)]
    top = max(col)
    ans.append(str(col.index(top) + 1))
```

Ye sahi hai, aur `n · m ≤ 10^5` ke saath kaafi tez bhi hai. Par ye har column ki copy banata hai aur us par do baar chalta hai. Hum ise ek hi walk me, bina copy ke, kar sakte hain.

### Optimal

Column `c` ko **bahar** wale loop me rakho. Andar `best` rakho, ab tak ke sabse lambe ki box row, jo row 0 se shuru hoti hai. `r = 1 .. n - 1` par chalo, aur `best` ko sirf tab hilao jab `g[r][c] > g[best][c]` ho. Andar wale loop ke baad is column ka jawab `best + 1` hai.

```python
for c in range(m):
    best = 0
    for r in range(1, n):
        if g[r][c] > g[best][c]:
            best = r
    ans.append(best + 1)
```

Chalo pehle sample par haath se chalate hain, column 0 se shuru karke:

- Column 0: `best = 0` (150). Row 1: `171 > 150`, to `best = 1`. Row 2: `171 > 171`? Nahi. Row 3: `160 > 171`? Nahi. Jawab `1 + 1 = 2`.
- Column 1: `best = 0` (162). Row 1: `158 > 162`? Nahi. Row 2: `165 > 162`, to `best = 2`. Row 3: `165 > 165`? Nahi. Jawab 3.
- Column 2: `best = 0` (148). Row 1: `148 > 148`? Nahi. Row 2: `139 > 148`? Nahi. Row 3: `152 > 148`, to `best = 3`. Jawab 4.

Line `2 3 4` hai, expected output.

Ek galat mod jo dekhne layak hai: hum jaana-pehchana loop likh dete hain, `r` bahar aur `c` andar, kyunki grid hum aise hi padhte hain. Tab code har **row** ka sabse lamba dhoondhta hai aur pehle sample par `2 1 1 2` print karta hai, teen columns ke liye chaar numbers. Doosri fisalan `>=` hai: column 0 ki row 2 par `171 >= 171` `best` ko peeche le jaata hai, aur line `3 4 4` ban jaati hai. **Seekh: jawab jis cheez ke "har ek ke liye" hai, wo loop bahar jaata hai, aur strict `>` pehle ko rakhta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `c` bahar wala loop hai, `m` kadmon ke saath? Haan.
- Kya `best` **har** column ke liye 0 se dobara shuru hota hai? Haan, bahar wale loop ke andar.
- Kya comparison `g[r][c] > g[best][c]` hai, strict? Haan.
- Kya hum `best + 1` print karte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: `best` har column me neeche chalta hai aur jawab bharte jaate hain.

[[visual:tallest-column-dry-run]]

### Time complexity kya hai?

Har cell ek baar compare hota hai, isliye Time complexity `O(n · m)` hai, input ke size jitni.

### Space complexity kya hai?

Grid rakhne ke liye `O(n · m)`, aur jawabon ke liye `O(m)`. Walk ko khud sirf `best` chahiye.

### Dilchasp observations

- Grid padhna row-dar-row hota hai, par jawab dena column-dar-column. Dono loops ka ek jaisa hona zaroori nahi.
- `best` ek **row** rakhta hai, height nahi. Row se height hum hamesha `g[best][c]` se wapas le sakte hain.
- C reference grid ko ek seedhe array me rakhta hai, jahan cell `(r, c)` `r * m + c` par hai. Wahi walk, alag pata.

### Aam galtiyan

- Columns ki jagah rows par chalna.
- `>` ki jagah `>=`.
- `best` ko `+ 1` ke bina print karna.
- `best` ko ek hi baar, column loop ke bahar, shuru karna.

### Hamare tests kin edge cases ko jaanchte hain

Ek cell, ek row, `10^5` rows ka ek column, `10^5` columns ki ek row, har height barabar, upar, beech aur neeche tie, aur aisa grid jahan aakhri row har column jeet-ti hai.

### Interview follow-ups

- "Sabse chhota print karo." Comparison ko `<` kar do.
- "Poore grid ka sabse lamba, uski row aur column ke saath." Ek double loop, do saved indexes ke saath.

**Reflection naye idea ko purane se jodta hai: ye traversal ka max-ke-saath-index pattern hai, grid ke har column me neeche chalaya hua.**
