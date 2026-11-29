## Samasya

**Hume `.` (safe) aur `*` (gubbara) ka ek grid milta hai. Hume function `markCounts(g)` se ek naya grid lautana hai jisme har `.` ki jagah uske 4 neighbours me `*` ki ginti ho.**

```text
Input                Output
3 4                  1*20
.*..                 12*1
..*.                 *110
*...
```

Upar-right square ko `0` milta hai: uske neeche-left wala gubbara use sirf kone se chhoota hai, aur kone nahi ginte.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` aur `m` milte hain, phir `m` lambai wali `n` strings. **Har row ek string hai**, to `g[r][c]` ek character hai.
- Sirf **4 neighbours** ginte hain: upar, neeche, left, right. Jo gubbara sirf kone se chhoota hai, wo **nahi** gina jaata.
- **Grid ke bahar** ki jagah neighbour nahi hai. Use kabhi nahi padhna.
- `*` waisa hi `*` rehta hai. Sirf `.` squares ko `0` se `4` tak ka digit milta hai.
- Hum usi size ka **naya grid lautate hain**. Harness use print karta hai, har line me ek row.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<string> markCounts(const vector<string>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<string> result = g;
    // for every '.': count the '*' among its 4 neighbours
    return result;
}
```

Hum `g` ki ek copy se shuru karte hain. Tab har `*` pehle se sahi hai, aur hume sirf safe squares bharne hain.

### Grid ke baare me sawaal

- Kya grid khaali ho sakta hai? **Nahi**. Kam se kam 1 square hota hai.
- Kitna bada ho sakta hai? **500 rows, 500 columns tak, aur zyada se zyada 10^5 squares.**
- Kya ye ek hi row ya ek hi column ka ho sakta hai? **Haan**. Tab ek square ke zyada se zyada 2 neighbours hote hain.

### Squares ke baare me sawaal

- Kaunse characters aa sakte hain? **Sirf `.` aur `*`.**
- Kya har square gubbara ho sakta hai? **Haan**. Tab kuch nahi badalta.
- Kya ek bhi gubbara na ho, aisa ho sakta hai? **Haan**. Tab har square `0` ban jaata hai.

> **Note:** 0 se 4 tak ki ginti ek digit hai, isliye hum use character `'0' + count` ki tarah likh sakte hain. Ye trick sirf isliye chalti hai kyunki ginti kabhi 10 tak nahi pahunchti.

### Output ke baare me sawaal

- `n` lines, har line me theek `m` characters, koi space nahi. Harness hamari lautayi rows print karta hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
3 4
.*..          1*20
..*.    ->    12*1
*...          *110
```

**Kyun ye example?** Isme har kinare par squares hain, 0, 1 aur 2 gubbaron wale squares hain, aur ek gubbara hai jo ek square ko sirf kone se chhoota hai.

```text
3 3
*.*           *2*
...     ->    202
*.*           *2*
```

**Kyun ye example?** Centre ke 4 kono me se har ek par gubbara hai aur uske bagal me koi nahi. Sahi jawab `0` hai. 8 neighbours ginne par `4` aayega.

```text
1 4
*..*    ->    *11*
```

**Kyun ye example?** Ek row, aur right kinare ke theek bagal me ek safe square. Jo bounds check right side ya neeche ko bhool jaata hai, wo yahan grid ke bahar padhta hai.

Haath se chalane ke liye hum pehla example lenge. Ye chhota hai, aur isme har tarah ka square hai.

Kuch observations:

- `(r, c)` ke 4 neighbours `(r - 1, c)`, `(r + 1, c)`, `(r, c - 1)` aur `(r, c + 1)` hain.
- Neighbour `(nr, nc)` tabhi hai jab `0 <= nr < n` aur `0 <= nc < m` ho. **Chaaron** hisse zaroori hain.
- Har safe square ki apni ginti chahiye, jo phir se 0 se shuru hoti hai.

### Brute force

Sabse seedha idea: har safe square ke liye grid ke **har** square par chalo aur wo gubbare gino jo theek ek kadam door hain, yaani `abs(r - r2) + abs(c - c2) == 1`.

```python
for r in range(n):
    for c in range(m):
        if g[r][c] == "*":
            continue
        mines = 0
        for r2 in range(n):
            for c2 in range(m):
                if abs(r - r2) + abs(c - c2) == 1 and g[r2][c2] == "*":
                    mines += 1
```

Ye sahi hai, aur ye kabhi grid ke bahar nahi ja sakta. Par `n · m` me se har square phir se saare `n · m` squares chalta hai: sabse bade grid par 10^10 kadam.

### Optimal

Hume theek pata hai ki 4 neighbours kahan hain, to hum sirf unpar jaate hain. Ye lesson ka **dr/dc pattern** hai, bounds check ke saath.

```python
dr = [-1, 1, 0, 0]
dc = [0, 0, -1, 1]

def mark_counts(g):
    n = len(g)
    m = len(g[0])
    result = []
    for r in range(n):
        row = list(g[r])
        for c in range(m):
            if g[r][c] == "*":
                continue
            mines = 0
            for k in range(4):
                nr = r + dr[k]
                nc = c + dc[k]
                if nr < 0 or nr >= n or nc < 0 or nc >= m:
                    continue
                if g[nr][nc] == "*":
                    mines += 1
            row[c] = str(mines)
        result.append("".join(row))
    return result
```

Python string ko jagah par badla nahi ja sakta, isliye hum har row ko list banate hain, digits likhte hain, aur phir join karte hain. C++ me `string` badli ja sakti hai, to `result[r][c] = '0' + mines` kaafi hai; Java me hum har `char[]` row copy karte hain.

Chalo pehle example par haath se chalate hain, row 0 se shuru karke:

- `(0, 0)`: upar aur left bahar hain. Neeche `(1, 0)` `.` hai, right `(0, 1)` `*` hai. `mines = 1`.
- `(0, 1)` `*` hai: skip.
- `(0, 2)`: left `(0, 1)` `*` hai, neeche `(1, 2)` `*` hai, right `.` hai. `mines = 2`.
- `(0, 3)`: neeche `(1, 3)` `.` hai, left `(0, 2)` `.` hai, right bahar hai. `mines = 0`. `(1, 2)` wala `*` kona hai, isliye use dekha hi nahi jaata.
- Row 1: `(1, 0)` apne neeche ka `*` dekhta hai, `1`. `(1, 1)` upar `*` aur right me `*` dekhta hai, `2`. `(1, 3)` left me `*` dekhta hai, `1`.
- Row 2: `(2, 1)` left me `*` dekhta hai, `1`. `(2, 2)` upar `*` dekhta hai, `1`. `(2, 3)` kuch nahi dekhta, `0`.

Rows `1*20`, `12*1` aur `*110` hain, jo milta hai.

Ek galat raasta dekhne laayak hai: `nr < 0 || nc < 0` likhne ke baad lagta hai ki bounds check ho gaya. Ye sirf aadha hua. Hamare example me square `(2, 1)` tab neeche row `3` ko dekhta hai, aur row `3` hai hi nahi. Java `ArrayIndexOutOfBoundsException` ke saath ruk jaata hai; C++ kachra print kar sakta hai ya crash ho sakta hai. **Seekh: grid ke chaar kinare hain, isliye bounds check ke chaar hisse hain. Unhe bol kar gino: upar, neeche, left, right.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum `*` squares skip karte hain, taaki wo `*` rahein? Haan.
- Kya har safe square ke liye `mines` 0 se shuru hota hai? Haan, cell loop ke andar.
- Kya bounds check ke chaaron hisse hain? Haan: `nr < 0`, `nr >= n`, `nc < 0`, `nc >= m`.
- Kya hum `g` se padhte hain aur copy me likhte hain? Haan, taaki hamare apne digits ginti ko na uljhaayein.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko ek-ek safe square karke dekhte hain: use kitne gubbare milte hain, aur nayi row me kaunsa digit jaata hai.

[[visual:safe-cells-dry-run]]

### Time complexity kya hai?

Har square zyada se zyada 4 neighbours dekhta hai, isliye Time complexity `O(n · m)` hai. Grid padhna aur print karna bhi `O(n · m)` hai.

### Space complexity kya hai?

Lautaye jaane wale naye grid ke liye `O(n · m)`. Task poora naya grid maangta hai, isliye ye jagah chahiye.

### Dilchasp observations

- `g` se padhna aur copy me likhna dono kaam alag rakhta hai. Agar hum digits `g` me hi likhte, to yahan bhi chal jaata, kyunki digit kabhi `*` nahi hota, par wo kismat hai, design nahi.
- Characters ke grid ko padhne ke liye numbers nahi chahiye: `g[r][c] == '*'` hi poori jaanch hai.
- Ek square ka jawab sirf uske 4 neighbours par tika hai, isliye har square apne aap me, kisi bhi kram me, ho sakta hai.

### Aam galtiyan

- Kono samet aas-paas ke saare 8 squares lena. Samasya 4 kehti hai.
- Sirf upar aur left kinara jaanchna. Right aur neeche ke kinare par hi Java exception deta hai.
- Ginti ko number ki tarah `char` me likhna (jaise `result[r][c] = mines`), jo digit nahi, ek control character rakhta hai. `'0' + mines` use karo.

### Hamare tests kaunse edge cases jaanchte hain

Ek square, bina gubbare ka grid, sirf gubbaron ka grid, ek row, ek column, square ke sirf kono par gubbare, 4 gubbaron wala square, chessboard patterns, aur 10^5 squares wale grids.

### Interview follow-ups

- "Ab asli minesweeper game ki tarah aas-paas ke saare 8 squares gino." `dr` aur `dc` me 8 entries lo; bounds check wahi rehta hai.
- "Sirf ye print karo ki kitne safe squares ke aas-paas koi gubbara nahi." Grid banane ki jagah zeros gino.

**Reflection se nayi seekh purane idea se judti hai: neighbour ki ginti lesson wala hi 4-direction loop hai, aur characters ka grid bas ek aisa grid hai jiske har box me ek akshar hai.**
