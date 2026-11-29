## Samasya

**Har khet ke liye hume `n` rows aur `m` columns ki ek grid milti hai. Uske kone ke cells ka jod print karna hai, har cell ek baar gin kar, tab bhi jab khet ek akeli row, ek akela column ya ek akela plot ho.**

```text
Input          Output
3              29
3 4            42
5 1 2 8        10
3 9 9 4
6 2 7 10
1 1
42
1 3
7 100 3
```

3 × 4 khet ke chaar kone hain, `5 + 8 + 6 + 10 = 29`. 1 × 1 khet me ek plot hai, 42. 1 × 3 khet ke sirf do kone hain, uske sire: `7 + 3 = 10`.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. "Rows", "columns" aur "kone" ek 2D array aur dhyaan se likhe indexes ki taraf ishaara karte hain.

Chalo statement ko uske **key parts** me todte hain:

- Hume `t` **khet** milte hain. Har ek `n` rows aur `m` columns ki apni grid hai.
- Kone wo cells hain jo **pehli ya aakhri row** me aur **pehle ya aakhri column** me hain.
- Har plot **ek baar** gina jaata hai. Patle khet me chaar se kam kone hote hain.
- Values `10^9` tak jaati hain, aur unme se chaar milkar `4·10^9` banti hain, jo 32-bit `int` se zyada hai.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
int main() {
    // read t
    // for each field: read n and m, read the n x m grid
    //     corner rows: {0} or {0, n - 1}; corner columns: {0} or {0, m - 1}
    //     add g[r][c] for every pair, in a long long
    //     print the total
    return 0;
}
```

### Input ke baare me sawaal

- Kya `n` ya `m` 1 ho sakta hai? **Haan**. Samasya ka dil yahi hai.
- Kya khet khaali ho sakta hai? **Nahi**. Dono kam se kam 1 hain.
- Kya kisi plot me 0 ya negative number ho sakta hai? **Nahi**. Har value 1 se `10^9` tak hai.

### Output ke baare me sawaal

- Har khet ka ek number. Ye `4·10^9` tak pahunch sakta hai, isliye 64 bits chahiye.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2 3:  1 50 2
      3 50 4      ->  1 + 2 + 3 + 4 = 10
```

**Kyun ye example?** Ye normal case hai: chaar alag kone. Beech ke bade cells kone nahi hain, isliye wo chhoot jaate hain.

```text
1 5:  4 9 9 9 6   ->  4 + 6 = 10
5 1:  4 9 9 9 6 (one per row)   ->  10
```

**Kyun ye example?** Ek akeli row. Upar-baayan aur neeche-baayan kona ek hi plot hai, aur dono daayein kone bhi. Sirf do plots, har ek ek baar.

```text
1 1:  7           ->  7
```

**Kyun ye example?** Kone ke chaaron naam usi ek plot ki taraf ishaara karte hain. Use ek baar jodna hai, chaar baar nahi.

Kuch observations:

- Kone ki rows `0` aur `n - 1` hain. Jab `n = 1` ho, to ye **ek hi** row hai, isliye kone ki rows ki list bas `[0]` hai.
- Columns ke liye `m` ke saath yahi baat hai.
- Kone ki ek row aur kone ke ek column ki har jodi ek kone ka plot hai, aur alag jodiyan alag plots hain. To 1, 2 ya 4 plots nikalte hain, bina dohraav ke.

### Brute force

Har plot par chalo aur poochho: kya ye kone ki row me hai **aur** kone ke column me?

```python
for r in range(n):
    for c in range(m):
        if (r == 0 or r == n - 1) and (c == 0 or c == m - 1):
            total += g[r][c]
```

Ye sahi hai, aur kyunki har plot padhna hi hai, ye dheema bhi nahi hai. Iski kamzori saafgoi hai: jaanch ek double loop ke andar baithi hai, aur ye chhupa deti hai ki patli grid *kyun* chalti hai.

### Optimal

Do chhoti lists banao, phir jodiyan jodo:

- `rows = [0]` agar `n == 1`, warna `[0, n - 1]`.
- `cols = [0]` agar `m == 1`, warna `[0, m - 1]`.
- `rows` ke har `r` aur `cols` ke har `c` ke liye: `total += g[r][c]`.

Chalo pehle sample par haath se chalate hain, khet 0 se shuru karke:

- Khet 0: `n = 3, m = 4`, isliye `rows = [0, 2]`, `cols = [0, 3]`.
- `(0, 0)`: 5, total 5. `(0, 3)`: 8, total 13.
- `(2, 0)`: 6, total 19. `(2, 3)`: 10, total 29.
- Khet 1: `1 × 1`, isliye `rows = [0]`, `cols = [0]`. Sirf `(0, 0)`: 42.
- Khet 2: `1 × 3`, isliye `rows = [0]`, `cols = [0, 2]`. `7 + 3 = 10`.

Ek galat mod jo dekhne layak hai: hum `g[0][0] + g[0][m - 1] + g[n - 1][0] + g[n - 1][m - 1]` likh kar aage badh jaate hain. 1 × 1 khet par ye `42 · 4 = 168` print karta hai, aur 1 × 3 khet par `7 + 3 + 7 + 3 = 20`. **Seekh: jab koi formula cells ko position se naam deta hai, to poochho ki kya hota hai jab do positions ek hi cell hon.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya aakhri row `n - 1` aur aakhri column `m - 1` hai, `n` aur `m` nahi? Haan.
- Kya `n == 1` ek kone ki row deta hai, aur `m == 1` ek kone ka column? Haan.
- Kya total `long long` (Java me `long`) hai? Haan.
- Kya har khet poora padha gaya, chahe hum sirf uske kone use karein? Haan, warna agla khet galat jagah se shuru hota.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har kone ka plot total me judta hai, aur har khet apne jawab ke saath khatam hota hai.

[[visual:grid-corner-sums-dry-run]]

### Time complexity kya hai?

Grid padhne me `O(n · m)` lagta hai, aur jawab khud zyada se zyada 4 jod leta hai, isliye Time complexity har khet ki `O(n · m)` hai, kul `O(2·10^5)`.

### Space complexity kya hai?

Grid rakhne ke liye `O(n · m)`. Hum ise rakhna chhod bhi sakte hain aur padhte waqt hi value jod sakte hain, agar uski row aur column kone hain.

### Dilchasp observations

- "Chaar kone" chaar **naam** hain, hamesha chaar **cells** nahi.
- Pehle alag rows aur columns ki list banane se saare special cases ek saath hat jaate hain.
- Jab poora input padhna hi hai, to ek seedha loop aksar pehle se optimal hota hai.

### Aam galtiyan

- Hamesha chaar cells jodna.
- Aakhri cell ke liye `g[n][m]` likhna.
- `int` me jodna, jo `4·10^9` par overflow hota hai.

### Hamare tests kin edge cases ko jaanchte hain

1 × 1 khet, akeli rows aur akele columns (`1 × 200000` aur `200000 × 1` bhi), 2 × 1 aur 1 × 2 khet, beech me badi values jinhe chhodna hai, aur `10^9` ke chaar kone.

### Interview follow-ups

- "Poori boundary ka jod, har cell ek baar." Pehli aur aakhri rows jodo, phir pehle aur aakhri columns unke sire ke cells ke bina, phir se patli grids par dhyaan dete hue.
- "Sub-rectangles par kone ke kai queries ka jawab do." Wahi idea, `0, n - 1, 0, m - 1` ki jagah `r1, r2, c1, c2` ke saath.

**Reflection naye idea ko purane se jodta hai: ye grids chapter ki 2D indexing hai, aur saath me sabse chhote inputs test karne ki purani aadat.**
