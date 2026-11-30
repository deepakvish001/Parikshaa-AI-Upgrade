## Samasya

**Hume `n` rows aur `m` columns ka ek grid milta hai. Hume do functions se do naye grids lautane hain: `flipUpsideDown(g)`, jisme rows ulte kram me hon, aur `mirrorLeftRight(g)`, jisme har row ulti ho.**

```text
Input                Output
2 4                  3 9 4 6
7 1 8 2              7 1 8 2
3 9 4 6              2 8 1 7
                     6 4 9 3
```

Output ki pehli do lines ulta design hain. Aakhri do lines asli design ka mirror hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` aur `m` milte hain, phir `m` rang numbers wali `n` lines.
- **Ulta karna** **poori rows** hilata hai. Row `n - 1` pehle aati hai, row `0` aakhir me, aur har row ke andar ke numbers apna kram rakhte hain.
- **Mirror** **har row ke andar** numbers hilata hai. Har row right se left padhi jaati hai, aur rows apni jagah rehti hain.
- Dono roop **asli** design se bante hain. Mirror ulte grid ka mirror nahi hai.
- Hum **naye grids lautate hain**. Harness pehle ulta, phir mirror print karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<vector<int>> flipUpsideDown(const vector<vector<int>>& g) {
    vector<vector<int>> f;
    // add the rows of g, from the last to the first
    return f;
}

vector<vector<int>> mirrorLeftRight(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<vector<int>> mir(n, vector<int>(m));
    // fill every row of mir from the other end of the same row of g
    return mir;
}
```

Loops abhi nahi pata. Par ye pata hai ki har function `g` padhta hai, use kabhi badalta nahi, aur usi size ka grid lautata hai.

### Design ke baare me sawaal

- Kya design khaali ho sakta hai? **Nahi**. Kam se kam 1 row aur 1 column hota hai.
- Kitna bada ho sakta hai? **500 rows, 500 columns tak, aur zyada se zyada 5·10^4 cells.**
- Kya ye ek hi row ya ek hi column ka ho sakta hai? **Haan**. Tab do me se ek roop input jaisa hota hai.

### Rang numbers ke baare me sawaal

- Rang number kitna bada hai? **1 se 10^4 tak.** Hum sirf numbers hilate hain, jodte nahi, isliye `int` theek hai.
- Kya numbers dohra sakte hain? **Haan**. Ek row dono taraf se ek jaisi bhi padh sakti hai, aur tab uska mirror row jaisa hi hota hai.

> **Note:** Dohrayi values bugs chhupa sakti hain. Agar ek row dono taraf se ek jaisi padhti hai, to toota mirror aur sahi mirror ek hi line print karte hain. Acche tests ko alag-alag values wali rows chahiye.

### Output ke baare me sawaal

- `m` numbers wali `2 · n` lines, single spaces ke saath: pehle ulta, phir mirror.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
2 4
7 1 8 2       flip:   3 9 4 6 / 7 1 8 2
3 9 4 6       mirror: 2 8 1 7 / 6 4 9 3
```

**Kyun ye example?** Rows alag hain aur har row me 4 alag values hain, isliye galat row kram ya adhoora mirror turant dikh jaata hai.

```text
1 5
1 2 3 4 5     flip:   1 2 3 4 5
              mirror: 5 4 3 2 1
```

**Kyun ye example?** 1 row ke saath ulta karna kuch nahi badalta. Ye saaf dikhata hai ki ulta rows hilata hai aur mirror columns.

```text
2 5
1 2 3 4 5     mirror: 5 4 3 2 1 / 10 9 8 7 6
6 7 8 9 10
```

**Kyun ye example?** Paanch columns. Jo mirror sirf pehla aur aakhri column badalta hai, wo `5 2 3 4 1` print karega. 3 columns par ye galti chhup jaati, kyunki tab sire badalna hi poora mirror hai.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- Ulta: naye grid ki row `r`, `g` ki row `n - 1 - r` hai. Column index nahi badalta.
- Mirror: naye grid ka cell `(r, c)` `g[r][m - 1 - c]` hai. Row index nahi badalta.
- Har formula ke dono sire jaancho: `r = 0` se `n - 1` milta hai, aur `r = n - 1` se `0`; `c = 0` se `m - 1`, aur `c = m - 1` se `0`.

### Brute force

Sabse seedha idea bhasha ka apna reverse use karta hai. Python me `g[::-1]` rows ki list aakhri se pehli tak hai, aur `row[::-1]` ek row right se left.

```python
flip = [row for row in g[::-1]]
mirror = [row[::-1] for row in g]
```

Ye sahi aur chhota hai. Par ye chhupa deta hai ki kaunsa index hilta hai, aur is samasya ka poora matlab wahi dekhna hai. C me aisa reverse nahi hai, aur interview me aksar loop khud likhne ko kaha jaata hai. To chalo index formulas haath se likhte hain.

### Optimal

Ulte ke liye hum arrays chapter ka **reverse loop** use karte hain, par rows par: `r` `n - 1` se `0` tak neeche jaata hai, aur har row poori copy hoti hai. Mirror ke liye hum har cell ko formula `g[r][m - 1 - c]` se bharte hain.

```python
def flip_upside_down(g):
    n = len(g)
    f = []
    for r in range(n - 1, -1, -1):
        f.append(list(g[r]))
    return f

def mirror_left_right(g):
    n = len(g)
    m = len(g[0])
    mir = [[0] * m for _ in range(n)]
    for r in range(n):
        for c in range(m):
            mir[r][c] = g[r][m - 1 - c]
    return mir
```

`list(g[r])` row ki copy banata hai. Iske bina naya grid apni rows `g` ke saath share karta, aur baad me ek me badlav doosre ko bhi badal deta.

Chalo pehle example par haath se chalate hain, jahan `n = 2` aur `m = 4`, ulte se shuru karke:

- `r = 1`: `3 9 4 6` copy karo. Ye naye grid ki row 0 hai.
- `r = 0`: `7 1 8 2` copy karo. Ye naye grid ki row 1 hai.

Ab mirror, cell `(0, 0)` se shuru karke:

- Row 0: `c = 0` `g[0][3] = 2` leta hai, `c = 1` `g[0][2] = 8`, `c = 2` `g[0][1] = 1`, `c = 3` `g[0][0] = 7`. To `2 8 1 7`.
- Row 1: `g[1][3] = 6`, `g[1][2] = 4`, `g[1][1] = 9`, `g[1][0] = 3`. To `6 4 9 3`.

Output milta hai. Dhyaan do ki `c + (m - 1 - c)` hamesha `m - 1 = 3` hai, bilkul array ke reverse loop ke `i + j = n - 1` jaisa.

Ek galat raasta dekhne laayak hai: "ulta matlab reverse", isliye kuch log **har row** reverse kar dete hain. Hamare example par pehla hissa tab `2 8 1 7` aur `6 4 9 3` print karta hai. Ye mirror hai, ulta nahi: rows ne jagah badli hi nahi. **Seekh: reverse karne se pehle poochho ki kya reverse kar rahe ho. Rows ki list aur ek row ke andar ke numbers do alag arrays hain.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya ulta loop `n - 1` se shuru hota hai aur jab tak `r >= 0` hai chalta hai? Haan.
- Kya ulta har row poori copy karta hai, uska kram badle bina? Haan.
- Kya mirror `0` se `m - 1` tak **har** column bharta hai? Haan.
- Kya dono functions asli `g` padhte hain, ek doosre ka result nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: pehle ulta neeche se upar poori rows leta hai, phir mirror har cell ko uski row ke doosre sire se bharta hai.

[[visual:flip-rows-dry-run]]

### Time complexity kya hai?

Ulta `m` numbers ki `n` rows copy karta hai, aur mirror `n · m` cells bharta hai, isliye Time complexity `O(n · m)` hai. Print karna bhi `O(n · m)` hai.

### Space complexity kya hai?

Har naye grid ke liye `O(n · m)` extra. Task naye grids lautane ko kehta hai, isliye ye jagah chahiye.

### Dilchasp observations

- Ulta karna ek aise array ka reverse hai jiske boxes rows hain. Mirror har row ka reverse hai. Ek idea, do level par.
- Mirror do baar karne se asli wapas mil jaata hai. Ulte ke liye bhi yahi sach hai.
- Ulta karke phir mirror karne se design 180 degree ghoom jaata hai. Is chapter ke aage ke rotate problems theek isi par bante hain.

### Aam galtiyan

- Jab task rows ko ulte kram me maangta hai, tab har row reverse karna.
- Sirf pehla aur aakhri column badalna, jo poora mirror sirf `m <= 3` par hai.
- Asli ki jagah ulte grid ka mirror karna.
- `g[r][m - c]` likhna, jo `c = 0` par aakhri box se ek aage padhta hai.

### Hamare tests kaunse edge cases jaanchte hain

1 × 1 design, ek row, ek column, dono taraf se ek jaisi padhne wali rows, ek hi dohrayi value wali rows, har value barabar, 3 columns (jahan sirf-sire wala swap chhup jaata hai), 5 ya zyada columns, aur 5·10^4 cells wale designs.

### Interview follow-ups

- "Grid ko jagah par ulta karo, bina naye grid ke." Row `r` ko row `n - 1 - r` se swap karo, par sirf pehli aadhi rows ke liye.
- "Grid ko 90 degree ghumao." Naya cell purane se likho: clockwise ghumane par naye grid ki row `c` me `g` ka column `c` hota hai, neeche se upar padha hua.

**Reflection se nayi seekh purane idea se judti hai: grid ko ulta aur mirror karna wahi array reverse hai jo hum jaante hain, ek baar rows ki list par aur ek baar har row ke andar.**
