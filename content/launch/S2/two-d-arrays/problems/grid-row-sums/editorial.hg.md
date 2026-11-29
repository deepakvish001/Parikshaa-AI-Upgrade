## Samasya

**Hume `n` rows aur `m` columns ka ek grid milta hai. Hume har row ka sum lautana hai, har row ka ek number, function `rowSums(g)` se.**

```text
Input                Output
2 4                  7
3 -1 4 1             18
5 9 -2 6
```

Row 0 hai `3 - 1 + 4 + 1 = 7`. Row 1 hai `5 + 9 - 2 + 6 = 18`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` aur `m` milte hain, phir `m` numbers ki `n` lines. **Line `r` hi row `r` hai**, yaani input pehle se row-row karke aata hai.
- Hume **`n` numbers lautane hain**, har row ke liye ek. Function ke andar print nahi karna; print harness karta hai.
- Jawab ka box `r` **sirf row `r` ka sum** hai. Koi row apne upar wali rows se kuch udhaar nahi le sakti.
- Numbers **negative** ho sakte hain, isliye sum negative ya 0 bhi ho sakta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> rowSums(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<int> sums(n, 0);
    // fill sums[r] for every row r
    return sums;
}
```

Loops abhi nahi pata. Par ye pata hai ki andar kya jaata hai (grid `g`), bahar kya aata hai (size `n` ka array `sums`), aur `n` aur `m` grid se hi kaise wapas milte hain.

### Grid ke baare me sawaal

- Kya grid khaali ho sakta hai? **Nahi**. Kam se kam 1 row aur 1 column hota hai.
- Kitna bada ho sakta hai? **500 rows aur 500 columns tak, aur zyada se zyada 10^5 cells.**
- Kya ye hamesha square hota hai? **Nahi**. `n` aur `m` alag ho sakte hain.

### Numbers ke baare me sawaal

- Kya number negative ho sakta hai? **Haan**. Ghaata ek negative munafa hai.
- Ek number kitna bada hai? **-10^6 se 10^6 tak.**
- Kya 64-bit sums chahiye? **Nahi**. Ek row me zyada se zyada 500 cells hain, to row sum -5·10^8 aur 5·10^8 ke beech rehta hai. Ye 32-bit `int` me aa jaata hai, jiski seema lagbhag 2.1·10^9 hai.

> **Note:** `int` ya `long long` chunne se pehle hamesha ye chhota sa guna karo: sabse badi value guna jitni values jod rahe ho. Yahan ye 500 guna 10^6 hai, jo safe hai.

### Output ke baare me sawaal

- `n` lines, har line par ek sum, rows kram se row 0 se. Ye kaam harness hamare liye karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2 4
3 -1 4 1     ->  7
5 9 -2 6     ->  18
```

**Kyun ye example?** Isme ek negative number hai, do rows hain, aur rows se zyada columns hain. Jo code `n` aur `m` ko mila deta hai, wo yahan fail hota hai.

```text
1 1
7            ->  7
```

**Kyun ye example?** Sirf ek cell. Row sum wahi cell hai. Ye jaanchta hai ki hamare loops kam se kam ek baar chalte hain.

```text
2 3
5 -5 0       ->  0
-3 3 0       ->  0
```

**Kyun ye example?** Dono rows ka sum 0 hai. Agar doosri row galti se pehli row ka total rakh le, tab bhi yahan 0 hi dikhega, isliye ye example akele us bug ko nahi pakad sakta. Hume non-zero sum wali rows bhi chahiye.

Haath se chalane ke liye hum pehla example lenge: do rows kaafi hain ye dekhne ke liye ki nayi row shuru hone par kya hota hai.

Kuch observations:

- Row sum me **row index `r` ruka rehta hai** aur **column index `c`** 0 se `m - 1` tak chalta hai.
- Har cell theek ek row ka hissa hai. Isliye har cell theek ek baar judta hai.
- Jab agli row par jaate hain, total ko **phir se 0 se shuru** hona chahiye.

### Brute force

Sabse seedha idea: har row `r` ke liye grid ke har cell par chalo aur sirf wo cells rakho jinki row `r` hai.

```python
for r in range(n):
    total = 0
    for row, value in cells:
        if row == r:
            total += value
    print(total)
```

Ye sahi hai. Par `n` me se har row ke liye ye saare `n · m` cells chalta hai, to `n · n · m` kadam hote hain. 500 × 200 grid ke liye ye 5·10^7 jaanch hai. Hum isse bahut behtar kar sakte hain, kyunki hume pehle se pata hai row `r` kahan hai: wo `g[r]` hai.

### Optimal

Hum row ko fix karte hain aur sirf uske columns par chalte hain. Ye lesson wala **row sum** pattern hai: row loop bahar, column loop andar.

```python
def row_sums(g):
    n = len(g)
    m = len(g[0])
    sums = [0] * n
    for r in range(n):
        total = 0
        for c in range(m):
            total += g[r][c]
        sums[r] = total
    return sums
```

Chalo pehle example par haath se chalate hain, jahan `n = 2` aur `m = 4`, row 0 se shuru karke:

- `r = 0`, `total = 0`. `c = 0`: `total = 0 + 3 = 3`. `c = 1`: `total = 3 + (-1) = 2`. `c = 2`: `total = 2 + 4 = 6`. `c = 3`: `total = 6 + 1 = 7`. To `sums[0] = 7`.
- `r = 1`, `total = 0` phir se. `c = 0`: `5`. `c = 1`: `14`. `c = 2`: `12`. `c = 3`: `18`. To `sums[1] = 18`.

Jawab `7` aur `18` hai, jo milta hai.

Ek galat raasta jo dekhna chahiye: bahut log `total = 0` ek hi baar, upar, `r` loop se pehle likhte hain. Hamare example par row 0 phir bhi `7` deti hai, par row 1 0 ki jagah `7` se shuru hoti hai aur `25` par khatam hoti hai. Output `7` aur `25` ban jaata hai: ek **running total**, row sum nahi. **Seekh: jo value ek row ki hai, use row loop ke andar, column loop se theek pehle, 0 karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya row loop bahar aur column loop andar hai? Haan.
- Kya `total = 0` row loop ke andar hai? Haan, column loop se theek pehle.
- Kya column loop `m` par rukta hai, `n` par nahi? Haan.
- Kya column loop khatam hone ke baad `total` ko `sums[r]` me rakhte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko cell-cell chalte dekhte hain: `total` ek row par kaise badhta hai, aur agli row ke liye kaise phir se shuru hota hai.

[[visual:row-sums-dry-run]]

### Time complexity kya hai?

`n · m` me se har cell ek baar judta hai, to time complexity `O(n · m)` hai. Grid padhna bhi `O(n · m)` hai, isliye isse behtar nahi ho sakta.

### Space complexity kya hai?

Array `sums` ke liye `O(n)` extra. Grid khud input hai.

### Dilchasp observations

- Variable ko 0 kahan kiya, isse tay hota hai ki wo kya ginta hai. Row loop ke andar wo ek row ginta hai; bahar wo ab tak ka sab kuch ginta hai.
- Input ka kram row-row hai, wahi kram jo hamare loops ka hai. Isiliye grid padhna loop ke andar loop hai.
- `n` aur `m` grid se wapas padhe ja sakte hain: C++ me `g.size()` aur `g[0].size()`, Java me `g.length` aur `g[0].length`.

### Aam galtiyan

- `total = 0` ko row loop se pehle rakhna, jisse running totals print hote hain.
- `n` se pehle `m` padhna. Numbers wahi hain, par galat lambai ki rows me kat jaate hain. Ye sirf square grid par sahi hai.
- Column loop ki seema `n` rakhna. Jab `n ≠ m`, ye cells chhod deta hai ya row ke bahar chala jaata hai.

### Edge cases jo hamare tests jaanchte hain

Ek cell, ek row, ek column, zeros ka grid, aisi rows jinka sum 0 hai, har cell `10^6` ya `-10^6` par, square aur non-square grids, aur 10^5 cells wale grids.

### Interview follow-ups

- "Ab har column ka sum print karo." Kaunsa loop bahar hai, wo badal do: `c` fix karo, `r` chalao.
- "Sabse bade sum wali row print karo." `sums` bharte waqt sabse accha sum aur uski row yaad rakho.

**Reflection naye idea ko purane se jodta hai: grid ki ek row bas ek array hai, aur row sum wahi array sum hai jo hum jaante hain, har row ke liye ek baar.**
