## Samasya

**Hume `#` (zameen) aur `.` (paani) ka ek map milta hai jisme `n` rows aur `m` columns hain. Wo zameen wale cells gino jinke 4 side wale padosiyon me koi zameen nahi, aur wo zameen wale cells gino jo map ke border par hain. Dono numbers print karo.**

```text
Input          Output
4 3            3 4
#.#
.#.
...
.##
```

`(0, 0)`, `(0, 2)` aur `(1, 1)` ki zameen sirf kono par chhooti hai, aur kone nahi gine jaate, isliye teeno akele hain. `(3, 1)` aur `(3, 2)` bagal-bagal baithe hain, isliye akele nahi. Border par pehli row me `(0, 0)` aur `(0, 2)` hain aur aakhri row me `(3, 1)` aur `(3, 2)`: 4 cells.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi. Is samasya me ek me do chhote sawaal hain, aur dono is baare me hain ki **cell kahan hai**. Code chhota hai, par lagbhag har line me ek aisi jagah hai jahan `n` aur `m`, ya `r` aur `c`, aapas me mil sakte hain.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Kisi bhi padosi wale sawaal me pehle do baatein poochho: kaunse cells padosi gine jaate hain (4 ya 8?), aur grid ke kinaare par kya hota hai?

Chalo statement ko uske **key hisson** me todte hain:

- Input ek **characters ka grid** hai: har row `#` aur `.` ki ek string hai.
- **Akela** cell wo `#` hai jiske **4 side wale padosiyon me koi `#` nahi**: upar, neeche, baayein, daayein. Ye zaroori hai: **diagonals nahi gine jaate**.
- **Map ke bahar ka padosi hota hi nahi**. Wo zameen nahi hai, aur hume use padhna nahi chahiye.
- **Border** cell wo `#` hai jo **row `0`, row `n - 1`, column `0` ya column `m - 1`** me ho. Rows `n` ke saath jaati hain, columns `m` ke saath.
- Dono ginti alag hain. Ek cell dono me ho sakta hai.
- Map ka square hona **zaroori nahi**. `n` aur `m` bahut alag ho sakte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int countLone(const vector<string>& g) {
    // for each '#': count land among the 4 neighbours; lone if 0
}

int countBorder(const vector<string>& g) {
    // for each '#': is it in the first or last row or column?
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki har function har cell par ek baar chalta hai, aur har ek ek number lautata hai.

### Map ke baare me sawaal

- Kya map ek akela cell ho sakta hai? **Haan**. Akela `#` akela bhi hai **aur** border par bhi.
- Kya ye ek row ya ek column ho sakta hai? **Haan**. Tab har cell border par hai.
- Kitna bada ho sakta hai? **500 × 500 tak**, yaani 250000 cells.
- Kya zameen bilkul na ho? **Haan**. Tab dono numbers 0 hain.
- Kya ye square hai? **Hamesha nahi.** Ye border ke test ke liye maayne rakhta hai.

### Padosiyon ke baare me sawaal

- Ek cell ke kitne padosi hote hain? **4 tak.** Kone wale cell ke 2, kinaare wale ke 3, aur ek-cell map me cell ke 0.
- Kya diagonal cells gine jaate hain? **Nahi.**
- Kya map ke bahar ka cell zameen hai? **Nahi**, wo hota hi nahi. To kone ka `#` jiske 2 asli padosiyon par paani hai, akela hai.

### Output ke baare me sawaal

- Ek line me do numbers: pehle akele, phir border.
- Kya koi number 0 ho sakta hai? **Haan.**
- Kitne bade? Border ki ginti zyada se zyada `2 · n + 2 · m - 4` hai (ya ek row ya column ke liye `n · m`). Akele cells ki ginti checkerboard me lagbhag aadhe map jitni ho sakti hai.

> **Note:** Code likhne se pehle notes me "rows `n` ke saath, columns `m` ke saath" likhna bachkana lagta hai. Yahi is samasya ka sabse aam bug rokta hai.

Ab hume input aur output samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
##..#
....#
.#...          ->  1 5
```

**Kyun ye example?** Isme jodon me zameen hai (akeli nahi) aur ek akela cell. Har zameen wala cell border par hai, par alag-alag wajah se: row 0, aakhri column, aur aakhri row. Ye square nahi hai, isliye ye bhi jaanchta hai ki hum `n` aur `m` sahi jagah lagate hain.

```text
#.#
.#.
...
.##            ->  3 4
```

**Kyun ye example?** Teen zameen wale cells sirf kono par chhoote hain. 4 padosiyon ke saath teeno akele hain; 8 padosiyon ke saath ek bhi nahi. Aur aakhri row, row 3 hai, jabki `m - 1` 2 hai, to jo code inhe mila deta hai wo border galat paata hai.

```text
...
.#.
...            ->  1 0
```

**Kyun ye example?** Beech me ek akela cell, border par kuch nahi. Ye jaanchta hai ki jis cell ke 4 asli padosi hain, sab paani, wo gina jaata hai.

```text
###
#.#
###            ->  0 8
```

**Kyun ye example?** Zameen ki ek ring. Har zameen wale cell ka ek zameen wala padosi hai, isliye kuch akela nahi, aur saare 8 border par hain.

Haath se chalane ke liye hum pehla example lenge. Ye chhota hai, square nahi hai, aur isme akeli aur na-akeli dono zameen hai.

Kuch observations:

- Dono sawaal **ek baar me ek cell** ke baare me hain. Hume kabhi zameen ke peeche-peeche nahi chalna, sirf uske theek bagal ke cells dekhne hain. (Poore islands dhoondhne ke liye zameen ke peeche chalna flood fill kehlata hai, aur wo aage ke stage me aata hai.)
- Border test ko **sirf `r` aur `c`** chahiye, cell ke aas-paas ka grid nahi.
- Akele ka test **4 padosi** maangta hai, aur unme se kuch map ke bahar ho sakte hain.
- Har cell dekhna padega, isliye kam se kam `O(n · m)` kadam chahiye.

### Brute force

Sabse seedha idea: har zameen wale cell ke liye chaaron checks ek-ek karke likho. Har check khud ko bachata hai taaki wo kabhi map ke bahar na padhe.

```python
for r in range(n):
    for c in range(m):
        if g[r][c] != "#":
            continue
        up = r > 0 and g[r - 1][c] == "#"
        down = r < n - 1 and g[r + 1][c] == "#"
        left = c > 0 and g[r][c - 1] == "#"
        right = c < m - 1 and g[r][c + 1] == "#"
        if not (up or down or left or right):
            lone += 1
        if min(r, n - 1 - r, c, m - 1 - c) == 0:
            border += 1
```

Ye sahi hai. `and` jaldi ruk jaata hai, isliye `r = 0` par `g[r - 1][c]` kabhi nahi padha jaata. Border test kehta hai: "sabse paas ke kinaare ki doori 0 hai". Ye `O(n · m)` hai aur kaafi tez hai.

Par chaaron lines dekho. Ye lagbhag ek jaisi hain, har ek me alag `+ 1` ya `- 1` aur alag seema. Inhe haath se likhna hi wo jagah hai jahan galtiyan chhupti hain: jahan `m` hona chahiye wahan ek `n`, ya `r < n - 1` ki jagah ek `r < n`. Aur jab baad ki koi problem 8 dishayein maange, to inhe aath baar copy karna padega.

### Optimal

Lesson ne hume ek behtar auzaar diya: **direction arrays**. Chaaron chaalein ek baar likho, row badlav aur column badlav ke jodon ki tarah:

```text
up: (-1, 0)   down: (1, 0)   left: (0, -1)   right: (0, 1)
dr = [-1, 1, 0, 0]
dc = [0, 0, -1, 1]
```

Phir `k = 0..3` par ek loop har padosi `(nr, nc) = (r + dr[k], c + dc[k])` par jaata hai. Aur **ek** bounds check chaaron dishaon ko sambhalta hai: padosi tabhi hai jab `0 ≤ nr < n` aur `0 ≤ nc < m` ho.

Har zameen wale cell ke liye hum uske zameen wale padosi, `friends`, ginte hain. Agar `friends` 0 hai, to cell akela hai.

```python
def count_lone(g):
    n = len(g)
    m = len(g[0])
    lone = 0
    for r in range(n):
        for c in range(m):
            if g[r][c] != "#":
                continue
            friends = 0
            for k in range(4):
                nr = r + DR[k]
                nc = c + DC[k]
                if 0 <= nr < n and 0 <= nc < m and g[nr][nc] == "#":
                    friends += 1
            if friends == 0:
                lone += 1
    return lone
```

Border ek condition hai. Rows `n` se milaayi jaati hain, columns `m` se:

```python
def count_border(g):
    n = len(g)
    m = len(g[0])
    border = 0
    for r in range(n):
        for c in range(m):
            if g[r][c] == "#" and (r == 0 or r == n - 1 or c == 0 or c == m - 1):
                border += 1
    return border
```

Chalo pehle example par haath se chalate hain, row 0 se shuru karke. Yahan `n = 3`, `m = 5`.

```text
##..#
....#
.#...
```

Pehle akele cells:

- `(0, 0)`: upar `(-1, 0)` bahar hai, chhodo. Neeche `(1, 0)` `.` hai. Baayein `(0, -1)` bahar hai. Daayein `(0, 1)` `#` hai. `friends = 1`, akela nahi.
- `(0, 1)`: baayein `(0, 0)` `#` hai. `friends = 1`, akela nahi.
- `(0, 4)`: neeche `(1, 4)` `#` hai. Akela nahi.
- `(1, 4)`: upar `(0, 4)` `#` hai. Akela nahi.
- `(2, 1)`: upar `(1, 1)` `.` hai, neeche `(3, 1)` bahar hai, baayein `(2, 0)` `.` hai, daayein `(2, 2)` `.` hai. `friends = 0`, to `lone = 1`.

Phir border cells:

- `(0, 0)`, `(0, 1)`, `(0, 4)`: `r == 0`. Ye 3 hue.
- `(1, 4)`: `c == m - 1 = 4`. Ye 4 hue.
- `(2, 1)`: `r == n - 1 = 2`. Ye 5 hue.

Hum `1 5` print karte hain. Sahi.

Chalo doosre example par bhi akele wala test chalate hain, kyunki kone wahi maayne rakhte hain. Yahan `n = 4`, `m = 3`.

- `(0, 0)`: neeche `(1, 0)` `.` hai, daayein `(0, 1)` `.` hai, upar aur baayein bahar hain. `friends = 0`, akela.
- `(0, 2)`: neeche `(1, 2)` `.` hai, baayein `(0, 1)` `.` hai, upar aur daayein bahar hain. Akela.
- `(1, 1)`: upar `(0, 1)`, neeche `(2, 1)`, baayein `(1, 0)` aur daayein `(1, 2)` sab `.` hain. Akela. Iske kone `(0, 0)` aur `(0, 2)` zameen hain, par yahan kone padosi nahi hain.
- `(3, 1)`: daayein `(3, 2)` `#` hai. Akela nahi.
- `(3, 2)`: baayein `(3, 1)` `#` hai. Akela nahi.

To `lone = 3`. Border ke liye `(0, 0)` aur `(0, 2)` me `r == 0` hai, aur `(3, 1)` aur `(3, 2)` me `r == n - 1 = 3`. Ye 4 hue, aur hum `3 4` print karte hain.

Chalo jo mila uska recap karte hain:

1. Chaar dishayein, `dr` aur `dc` me ek baar likhi hui, aur un par ek loop.
2. Padosi ke har read se pehle ek bounds check, `0 ≤ nr < n` aur `0 ≤ nc < m`.
3. Ek border test jo rows ko `n` se aur columns ko `m` se baandhta hai.

Ab galat raaston ko ek-ek karke dekhte hain. Inme se har ek kuch tests pass karta hai aur kuch fail, jo inhe pakadna mushkil banata hai.

**Galat raasta 1: 8 padosi.** Bahut si grid problems me "cell ke aas-paas" ka matlab saare 8 cells hota hai, isliye log aadat se 8 dishayein le lete hain. Doosre example par `(0, 0)` aur `(1, 1)` kone par chhoote hain, to 8 dishaon ke saath dono me se koi akela nahi, aur hum `3 4` ki jagah `0 4` print karte hain. **Seekh: direction table copy karne se pehle padho ki kaunse padosi gine jaate hain. Yahan likha hai upar, neeche, baayein aur daayein.**

**Galat raasta 2: row test me `m` lagana.** Aakhri row ke liye `r == m - 1` type kar dena aasan hai, khaaskar usi line me `c == m - 1` likhne ke baad. Square map par ye ek hi hai, isliye square tests pass ho jaate hain. Doosre example par `n = 4` aur `m = 3`, to `r == m - 1` ka matlab `r == 2` hai. Row 2 me zameen nahi hai, aur row 3, asli aakhri row, sirf apne columns se jaanchi jaati hai: `(3, 2)` aakhri column me hai aur phir bhi ginta hai, par `(3, 1)` chhoot jaata hai. Hum `3 3` print karte hain. Lambe map par ulta hota hai: beech ki ek row border gin li jaati hai. **Seekh: rows `n` ke saath, columns `m` ke saath, aur hamesha aise map par test karo jo square nahi hai.**

**Galat raasta 3: bounds check nahi.** `0 ≤ nr < n` aur `0 ≤ nc < m` ke bina, row 0 ka zameen wala cell row `-1` padhta hai. Python me `g[-1]` chupchaap **aakhri** row padhta hai, jo bina kisi error ke galat ginti deta hai. Java me ye exception phenkta hai. C++ me ye array ke bahar ki memory padhta hai, jo undefined behaviour hai: program crash ho sakta hai, galat jawab de sakta hai, ya chalta hua dikh sakta hai. **Seekh: padosi padhne se pehle bounds jaancho, har baar, usi `if` me.**

> **Note:** `if` ke andar kram maayne rakhta hai. `0 <= nr < n and 0 <= nc < m and g[nr][nc] == "#"` pehle bounds jaanchta hai. Agar `g[nr][nc] == "#"` pehle rakhoge, to read check se pehle ho jaata hai aur check bekaar hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya direction arrays `dr = {-1, 1, 0, 0}` aur `dc = {0, 0, -1, 1}` hain, chaar jode, koi diagonal nahi? Haan.
- Kya bounds check `nr` ke liye `n` aur `nc` ke liye `m` use karta hai? Haan.
- Kya bounds check `g[nr][nc]` padhne se pehle hai? Haan.
- Kya har zameen wale cell ke liye `friends` 0 par reset hota hai? Haan, ye loop ke andar set hota hai.
- Kya border test rows ke liye `n - 1` aur columns ke liye `m - 1` use karta hai? Haan.
- Kya dono functions me hum sirf `#` cells ginte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam `n`, `m`, `r` aur `c` ko sahi jagah rakhne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par kadam-kadam dekhte hain: pehle har akela cell, phir border par har zameen wala cell.

[[visual:island-cells-dry-run]]

### Time complexity kya hai?

Har function me har cell ek baar dekha jaata hai, aur zameen wala cell 4 padosi dekhta hai. To Time complexity `O(4 · n · m)` hai, yaani `O(n · m)`. Brute force bhi utna hi hai; farq sirf itna hai ki code ko sahi likhna kitna aasan hai.

### Space complexity kya hai?

`O(1)` extra: kuch counters aur do chhote direction arrays. Map khud `O(n · m)` leta hai.

### Dilchasp observations

- Direction arrays chaar lagbhag barabar lines ko ek loop bana dete hain. 8 padosiyon par jaane ke liye sirf arrays badalne honge, logic nahi.
- Ek baar likha ek bounds check chaaron dishaon ki raksha karta hai. Ye wahi check hai jo lesson ke peak counting me tha.
- Border test aur akele ka test ek doosre par nirbhar nahi, isliye unhe do functions me baantne se har ek test karna aasan ho gaya.
- Dono ginti cells baant sakti hain. Kone ka akela `#` dono numbers me 1 jodta hai, aur ye sahi hai: ye do alag sawaalon ke jawab hain. Yahan "double counting se bachne" ki koshish bug hogi.
- Sabse badi akeli ginti checkerboard se aati hai: har doosra cell zameen, aur koi do zameen wale cells side share nahi karte. 500 × 500 map par ye 125000 akele cells hain, jo hamare tests me hain.
- Akela cell ek-cell ka island hai. Kisi bhi size ke islands ginne ke liye zameen ke peeche cell se cell chalna padta hai. Wo flood fill hai, aur wo seedhe usi padosi loop par banta hai jo tumne abhi likha.

### Aam galtiyan

- 4 ki jagah 8 dishayein lena.
- Rows ke liye `r == m - 1` ya `nr < m` likhna.
- Bounds jaanchne se pehle padosi padhna.
- Python me `g[-1]` par bharosa: ye error nahi, aakhri row hai, isliye bug chupchaap rehta hai.
- Ye bhoolna ki ek-row ya ek-column map me har cell border par hai.
- `friends` ko cell loop ke bahar shuru karna, jisse wo pichhle cell se ginti jaari rakhta hai.

### Edge cases jo hamare tests jaanchte hain

Ek zameen wala aur ek paani wala akela cell, ek row, ek column, beech me ek akela cell, zameen ki ring, chaude aur lambe checkerboards (4 padosiyon ke saath sab akele, 8 ke saath koi nahi), beech me 2 × 2 block, sirf paani wala map, chaude map ki sirf aakhri row me zameen, lamba map jahan row `m - 1` aakhri row nahi, poora zameen wala map, aur 500 × 500 tak ke maps.

### Interview follow-ups

- "Wo zameen wale cells gino jinke theek 2 zameen wale padosi hain." Wahi loop, `friends == 2` jaancho.
- "Ab 8 padosi lo." `dr` aur `dc` ko 8 jodon tak badhao; aur kuch nahi badalta.
- "Kisi bhi size ke islands gino." Iske liye flood fill chahiye (aage ka stage): har bina dekhe zameen wale cell se, side padosiyon ke raaste pahunchne wali saari zameen par jao.
- "Border ko chhoone wale paani ke cells gino." Wahi border test, `#` ki jagah `.` ke saath.

**Reflection se seekh purane idea se judti hai: akele ka test lesson ka padosi loop hai uske bounds check ke saath, aur border test lesson ka border niyam hai, dono dhyaan se, rows `n` se aur columns `m` se bandhe hue.**
