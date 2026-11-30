## Samasya

**Hume `n` rows aur `m` columns ka ek grid milta hai. Hume `m` rows aur `n` columns ka ek naya grid lautana hai, jisme row `c` purane grid ka column `c` ho, function `transpose(g)` se.**

```text
Input                Output
2 3                  11 21
11 12 13             12 22
21 22 23             13 23
```

Purane chart ka column 0 hai `11, 21`, to wo pehli line ban jaata hai. Column 1 hai `12, 22` aur column 2 hai `13, 23`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` aur `m` milte hain, phir `m` numbers ki `n` lines. Input **row-row karke** aata hai.
- Hume ek **naya grid** lautana hai, aur uska shape **`m × n`** hai, `n × m` nahi. Output me lines ki ginti `m` hai.
- Purane grid ki row `r`, column `c` wala cell naye grid ki **row `c`, column `r`** me jaata hai. Dono indexes jagah badal lete hain.
- Koi number nahi badalta. Hum sirf numbers ko nayi jagah le jaate hain, isliye koi sum nahi aur overflow ki chinta nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<vector<int>> transpose(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<vector<int>> t(m, vector<int>(n));
    // copy every cell of g into its new place in t
    return t;
}
```

Sabse zaroori line pehle hi likh di gayi hai: `t` **`n` ki `m` rows** se bana hai. Is problem ke zyaadatar bugs isi line ko galat likhne se aate hain.

### Grid ke baare me sawaal

- Kya grid khaali ho sakta hai? **Nahi**. Kam se kam 1 row aur 1 column hota hai.
- Kitna bada ho sakta hai? **500 rows aur 500 columns tak, aur zyada se zyada 10^5 cells.**
- Kya ye hamesha square hota hai? **Nahi**. Yahi poori mushkil hai, jaise hum dekhenge.

### Numbers ke baare me sawaal

- Number kya ho sakta hai? **0 se 10^5 tak ka roll number, jahan 0 khaali seat hai.**
- Kya hum koi number badalte hain? **Nahi**. Har number ek baar print hota hai, nayi jagah par.

### Output ke baare me sawaal

- `n` numbers ki `m` lines, single spaces, aakhir me koi space nahi. Harness hamare function ka lautaya grid print karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2 3
11 12 13     ->  11 21
21 22 23         12 22
                 13 23
```

**Kyun ye example?** Ye square nahi hai: 2 rows 3 lines ban jaati hain. Numbers khud batate hain ki wo kahan se aaye: `21` row 2, seat 1 hai, aur wo line 1, jagah 2 par pahunchta hai.

```text
2 2
1 2          ->  1 3
3 4              2 4
```

**Kyun ye example?** Ye square hai, to shape nahi badalta. Sirf `2` aur `3` jagah badalte hain; diagonal ke cells apni jagah rehte hain.

```text
1 4
7 0 3 9      ->  7
                 0
                 3
                 9
```

**Kyun ye example?** Ek row ek column ban jaati hai. Ye dikhata hai ki output lines ki ginti `m` hai, aur khaali seat `0` bhi baaki numbers ki tarah hi chalti hai.

Haath se chalane ke liye hum pehla example lenge, kyunki uska shape badalta hai.

Kuch observations:

- `g[r][c]` jaata hai `t[c][r]` me. Ise padho "dono indexes badal do".
- Jin cells me `r == c` hai, wo apni jagah rehte hain. Baaki har cell hilta hai.
- Ise do baar karo to original grid wapas mil jaata hai.

### Brute force

Sabse seedha idea statement ke shabdon ke saath chalta hai: "line `c` column `c` hai". Har column `c` ke liye poora grid chalo aur wo cells ikattha karo jinka column `c` hai.

```python
for c in range(m):
    line = []
    for col, value in cells:
        if col == c:
            line.append(value)
    print(" ".join(line))
```

Ye sahi hai, kyunki cells row ke kram me rakhe gaye hain. Par `m` me se har column saare `n · m` cells chalta hai, to ye `m · n · m` steps karta hai. 200 × 500 grid ke liye ye 2.5·10^7 checks hain. Hume theek pata hai ki har cell kahan jaata hai, to use seedha wahin bhejte hain.

### Optimal

`m` rows aur `n` columns ka `t` banao. `g` ke har cell par ek baar chalo aur use uski nayi jagah copy karo.

```python
def transpose(g):
    n = len(g)
    m = len(g[0])
    t = [[0] * n for _ in range(m)]
    for r in range(n):
        for c in range(m):
            t[c][r] = g[r][c]
    return t
```

Chalo ise pehle example par haath se chalate hain, jahan `n = 2` aur `m = 3`, to `t` me 2 ki 3 rows hain, shuru me sab 0:

- `r = 0`: `c = 0` `11` ko `t[0][0]` me rakhta hai. `c = 1` `12` ko `t[1][0]` me rakhta hai. `c = 2` `13` ko `t[2][0]` me rakhta hai.
- `r = 1`: `c = 0` `21` ko `t[0][1]` me rakhta hai. `c = 1` `22` ko `t[1][1]` me rakhta hai. `c = 2` `23` ko `t[2][1]` me rakhta hai.

Ab `t` hai `11 21 / 12 22 / 13 23`, jo mel khaata hai.

Ek galat mod jo dekhne laayak hai: kisi kitaab me transpose "in place" dikh sakta hai, yaani usi grid ke andar `g[r][c]` ko `g[c][r]` se swap karke. Ye square grid par chalta hai. Hamare 2 × 3 example par `r = 0, c = 2` ka swap `g[2][0]` maangta hai, par `g` me sirf rows 0 aur 1 hain. Python `IndexError` deta hai aur Java `ArrayIndexOutOfBoundsException` phenkta hai. 3 ki 2 rows wale grid me 2 ki 3 rows ki jagah hi nahi hai. **Seekh: jab shape badalta hai, to jawab ko naye shape ka naya grid chahiye.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `t` `m` rows aur `n` columns se bana hai? Haan.
- Kya andar ki line `t[c][r] = g[r][c]` hai, jisme indexes sirf ek taraf badle hain? Haan.
- Kya `r` ka loop `n` tak aur `c` ka loop `m` tak jaata hai, jo `g` ke size hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain: `g` ka kaunsa cell padha gaya, aur wo `t` me kahan pahuncha.

[[visual:transpose-dry-run]]

### Time complexity kya hai?

`n · m` me se har cell ek baar copy hota hai, isliye Time complexity `O(n · m)` hai, grid padhne jitni hi.

### Space complexity kya hai?

Naye grid `t` ke liye `O(n · m)` extra. Jab `n ≠ m` ho to isse behtar nahi ho sakta, kyunki purane grid ka shape jawab rakhne ke liye galat hai.

### Dilchasp observations

- Loops doosri taraf se bhi chal sakte hain: `c` bahar, `r` andar, `t[c][r] = g[r][c]` likhte hue. Tab `t` ek poori row ek baar me bharta hai, aur tum `t` ki har row poori hote hi print bhi kar sakte ho.
- Jo grid apne transpose ke barabar ho, use **symmetric** kehte hain: har cell ke liye `g[r][c] == g[c][r]`. Wo square hi hona chahiye.
- Transpose grid ko 90 degree ghumane ka pehla kadam hai, jo is chapter me aage aata hai.

### Aam galtiyan

- Jawab ko `m × n` ki jagah `n × m` banana.
- `g` ke andar swap karna, jo sirf `n == m` par chalta hai.
- `t[r][c] = g[c][r]` likhna: indexes badle to hain, par galat taraf, aur `n ≠ m` par grid ke bahar chale jaate hain.
- Sirf square grids test karna, jahan ye saare bugs chhupe rehte hain.

### Edge cases jo hamare tests jaanchte hain

Ek seat, ek row, ek column, ek square chart, ek symmetric chart, 0 se bhara chart, sabse bade roll numbers, aur bahut chaude aur bahut lambe charts.

### Interview follow-ups

- "Square grid ke liye in place karo." `g[r][c]` ko `g[c][r]` se sirf `c > r` ke liye swap karo, taaki har jodi ek hi baar swap ho.
- "Kya grid symmetric hai?" Har cell ke liye `g[r][c]` ko `g[c][r]` se milao; naya grid nahi chahiye.

**Reflection naye idea ko purane se jodta hai: transpose bas ek copy hai, array copy karne jaisi, bas raaste me dono indexes jagah badal lete hain.**
