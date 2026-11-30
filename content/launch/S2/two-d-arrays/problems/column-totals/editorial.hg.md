## Samasya

**Hume `n` rows aur `m` columns ka ek grid milta hai. Hume har column ka sum lautana hai, ek line me `m` numbers, function `columnTotals(g)` se.**

```text
Input                Output
3 2                  10 9
4 7
1 0
5 2
```

Column 0 hai `4 + 1 + 5 = 10`. Column 1 hai `7 + 0 + 2 = 9`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` aur `m` milte hain, phir `m` numbers ki `n` lines. Input **row-row karke** aata hai, par hume jawab **column-column karke** chahiye.
- Hume **`m` numbers lautane hain**, har house ka ek. Ye zaroori hai: jawab me `m` numbers hain, `n` nahi.
- Jawab ka box `c` **column `c` ka sum** hai: cells `g[0][c]`, `g[1][c]`, ..., `g[n - 1][c]`.
- Points **negative** ho sakte hain, isliye total negative ya 0 ho sakta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> columnTotals(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<int> totals(m, 0);
    // fill totals[c] for every column c
    return totals;
}
```

Loops abhi nahi pata. Par ye pata hai ki andar kya jaata hai (grid `g`), bahar kya aata hai (size `m` ka array `totals`), aur har box 0 se shuru hota hai.

### Grid ke baare me sawaal

- Kya grid khaali ho sakta hai? **Nahi**. Kam se kam 1 row aur 1 column hota hai.
- Kitna bada ho sakta hai? **500 rows aur 500 columns tak, aur zyada se zyada 10^5 cells.**
- Kya ye hamesha square hota hai? **Nahi**. Yahan ye bahut maayne rakhta hai, jaise hum dekhenge.

### Numbers ke baare me sawaal

- Kya number negative ho sakta hai? **Haan**. Penalty negative hoti hai.
- Ek number kitna bada hai? **-10^6 se 10^6 tak.**
- Kya 64-bit totals chahiye? **Nahi**. Ek column me zyada se zyada 500 cells hain, to total -5·10^8 aur 5·10^8 ke beech, 32-bit `int` ke andar rehta hai.

### Output ke baare me sawaal

- Ek line, `m` numbers, single spaces, column 0 se column `m - 1` tak. Ye kaam harness hamare liye karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3 2
4 7
1 0          ->  10 9
5 2
```

**Kyun ye example?** Isme 3 rows hain par sirf 2 columns. Jo code rows jodta hai wo yahan 3 numbers print karta hai, aur jo code dono indexes mila deta hai wo grid ke bahar chala jaata hai.

```text
2 2
1 2
3 4          ->  4 6
```

**Kyun ye example?** Ye square hai, isliye koi index range ke bahar nahi jaata. Row sums `3 7` hain aur column sums `4 6`, to hum phir bhi rows aur columns ko alag pehchaan sakte hain.

```text
4 1
1
2
3            ->  10
4
```

**Kyun ye example?** Sirf ek column, isliye poora jawab ek number hai. Grid ka har cell usme jaata hai.

Haath se chalane ke liye hum pehla example lenge: ye chhota hai, aur iski shakal square nahi hai, jahan bugs chhupte hain.

Kuch observations:

- Column total me **column index `c` ruka rehta hai** aur **row index `r`** 0 se `n - 1` tak chalta hai.
- Cell hamesha **`g[r][c]`** likha jaata hai, pehle row. Sirf loops ka kram badalta hai, indexes ka kram kabhi nahi.
- Har cell theek ek column ka hissa hai, isliye har cell ek baar judta hai.

### Brute force

Sabse seedha idea: har column `c` ke liye grid ke har cell par chalo aur sirf wo cells rakho jinka column `c` hai.

```python
for c in range(m):
    total = 0
    for col, value in cells:
        if col == c:
            total += value
    answer.append(str(total))
```

Ye sahi hai. Par `m` me se har column saare `n · m` cells chalta hai, to `m · n · m` kadam hote hain. 180 × 500 grid ke liye ye 4.5·10^7 jaanch hai. Hume pehle se pata hai ki column `c` me kaunse cells hain, to seedha unhi par chalte hain.

### Optimal

Ye lesson wala **column sum** pattern hai: column loop bahar, row loop andar.

```python
def column_totals(g):
    n = len(g)
    m = len(g[0])
    totals = [0] * m
    for c in range(m):
        for r in range(n):
            totals[c] += g[r][c]
    return totals
```

Chalo pehle example par haath se chalate hain, jahan `n = 3` aur `m = 2`, column 0 se shuru karke:

- `c = 0`. `r = 0`: `totals[0] = 0 + 4 = 4`. `r = 1`: `4 + 1 = 5`. `r = 2`: `5 + 5 = 10`.
- `c = 1`. `r = 0`: `totals[1] = 0 + 7 = 7`. `r = 1`: `7 + 0 = 7`. `r = 2`: `7 + 2 = 9`.

Jawab `10 9` hai, jo milta hai.

Ek galat raasta jo dekhna chahiye: loops ko `for c` bahar aur `for r` andar likhne ke baad, `g[c][r]` likhna natural lagta hai, "bahar wala index pehle". Hamare example par pehla kadam `g[0][0] = 4` hai, theek, par phir aata hai `g[0][1] = 7` aur phir `g[0][2]`, aur row 0 me column 2 hai hi nahi. Java `ArrayIndexOutOfBoundsException` ke saath ruk jaata hai; C++ kachra padhta hai. **Seekh: cell hamesha `g[row][column]` hai. Loop ka kram badalne se index ka kram kabhi nahi badalta.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `totals` me `m` boxes hain, har column ka ek? Haan.
- Kya column loop bahar hai, `m` tak, aur row loop andar, `n` tak? Haan.
- Kya cell `g[r][c]` likha hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: kaunsa column fix hai, kaunsi row padhi ja rahi hai, aur har total kaise badhta hai.

[[visual:column-totals-dry-run]]

### Time complexity kya hai?

`n · m` me se har cell ek baar judta hai, to time complexity `O(n · m)` hai, grid padhne jitni hi.

### Space complexity kya hai?

Array `totals` ke liye `O(m)` extra.

### Dilchasp observations

- Loops doosri taraf se bhi chal sakte hain: `r` bahar, `c` andar, phir bhi `totals[c] += g[r][c]` ke saath. Har cell phir bhi apne column me jaata hai. Ye kram input ke saath chalta hai, aur bade grids par aksar tez hota hai kyunki memory row-row padhta hai.
- Row sum aur column sum me sirf ye fark hai ki kaunsa index fix hai. Wahi ek chunaav tay karta hai ki jawab me `n` numbers honge ya `m`.
- Square grids index ke bugs chhupa dete hain: kuch range ke bahar nahi jaata. Hamesha `n ≠ m` wala grid bhi test karo.

### Aam galtiyan

- Row-sum wale loops copy karna, jo `n` row totals print karta hai.
- `g[c][r]` likhna, jo `n ≠ m` hone par grid ke bahar jaata hai aur square grid par rows jod deta hai.
- `totals` ko size `m` ki jagah `n` ka banana.

### Edge cases jo hamare tests jaanchte hain

Ek cell, ek row, ek column, ek square grid, ek symmetric grid, aise columns jinka sum 0 hai, har cell `10^6` ya `-10^6` par, aur bahut chaude aur bahut lambe grids.

### Interview follow-ups

- "Kaunsa house jeeta?" `totals` me sabse badi value aur uska column dhoondho.
- "Row sums aur column sums dono print karo." Ek hi pass kaafi hai: `g[r][c]` ko `rowSum[r]` aur `colSum[c]` dono me saath jodo.

**Reflection naye idea ko purane se jodta hai: column ek array hai jo grid me neeche chalta hai, aur sirf fix index batata hai ki hum kaunsa array jod rahe hain.**
