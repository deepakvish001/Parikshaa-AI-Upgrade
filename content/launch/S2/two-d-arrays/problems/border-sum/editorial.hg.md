## Samasya

**Hume `n` rows aur `m` columns ka ek grid milta hai. Hume uske bahari kinaare ke cells ka sum, har cell ek baar ginkar, function `borderSum(g)` se lautana hai.**

```text
Input                Output
3 4                  33
5 1 2 7
3 9 -4 6
8 0 2 -1
```

Upar ki row `15` deti hai, neeche ki row `9`, aur beech ki row sirf apne do sire, `3` aur `6`. Andar ke cells `9` aur `-4` kinaare par nahi hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` aur `m` milte hain, phir `m` numbers ki `n` lines.
- Cell `(r, c)` **kinaare par** hai jab `r == 0`, `r == n - 1`, `c == 0` ya `c == m - 1` ho. Ye wahi test hai jo humne lesson me dekha.
- **Har cell ek baar ginta hai.** Kona ek saath do taraf par hai, par wo ek hi plot hai.
- Khet **patla** ho sakta hai: ek row, ya ek column. Tab har cell kinaare par hai, aur "do taraf" ek hi line ho sakti hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long borderSum(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    long long total = 0;
    // add every border cell exactly once
    return total;
}
```

Hum ek number lautate hain. Mushkil jodna nahi hai; mushkil ye pakka karna hai ki koi cell do baar na jude aur koi chhoote nahi.

### Grid ke baare me sawaal

- Kya grid khaali ho sakta hai? **Nahi**. Kam se kam 1 row aur 1 column hota hai.
- Kitna bada ho sakta hai? **500 rows aur 500 columns tak, aur zyada se zyada 10^5 cells.**
- Kya `n` ya `m` 1 ho sakta hai? **Haan**. Hamare tests dono jaanchte hain.

### Numbers ke baare me sawaal

- Kya number negative ho sakta hai? **Haan**. Nuksaan negative hai, to jawab negative ya 0 ho sakta hai.
- Ek number kitna bada hai? **-10^6 se 10^6 tak.**
- Kya 64-bit chahiye? **Aa jaata hai, par bas kinaare par.** 500 × 200 khet me 1396 kinaare ke cells hain, to sum 1.4·10^9 tak pahunch sakta hai, jo `int` ki seema lagbhag 2.1·10^9 ke kareeb hai. Safe rehne ke liye hum `long long` lete hain.

### Output ke baare me sawaal

- Ek line par ek number. Harness use print karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3 4
5 1 2 7
3 9 -4 6     ->  33
8 0 2 -1
```

**Kyun ye example?** Isme teeno tarah ke cells hain: kone, saadhaaran kinaare ke cells, aur andar ke cells jinhe chhodna hai.

```text
1 5
4 -2 7 0 3   ->  12
```

**Kyun ye example?** Ek hi row hai. Wo ek saath upar ki row bhi hai aur neeche ki bhi. Jo program pehle "upar ki row" aur phir "neeche ki row" jodta hai, wo use do baar jodta hai aur `24` print karta hai.

```text
4 1
1
2            ->  10
3
4
```

**Kyun ye example?** Ek hi column hai. Uska baayan sira aur daayan sira ek hi cell hai, to har row use ek baar jode, do baar nahi.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- Pehli aur aakhri row **poori** kinaare par hain.
- **Beech ki row** (na pehli, na aakhri) me sirf do kinaare ke cells hain: `g[r][0]` aur `g[r][m - 1]`.
- Agar rows ko faisla karne do, to kone apne aap sambhal jaate hain: wo pehli ya aakhri row ke hain, aur beech ki rows unhe kabhi nahi chhooti.

### Brute force

Sabse seedha idea lesson ka test use karta hai: har cell par jao, aur agar wo kinaare par hai to use jodo.

```python
for r in range(n):
    for c in range(m):
        if r == 0 or r == n - 1 or c == 0 or c == m - 1:
            total += g[r][c]
```

Ye sahi hai, aur patle khet bhi sambhaal leta hai: har cell ek baar test hota hai, to zyada se zyada ek baar judta hai. Par ye andar ke har cell par sirf "nahi" kehne jaata hai. 300 × 300 khet ke liye ye 90000 tests hain, jabki kinaare ke cells 1200 se kam hain. Chalo sirf kinaare ko chhoote hain.

### Optimal

Rows par chalo. Pehli aur aakhri row har cell jodti hain. Beech ki row apna baayan sira jodti hai, aur daayan sira tabhi jab wo alag cell ho.

```python
def border_sum(g):
    n = len(g)
    m = len(g[0])
    total = 0
    for r in range(n):
        if r == 0 or r == n - 1:
            for c in range(m):
                total += g[r][c]
        else:
            total += g[r][0]
            if m > 1:
                total += g[r][m - 1]
    return total
```

Jab `n == 1` ho, row 0 "pehli" bhi hai aur "aakhri" bhi, par uske liye `if` ek hi baar chalta hai, to wo ek baar judti hai.

Chalo ise pehle example par haath se chalate hain, jahan `n = 3` aur `m = 4`, row 0 se shuru karke:

- `r = 0` pehli row hai: `5`, `1`, `2`, `7` jodo. `total = 15`.
- `r = 1` beech ki row hai: baayan sira `3` jodo, to `total = 18`, phir daayan sira `6`, to `total = 24`.
- `r = 2` aakhri row hai: `8`, `0`, `2`, `-1` jodo. `total = 33`.

Jawab `33` hai, jo mel khaata hai.

Ek galat mod jo dekhne laayak hai: bahut logon ka pehla idea hota hai "kinaare ki chaar taraf hain, to chaar lines jodo": poori upar ki row, poori neeche ki row, poora baayan column aur poora daayan column. Hamare example par ye `15 + 9 + 16 + 12 = 52` deta hai, `33` nahi. Baayan column `5 + 3 + 8` aur daayan column `7 + 6 - 1` dono me wo kone hain jo rows pehle hi jod chuki hain, to chaaron kone do baar gine jaate hain: `52 - 5 - 7 - 8 + 1 = 33`. **Seekh: jab kisi shape ke do hisse milte hain, tay karo ki milne wala point kiska hai. Yahan kone rows ke hain.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya beech ki row sirf `g[r][0]` aur `g[r][m - 1]` jodti hai? Haan.
- Ek row ho to kya wo ek baar judti hai? Haan, kyunki loop row 0 par ek baar jaata hai.
- Ek column ho to kya beech ki row apna akela cell ek baar jodti hai? Haan, `if (m > 1)` ki wajah se.
- Kya `total` `long long` hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain: kaunsi rows poori ginti hain, aur kaunsi sirf apne do sire jodti hain.

[[visual:border-sum-dry-run]]

### Time complexity kya hai?

Pehli aur aakhri row har ek `m` steps leti hai, aur har beech ki row zyada se zyada 2, isliye Time complexity `O(n + m)` hai. Grid padhne me phir bhi `O(n · m)` lagta hai.

### Space complexity kya hai?

`O(1)` extra: ek total aur do loop variables.

### Dilchasp observations

- Kinaare ke cells ki ginti `2 · m + 2 · (n - 2)` hai jab `n ≥ 2` aur `m ≥ 2`. Jab `n == 1` ho to ye `m` hai, aur jab `m == 1` ho to `n`.
- Contest me brute force aksar likhne me zyada safe hota hai: uska ek test kisi cell ko do baar nahi gin sakta.
- "Kona kiska hai" wala sawaal tab bhi aata hai jab tum kinaara print karte ho, ya grid me spiral me chalte ho.

### Aam galtiyan

- Chaar poori taraf jodna, jo har kone ko do baar ginta hai.
- Upar aur neeche ki row jodna jab wo ek hi row ho.
- `m == 1` par beech ki row ke dono sire jodna.
- Kinaare ka test `r == n` ya `c == m` likhna, jis par koi cell match nahi karta.

### Edge cases jo hamare tests jaanchte hain

Ek cell, ek row, ek column, sirf konon wala 2 × 2 khet, do rows wala khet, ek bada andar ka cell jise chhodna hai, sirf konon par values, negatives se bhara kinaara, aur aise khet jahan har value `10^6` ya `-10^6` hai.

### Interview follow-ups

- "Doosre ring ka sum karo, kinaare se ek kadam andar." Ye row 1 se row `n - 2` aur column 1 se column `m - 2` wale grid ka kinaara hai, patle rings ke liye wahi dhyaan rakhkar.
- "Kinaara clockwise print karo." Upar ki row baayen se daayen, daayan column neeche, neeche ki row daayen se baayen, baayan column upar, har kona ek baar.

**Reflection naye idea ko purane se jodta hai: kinaara kuch arrays ko jod kar bana hai, aur nayi skill bas itni hai ki jod ke points ek baar gino.**
