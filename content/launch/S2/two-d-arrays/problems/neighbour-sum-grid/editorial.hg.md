## Samasya

**Hume `n` rows aur `m` columns ka ek grid milta hai. Hume function `neighbourSums(g)` se ek naya grid lautana hai jisme har cell me uske zyada se zyada 4 neighbours ka sum ho, cell khud nahi.**

```text
Input                Output
3 3                  -1 9 -3
2 -1 3               11 -2 4
0 4 -2               1 6 -1
5 1 -3
```

Centre ko `-1 + 1 + 0 + (-2) = -2` milta hai. Uska apna `4` nahi judta.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` aur `m` milte hain, phir `m` munafon wali `n` lines. Line `r` row `r` hai.
- Neighbours wo cells hain jo theek **upar, neeche, left aur right** hain. Map ke bahar ki jagah kuch nahi jodti.
- **Cell khud nahi judta**. Sirf uske neighbours.
- Har sum **asli** munafon se banna chahiye. Isiliye jawab ek **doosre grid** me jaata hai.
- Hum **naya grid lautate hain**. Harness use print karta hai, har line me ek row.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<vector<int>> neighbourSums(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<vector<int>> s(n, vector<int>(m, 0));
    // for every cell: add its neighbours from g, write into s
    return s;
}
```

`g` ke aage ka `const` ek vaada hai: ye function map ko sirf padhega. Compiler is vaade ko pakka karta hai, isliye hum galti se `g` nahi badal sakte.

### Map ke baare me sawaal

- Kya map khaali ho sakta hai? **Nahi**. Kam se kam 1 cell hota hai.
- Kitna bada ho sakta hai? **500 rows, 500 columns tak, aur zyada se zyada 5·10^4 cells.**
- Kya ye ek hi row ya ek hi column ka ho sakta hai? **Haan**.

### Munafon ke baare me sawaal

- Kya munafa negative ho sakta hai? **Haan**. Nuksaan.
- Ek munafa kitna bada hai? **-10^6 se 10^6 tak.**
- Kya 64-bit sums chahiye? **Nahi**. Ek sum me zyada se zyada 4 values hain, isliye wo -4·10^6 aur 4·10^6 ke beech hai. 32-bit `int` ise aaram se rakhta hai.

> **Note:** Type chunne se pehle gino ki ek sum me kitni values jaati hain. Yahan 4 hain, `n · m` nahi, isliye `int` safe hai.

### Output ke baare me sawaal

- `m` numbers wali `n` lines, single spaces ke saath. 1 × 1 map ka koi neighbour nahi, isliye wo `0` print karta hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
3 3
2 -1 3        -1 9 -3
0 4 -2   ->   11 -2 4
5 1 -3        1 6 -1
```

**Kyun ye example?** Isme 2 neighbours wale corners hain, 3 wale kinare ke cells hain, 4 wala centre hai, aur negative values hain. Har tarah ka cell yahan hai.

```text
2 2
1 2           5 5
3 4      ->   5 5
```

**Kyun ye example?** Har cell ko `5` milta hai. Par agar hum chalte-chalte jawab `g` me likhein, to cell `(0, 1)` apne left me purane `1` ki jagah naya `5` jodta hai, aur `9` paata hai. Ye example in-place wali galti pakadta hai.

```text
1 1
7        ->   0
```

**Kyun ye example?** Ek cell ka koi neighbour nahi, isliye sum khaali hai aur jawab `0` hai, `7` nahi.

Haath se chalane ke liye hum pehla example lenge. Nau cells teeno tarah ke cells dekhne ke liye kaafi hain, aur aankh se jaanchne laayak chhote bhi.

Kuch observations:

- `(r, c)` ke 4 neighbours `(r - 1, c)`, `(r + 1, c)`, `(r, c - 1)` aur `(r, c + 1)` hain.
- Har neighbour ko bounds check `0 <= nr < n` aur `0 <= nc < m` paar karna hai.
- Har cell ka jawab sirf `g` par tika hai, doosre jawabon par kabhi nahi. Isliye `s` kis kram me bharte hain, fark nahi padta, jab tak hum `g` me kabhi nahi likhte.

### Brute force

Sabse seedha idea: har cell ke liye map ke **har** cell par chalo aur wo jodo jo theek ek kadam door hain, yaani `abs(r - r2) + abs(c - c2) == 1`.

```python
for r in range(n):
    for c in range(m):
        total = 0
        for r2 in range(n):
            for c2 in range(m):
                if abs(r - r2) + abs(c - c2) == 1:
                    total += g[r2][c2]
        s[r][c] = total
```

Ye sahi hai. Dhyaan do ki `abs(...) + abs(...) == 1` cell ko khud bhi chhod deta hai, kyunki cell ke liye ye jod 0 hai. Par `n · m` me se har cell saare `n · m` cells chalta hai: 5·10^4 cells par ye 2.5·10^9 kadam hain.

### Optimal

Hum lesson ke **dr/dc pattern** se seedhe 4 neighbours par jaate hain, aur ek doosre grid me likhte hain.

```python
dr = [-1, 1, 0, 0]
dc = [0, 0, -1, 1]

def neighbour_sums(g):
    n = len(g)
    m = len(g[0])
    s = [[0] * m for _ in range(n)]
    for r in range(n):
        for c in range(m):
            total = 0
            for k in range(4):
                nr = r + dr[k]
                nc = c + dc[k]
                if nr < 0 or nr >= n or nc < 0 or nc >= m:
                    continue
                total += g[nr][nc]
            s[r][c] = total
    return s
```

Python me `[[0] * m for _ in range(n)]` `n` alag rows banata hai. `[[0] * m] * n` likhne se **ek hi** row ke `n` naam ban jaate, aur ek likhne se har row badal jaati.

Chalo pehle example par haath se chalate hain, `(0, 0)` se shuru karke:

- `(0, 0)`: upar aur left bahar hain. Neeche `0` hai, right `-1` hai. `total = -1`.
- `(0, 1)`: neeche `4`, left `2`, right `3`. `total = 9`.
- `(0, 2)`: neeche `-2`, left `-1`. `total = -3`.
- `(1, 0)`: upar `2`, neeche `5`, right `4`. `total = 11`.
- `(1, 1)`: upar `-1`, neeche `1`, left `0`, right `-2`. `total = -2`.
- `(1, 2)`: upar `3`, neeche `-3`, left `4`. `total = 4`.
- `(2, 0)`: upar `0`, right `1`, to `1`. `(2, 1)`: upar `4`, left `5`, right `-3`, to `6`. `(2, 2)`: upar `-2`, left `1`, to `-1`.

Rows `-1 9 -3`, `11 -2 4` aur `1 6 -1` hain, jo milta hai.

Ek galat raasta dekhne laayak hai: "Doosra grid kyun banayein? Bas `g[r][c] = total` likh dete hain." Hamare example me `(0, 0)` `-1` ban jaata hai. Phir `(0, 1)` apna left neighbour jodta hai, jo ab `2` nahi `-1` hai, aur `9` ki jagah `6` paata hai. Baad ka har cell purani aur nayi values ka mel padhta hai. **Seekh: jab har nayi value purani values se banti hai, to purana grid chhuo mat aur naye me likho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `total` har cell ke liye 0 se shuru hota hai, `g[r][c]` se nahi? Haan.
- Kya bounds check ke chaaron hisse hain? Haan.
- Kya hum sirf `g` se padhte hain aur sirf `s` me likhte hain? Haan.
- Kya hum `s` lautate hain, `g` nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko cell-cell karke dekhte hain: `g` ki asli row waisi hi rehti hai, aur `s` ki nayi row bharti jaati hai.

[[visual:neighbour-sum-dry-run]]

### Time complexity kya hai?

Har cell zyada se zyada 4 neighbours jodta hai, isliye Time complexity `O(n · m)` hai. Padhna aur print karna bhi `O(n · m)` hai.

### Space complexity kya hai?

Doosre grid `s` ke liye `O(n · m)` extra. Sirf purani values padhne ki ye keemat hai.

### Dilchasp observations

- Doosra grid kram ki ek tedhi samasya ko samasya hi nahi rehne deta: cells ka koi bhi kram wahi jawab deta hai.
- Yahi idea kai grid simulations me aata hai, jaise "har second har cell apne neighbours se value leta hai". Sab ek purana grid aur ek naya grid use karte hain.
- Cell aur uske neighbours ka sum bas hamara jawab plus `g[r][c]` hai. Statement me chhota badlav code ki ek line hilata hai.

### Aam galtiyan

- Sums ko `g` me hi likhna, jisse baad ke cells munafon ki jagah sums padhte hain.
- `total` ko `g[r][c]` se shuru karna, jo cell ko khud jod deta hai.
- Python me naya grid `[[0] * m] * n` se banana, jisse saari rows ek hi shared list hoti hain.

### Hamare tests kaunse edge cases jaanchte hain

1 × 1 map, ek row, ek column, zeros ka map, akela non-zero cell, 0 me cancel hone wale sums, sabse bada aur sabse chhota sum `4000000` aur `-4000000`, aur 5·10^4 cells wale maps.

### Interview follow-ups

- "Bina doosre grid ke karo." Upar wali row aur left wale cell ki purani value overwrite karne se pehle variables me rakho, ya sirf do rows rakho: purani aur nayi.
- "Ab har cell ko uske neighbours ke average se badlo." Jodte waqt map ke andar ke neighbours gino, aur aakhir me bhaag do.

**Reflection se nayi seekh purane idea se judti hai: 4-neighbour loop pehle jaisa hi hai; naya ye hai ki hum kahan likhte hain, aur doosra grid purane aur naye ko alag rakhta hai.**
