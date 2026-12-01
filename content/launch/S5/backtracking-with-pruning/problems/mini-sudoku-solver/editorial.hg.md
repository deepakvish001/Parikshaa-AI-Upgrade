## Samasya

**`6 × 6` sudoku hal karo: har khaali cell ko 1 se 6 tak ke digit se bharo, aise ki har row, har column aur 2 rows by 3 columns ke har box me har digit theek ek baar ho. Har puzzle ka theek ek hal hai. Ise ek recursive function `fillGrid(left)` se likho.**

```text
Input     Output
1         256413
2.6413    413625
413625    532146
532.46    641532
6415.2    364251
364251    125364
.25364
```

Chaar cells khaali hain. Row 0 me sirf 5 nahi hai, row 2 me sirf 1, row 3 me sirf 3 aur row 5 me sirf 1.

## Samasya samjho

Seedhe code par mat koodo. Agar hum pehle samasya ko ek system se samajh lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me sabse pehle **box ka aakaar** pakka karo. `6 × 6` sudoku ko 2 rows by 3 columns ke boxes me ya 3 rows by 2 columns ke boxes me kaata ja sakta hai. Yahan ye **2 rows by 3 columns** hai: do rows ke teen bands, teen columns ke do stacks. Box ka ek galat formula, aur har check galat.

Statement ko uske **key parts** me todte hain:

- Grid `6 × 6` hai, digits 1 se 6.
- Teen niyam: har **row**, har **column**, har **box** me 1 se 6 theek ek baar.
- Boxes **2 rows by 3 columns** ke hain, number 0 se 5.
- Kuch digits **diye** hue hain; baaki hum bharte hain.
- Har puzzle ka **theek ek** hal hai, to pehli poori grid jo milti hai wahi jawab hai.
- Ek input me 20 tak puzzles.

Koi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```cpp
bool fillGrid(int left) {
    // base case: left == 0, every cell is filled: return true
    // choose the empty cell with the fewest allowed digits
    // if it has no allowed digit: return false
    // for each allowed digit d:
    //     put d, mark it; if fillGrid(left - 1) is true: return true
    //     erase d, clear the marks
    // return false
}
```

Abhi har line nahi pata. Par iska vaada pata hai: "**`left` khaali cells ko niyam se bharo; agar mumkin ho to `true` lautao aur grid bhari rakho, warna `false` lautao aur grid waisi chhodo jaisi thi.**" Pehli call `fillGrid(number of dots)` hai.

### Input ke baare me sawaal

- Kya puzzle me koi khaali cell na ho, aisa ho sakta hai? **Haan.** Tab hum use waisa hi print karte hain.
- Kya diye hue digits kabhi niyam todte hain? **Nahi.**
- Kitne kam digits diye ja sakte hain? **8**, jo ek hal waale kisi bhi `6 × 6` sudoku ka minimum hai. To zyada se zyada 28 khaali cells hain.
- Kitni puzzles? **20 tak.**

### Output ke baare me sawaal

- Kya jawab unique hai? **Haan**, statement iska vaada karta hai.
- Kya print karte hain? Har puzzle ke liye **6 digits ki 6 lines**, beech me khaali lines nahi.
- Kya pehle hal par ruk sakte hain? **Haan.** Kyunki hal ek hi hai, wahi jawab hai.
- Kya diye hue digits bhi print karte hain? **Haan**: poori grid, diye hue aur bhare hue dono cells, koi dot nahi bachta.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2.6413    row 0 misses only 5
413625
532.46    row 2 misses only 1
6415.2    row 3 misses only 3
364251
.25364    row 5 misses only 1
```

**Kyun ye example?** Ye pehla sample hai. Har khaali cell **majboori** waala hai: usme theek ek allowed digit hai. Achhe solver ko aisi puzzle ek bhi guess ke bina bhar deni chahiye.

```text
2....3            4.....
.1..2.            .56...
....4.            ..2..5
6.15..            ......
..4...            3...4.
....6.            .1.3..
```

**Kyun ye example?** Ye doosra sample hai: 10 aur 9 diye hue digits waali do asli puzzles. Yahan shuru me zyadatar cells me 2, 3 ya zyada allowed digits hain, to solver ko chunna padta hai, aur **agla kaun sa cell bharein** ka chunaav bada farak daalta hai, jaisa hum naapenge.

```text
......
5...1.
.....6
..14..
2...3.
..4...
```

**Kyun ye example?** Isme sirf 8 givens hain, jitne kam ho sakte hain. 28 cells khaali hain. Koi bhi idea jo saare khaali cells me saare digits try kare, `6^28` grids, yahan bekaar hai, to checks jaldi aane chahiye.

Kuch observations:

- Cell `(r, c)` ka box uske band `r / 2` (0, 1 ya 2) aur stack `c / 3` (0 ya 1) se milta hai: **box = `(r / 2) * 2 + c / 3`**.
- Digit `d` `(r, c)` me tabhi ja sakta hai jab `d` abhi row `r`, column `c` ya box `box(r, c)` me na ho.
- Ye lesson ke teen used arrays hain, bilkul `4 × 4` sudoku jaise, bas alag box formula ke saath.

### Brute force

Sabse slow idea: har khaali cell me koi bhi digit bharo aur saare niyam ant me check karo.

```cpp
bool tryAll(int k) {
    if (k == emptyCells.size()) return gridOk();
    auto [r, c] = emptyCells[k];
    for (int d = 1; d <= 6; d++) {
        grid[r][c] = d;
        if (tryAll(k + 1)) return true;
    }
    grid[r][c] = 0;
    return false;
}
```

Ye sahi hai, par grid poori hone tak kuch check nahi karta. 20 khaali cells waali puzzle me try karne ko `6^20 ≈ 3.7 · 10^15` tak grids hain. Hamara doosra sample bhi iske liye bahut zyada hai.

Pehla asli kadam lesson ka niyam hai: **har niyam ko us pal check karo jab wo check ho sakta ho.** Jab hum cell me digit rakhte hain, use turant uski row, column aur box ke against test kar sakte hain. Sabse seedha sahi version ye scan karke karta hai, aur reading order me pehla khaali cell bharta hai:

```python
def ok(g, r, c, d):
    if d in g[r]:
        return False
    if any(g[y][c] == d for y in range(6)):
        return False
    br, bc = r // 2 * 2, c // 3 * 3
    return all(g[y][x] != d for y in range(br, br + 2) for x in range(bc, bc + 3))
```

Ye hamare tests ki har puzzle pehle se hal kar deta hai. Par iski do keematein hain: har check 18 cells scan karta hai, aur reading order bahut badkismat ho sakta hai. Hamare ek test puzzle par ye **5086** calls karta hai. Chalo dono theek karte hain.

### Optimal

**Fix 1: used tables.** Teen bitmasks rakho: `rowUsed[r]`, `colUsed[c]` aur `boxUsed[b]`, jahan bit `d` tab set hai jab digit `d` wahan pehle se ho. Digit `(r, c)` me tab allowed hai jab bit `d` teeno me clear ho:

```python
used = row_used[r] | col_used[c] | box_used[box_of(r, c)]
allowed = not (used >> d & 1)
```

Ye `O(1)` check hai, queen arrays jaisa. Teeno tables ko grid ke saath milaa kar rakhne ke liye hum unhe ek helper me badalte hain, dono taraf:

```python
def put(r, c, d, on):
    bit = 1 << d
    grid[r][c] = d if on else 0
    row_used[r] ^= bit
    col_used[c] ^= bit
    box_used[box_of(r, c)] ^= bit
```

Hum `put(r, c, d, True)` sirf tab bulate hain jab bit `d` clear ho, aur `put(r, c, d, False)` uske theek baad, to `^=` pehli baar bit set karta hai aur doosri baar clear. Dono directions ke liye ek helper hone se wapsi me mark bhoolna mushkil ho jaata hai.

**Fix 2: fewest choices first.** Har call par hum **har** khaali cell dekhte hain aur uske allowed digits ginte hain. Hum **sabse kam** waala cell bharte hain. Isse teen cheezein hoti hain:

- **1** allowed digit waala cell majboori hai. Hum use bina guess ke bharte hain, aur tree branch nahi hota.
- **0** allowed digits waale cell ka matlab branch dead hai. Hum kuch aur bharne se pehle turant `false` lautate hain.
- Jab guess karna hi pade, to hum wahan guess karte hain jahan sabse kam options hain, to galat guess jaldi pakda aur undo hota hai.

Function ke chaar hisse ye hain:

- **Vaada.** `fill_grid(left)` `left` khaali cells ko niyam se bharta hai aur `True` lautata hai, ya `False` lautata hai aur grid ko waisa chhodta hai jaisi use mili thi.
- **Base case.** `left == 0`: grid bhari hai aur har digit apne checks paas kar chuka hai. `True` lautao.
- **Prune.** Sabse kam allowed digits waala khaali cell chuno. Agar wo number 0 hai, to `False` lautao.
- **Bharosa.** Har allowed digit ke liye: use rakho, bharosa karo ki `fill_grid(left - 1)` ho sake to grid poori kar dega. Agar wo `True` laute, to digit rakhte hue turant `True` lautao. Warna digit mitao aur agla try karo. Agar koi digit kaam na kare, to `False` lautao.

```python
def fill_grid(left):
    if left == 0:
        return True
    best_r = best_c = -1
    best_count = 7
    for r in range(6):
        for c in range(6):
            if grid[r][c] == 0:
                used = row_used[r] | col_used[c] | box_used[box_of(r, c)]
                count = 6 - bin(used >> 1).count("1")
                if count < best_count:
                    best_r, best_c, best_count = r, c, count
    r, c = best_r, best_c
    if best_count == 0:
        return False
    used = row_used[r] | col_used[c] | box_used[box_of(r, c)]
    for d in range(1, 7):
        if used >> d & 1:
            continue
        put(r, c, d, True)
        if fill_grid(left - 1):
            return True
        put(r, c, d, False)
    return False
```

Chalo pehle sample ke cell `(0, 1)` ka ek mask haath se nikalte hain. Row 0 me `2 6 4 1 3` hain. Column 1 me `1 3 4 6 2` hain (rows 1 se 5). Box 0, rows 0 aur 1 aur columns 0 se 2, me `2 6 4 1 3` hain. Sab milakar used digits 1, 2, 3, 4 aur 6 hain, to mask binary me `1011110` hai (bit 0 right me, kabhi set nahi). Ginti `6 - 5 = 1` hai, aur 1 se 6 me akeli clear bit 5 hai. To cell majboori se 5 hai, bilkul jaisa humne aankh se dekha tha.

Ginti `used >> 1` use karti hai kyunki masks bits 1 se 6 use karte hain; bit 0 kabhi set nahi hoti. Phir `6 - (number of used digits)` allowed digits ki ginti hai.

Sach kahein to line `if best_count == 0: return False` zaroori nahi: koi allowed digit na ho to loop chhaho digits skip karke waise bhi `return False` tak pahunch jaata. Hum ise rakhte hain kyunki ye idea ko zor se bolti hai: **jis cell me koi option nahi, wo dead end hai, aur hum yahin rukte hain.** Ye doosri mask calculation bhi bachati hai.

Ties ka kya? Aksar kai cells ki sabse kam ginti same hoti hai, jaise pehle sample ke chaaron cells. Hamara scan **pehla** milne waala rakhta hai, kyunki wo best cell tabhi badalta hai jab nayi ginti strictly chhoti ho. Koi bhi tie niyam sahi jawab deta hai, kyunki puzzle ka ek hal hai aur search chune hue cell ka har allowed digit try karta hai. Tie niyam sirf kaam ka order badalta hai, aur isse calls ki ginti thodi si.

Vaada kyun nibhta hai? Loop se bahar nikalne ke do raaste dekho. Agar koi deeper call `True` lautati hai, to grid bhari aur sahi hai, aur hum use chhue bina `True` lautate hain: vaada "grid bhari rakho" nibhta hai. Agar har digit fail hota hai, to har ek rakha gaya aur phir mitaya gaya, to grid aur marks bilkul waise hain jaise shuru me the: vaada "grid waisi chhodo jaisi thi" nibhta hai. Leap of faith se ye har call ke liye sach hai, aur pehli call ya to puzzle hal karti hai ya batati hai ki nahi kar sakti.

Chalo pehle sample par haath se chalate hain. Khaali cells `(0, 1)`, `(2, 3)`, `(3, 4)` aur `(5, 0)` hain, aur pehli call `fill_grid(4)` hai:

1. `fill_grid(4)` chaaron khaali cells scan karta hai. Har ek me theek 1 allowed digit hai. Scan sabse chhoti ginti waala pehla cell rakhta hai, `(0, 1)`. Uska akela digit 5 hai. `put(0, 1, 5, True)`, `fill_grid(3)` bulao.
2. `fill_grid(3)` teen cells scan karta hai; har ek me ab bhi 1 option hai. Ye `(2, 3)` chunta hai aur 1 rakhta hai. `fill_grid(2)` bulao.
3. `fill_grid(2)` `(3, 4)` chunta hai aur 3 rakhta hai. `fill_grid(1)` bulao.
4. `fill_grid(1)` `(5, 0)` chunta hai aur 1 rakhta hai. `fill_grid(0)` bulao.
5. `fill_grid(0)` base case hai: `True` lautao. Upar ka har frame apna digit rakhte hue turant `True` lautata hai.

Sabse gehre point par frames ka stack:

```text
fill_grid(4)   put 5 at (0,1)   waiting
fill_grid(3)   put 1 at (2,3)   waiting
fill_grid(2)   put 3 at (3,4)   waiting
fill_grid(1)   put 1 at (5,0)   waiting
fill_grid(0)   base case: True
```

Paanch calls, koi guess nahi, koi undo nahi. "Majboori waale cells" ka asal matlab yahi hai: tree root se base case tak ek seedhi line hai.

Ab doosra sample, jahan guessing hoti hai. Hum do versions ki calls uski do puzzles par, aur hamare tests ki do aur puzzles par ginte hain:

```text
puzzle                    first empty cell     fewest choices first
sample 2, first           124                  27
sample 2, second          108                  28
8 givens                  1167                 47
an unlucky one            5086                 28
```

Pehle sample ki puzzle ko dono tarah 5 calls chahiye. Mushkil waalon par "fewest choices first" lagbhag 30 calls karta hai: har khaali cell par ek call se bas thoda zyada. Uski zyadatar calls majboori waala cell bharti hain. Reading order 4 se 180 guna zyada calls karta hai, kyunki wo aksar bahut options waala cell bharta hai jabki kahin aur majboori waala cell intezaar kar raha hota hai, phir galat guess karta hai aur use bahut peeche lautna padta hai. Hamare generator ki 20 minimal puzzles par reading order ne kul 4123 calls ki aur fewest-choices-first ne 603.

> **Note:** Fewest-choices version ki har call saare 36 cells scan karti hai, jo reading order ke "pehla dot dhoondho" se mehenga hai. Phir bhi ye bahut aage hai, kyunki ye itni kam calls karta hai. Ordering par lesson ki yahi baat hai: **har call me thoda zyada kaam bahut saari calls bacha sakta hai.**

Chalo doosre sample ki pehli puzzle ke andar dekhte hain, jahan fewest-choices search 26 khaali cells ke liye 27 calls karta hai. Ye rahe uske pehle steps:

```text
call  cell    allowed   put
0     (3,4)   3         3      forced
1     (3,5)   2         2      forced
2     (3,1)   4         4      forced
3     (0,1)   5 6       5      the only guess
4     (0,2)   6         6      forced
5     (0,4)   1         1      forced
...   every later cell is forced
26    no empty cell: base case, True
```

Row 3 lagbhag bhari hai, to uske teen khaali cells pehle majboori se bharte hain. Uske baad koi cell majboori waala nahi rehta, aur sabse achhe cell, `(0, 1)`, me do options hain. Search pehle 5 try karta hai, aur wahan se har cell phir majboori waala ho jaata hai jab tak grid bhar na jaaye. Ek guess, aur wo sanyog se sahi hai; agar galat hota, to kuch calls baad koi cell 0 options tak pahunchta, aur search `(0, 1)` par lautkar 6 try karta.

Reading order kuch puzzles par itna badkismat kyun hai? 5086 calls waali puzzle lo:

```text
......
...1.4
......
.2...6
..1...
.6351.
```

Upar ki row khaali hai. Reading order `(0, 0)` se shuru karta hai, jahan saare 6 digits allowed hain, aur phir `(0, 1)`, jisme 4. Wo grid ke sabse khaali hisse me guess kar raha hai, jabki neeche ki rows me majboori waale cells hain jo use jawab bata dete. Row 0 ka galat guess aksar bahut cells baad pakda jaata hai, to poore subtrees bante hain aur phenke jaate hain. Fewest-choices-first iski jagah neeche ki row se, `(5, 5)` par, shuru karta hai, jo majboori waala hai, aur pata chalta hai ki har step par koi na koi cell majboori waala hai: 28 calls aur ek bhi guess nahi.

Ye raha ek case jahan sabse achhe order ko bhi guess karna padta hai. Hamare tests ki is puzzle par fewest-choices search 107 calls karta hai:

```text
.....2
.456..
..4.6.
......
..64..
.3....
```

Shuru me koi khaali cell majboori waala nahi: sabse achhe waalon me 2 allowed digits hain. Search ek chunta hai, chhota digit try karta hai, jo majboori waale cells aate hain unke peeche chalta hai, aur kisi point par 0 options waale cell se milta hai. Wo `false` lautata hai, caller apna digit mitata hai aur uske marks clear karta hai, aur doosra digit try karta hai. Yahin undo maayne rakhta hai: peeche chhoota mark aise digit ko rok dega jo asal me free hai.

Stack kitna gehra jaata hai? Har bhare cell ka ek frame plus base case: zyada se zyada 28 khaali cells, to zyada se zyada 29 frames, statement ke bataye 37 ke andar aaram se. Har language surakshit hai.

Ab kuch galat raaste jo dekhne laayak hain.

**Galat raasta 1: 3 × 2 boxes ka box formula.** Kisi ko yaad hai "row ko ek size se aur column ko doosre se divide karo" aur wo `(r / 3) * 3 + c / 2` likh deta hai. Ye 3 rows by 2 columns ke boxes ka formula hai. Har number ab bhi 0 se 5 me hai, to kuch crash nahi hota, par box niyam ab galat cells par check hota hai. Pehle sample par galat boxes kisi majboori waale digit ko used dikhate hain, solver us cell ke liye koi sahi digit nahi dhoondh paata, haar maan leta hai, aur puzzle ko zeros ke saath print karta hai. **Seekh: apna box formula ek picture par test karo: cells `(0, 2)` aur `(1, 0)` box 0 share karte hain; cells `(0, 2)` aur `(0, 3)` nahi.**

**Galat raasta 2: digit mitana par marks nahi.**

```cpp
grid[r][c] = d;
rowUsed[r] |= 1 << d; colUsed[c] |= 1 << d; boxUsed[boxOf(r, c)] |= 1 << d;
if (fillGrid(left - 1)) return true;
grid[r][c] = 0;   // the marks of d are never cleared
```

Jin puzzles me har cell majboori waala hai, wahan kabhi kuch undo nahi hota, to ye paas ho jaata hai. Par pehli baar jab guess fail hota hai, digit `d` us row, column aur box me "used" reh jaata hai. Baad me sahi digit mana dikhta hai, aur search us puzzle par fail hota hai jiska hal hai. Upar ki 107-call puzzle par ye zeros bache hue grid print karta hai. **Seekh: neeche jaate hue har badlaav upar aate hue undo hona chahiye. `put(r, c, d, on)` jaisa helper jo chaaron badlaav ek jagah kare, ise galat karna mushkil bana deta hai.**

**Galat raasta 3: success upar na bhejna.**

```java
if (fillGrid(left - 1)) solved = true;
put(r, c, d, false);
```

Deeper call ne grid hal kar di, par ye frame rukta nahi: apna digit mitata hai aur agla try karta hai. Wapas aate waqt har frame yahi karta hai, to hal hui grid cell dar cell khul jaati hai, aur program puzzle ko khaali cells me zeros ke saath print karta hai. **Seekh: jab vaada "grid hal karke chhodo" ho, to frame ko success par turant lautna chahiye. Undo sirf failure ke baad.**

**Galat raasta 4: sirf ant me check.** Ye pehla brute force hai. Ye sahi hai aur pehla sample sambhal leta hai (4 khaali cells, `6^4 = 1296` grids). 28 khaali cells waali puzzle par ye kabhi khatam nahi hota. **Seekh: jo niyam digit rakhte waqt check ho sakta hai, wo tabhi check hona chahiye.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya box formula `(r / 2) * 2 + c / 3` hai? Haan.
- Kya diye hue digits `put` se guzarte hain, taaki search se pehle unke marks set hon? Haan.
- Kya `left` puzzle ke dots ki ginti hai? Haan.
- Kya scan **sabse chhoti** ginti waala cell chunta hai, aur 0 hone par `false` lautata hai? Haan.
- Kya loop un digits ko skip karta hai jinki bit teeno masks me se kisi me set hai? Haan.
- Success par kya hum **bina** mitaaye `true` lautate hain? Haan.
- Failure par kya hum digit mitaate hain **aur** uske marks clear karte hain? Haan, dono `put(..., false)` ke andar.
- Kya har puzzle ke liye masks reset hote hain? Haan.

Kuch language notes. C++ used digits `__builtin_popcount(used >> 1)` se ginta hai aur Java `Integer.bitCount(used >> 1)` se; Python `bin(used >> 1).count("1")` use karta hai, aur C aur JavaScript ek chhota loop. Paancho versions grid aur masks ko globals me rakhte hain, to `fillGrid` ko sirf `left` chahiye. Output text ki tarah banta hai aur ek baar print hota hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har call sabse kam options waala cell chunti hai, uska digit rakhti hai, aur ant me base case.

[[visual:mini-sudoku-dry-run]]

### Time complexity kya hai?

Har call 36 cells scan karti hai aur zyada se zyada 6 digits try karti hai, to uski keemat `O(36)` hai. Calls ki ginti ka koi saaf formula nahi, par humne use naapa: fewest-choices-first ke saath har minimal puzzle par lagbhag 25 se 110, to Time complexity `O(36 · calls)` hai, har puzzle par kuch hazaar steps aur har language me 20 puzzles ke liye ek second se kaafi kam. Kisi bhi sudoku search ka worst case exponential hai, par checks aur order use `6 × 6` grids ke liye bahut chhota rakhte hain.

### Space complexity kya hai?

Grid aur teeno masks ke liye `O(1)`, sab fixed size ke, plus zyada se zyada 29 stack frames.

### Dilchasp observations

- Ek hal waale `6 × 6` sudoku ko kam se kam 8 givens chahiye. Hamara generator aisi puzzles dhoondhta hai. Wo ek random poori grid se shuru karta hai, cells ko random order me khaali karta hai, aur har ek ke baad hamare jaise search se hal ginta hai jo 2 milte hi ruk jaata hai. Agar ginti ab bhi 1 hai, to cell khaali rehta hai; agar 2 hai, to digit wapas aata hai. To hamare tests ki har puzzle ka banaawat se hi theek ek hal hai, aur validator ise phir se check karta hai.
- Uniqueness hi hume pehle hal par rukne deti hai. Bahut hal waali puzzle me hamara code unme se ek print karega, jo uske search order me pehle mila.
- Fewest-choices-first search ke zyadatar hisse ko **majboori waale moves** me badal deta hai. Log haath se sudoku bilkul aise hi hal karte hain: aisa cell dhoondho jisme sirf ek digit fit ho.
- 0 options waala cell ek **jaldi mila dead end** hai. Wo abhi bhare cell se door bhi aa sakta hai, to saare cells scan karna use turant pakad leta hai, jabki reading order use tabhi dhoondhta hai jab wahan pahunchta hai.
- Wahi code size aur box formula badal kar `4 × 4` ya `9 × 9` sudoku hal karta hai. `9 × 9` ke liye fewest-choices-first hi mushkil puzzles ko tez banata hai.
- Agar kisi puzzle ka **koi** hal na hota, to pehli call `false` lautati aur grid bilkul waisi chhoot jaati jaisi di gayi thi, khaali cells ab bhi 0. Statement ise mana karta hai, par ye vaade ka achha check hai: fail hua search koi nishaan nahi chhodta.

### Aam galtiyan

- Galat box formula, jaise 2 × 3 boxes ke liye `(r / 3) * 3 + c / 2`.
- Search se pehle **diye hue** digits ke marks set karna bhool jaana.
- Digit mitana par uske marks clear na karna.
- Deeper call ke succeed hone par turant na lautna.
- Puzzles ke beech masks reset na karna.
- Allowed digits ko bit 0 shaamil karke ginna, to har ginti ek se galat.

### Hamare tests kin edge cases ko check karte hain

Bina khaali cell ki puzzle; ek khaali cell; har row me ek khaali cell; poora khaali box; do poori khaali rows; 8 givens; reading order me bahut slow puzzle; aisi puzzle jahan fewest-choices-first ko guess karke peeche aana padta hai; same hal waali do puzzles; ek input me 20 minimal puzzles; aur poori grids jo bina badle wapas print hoti hain.

### Interview follow-ups

- "Check karo ki puzzle ka **theek ek** hal hai." Pehle par mat ruko: hal gino aur 2 par ruko. Hamara generator aur validator theek yahi karte hain.
- "`9 × 9` sudoku hal karo." Wahi code size 9 aur box `(r / 3) * 3 + c / 3` ke saath. 10 bits ke bitmasks lo.
- "Ise aur tez banao." Ye bhi dekho ki kaun sa digit kisi row, column ya box ke sirf **ek** cell me fit hota hai, aur use wahan rakho. Ye haath se hal karne ka doosra niyam hai, aur ye aur bhi guesses hatata hai.
- "Ek niyam jodo: dono lambe diagonals me bhi 1 se 6 ek baar ho." Do aur masks rakho, har diagonal ka ek, aur diagonal waale cells ke `used` test me unhe jodo. Har extra niyam usi `O(1)` check me ek aur mask hai, aur ye search ko aur chhota karta hai, kyunki zyada digits jaldi mana ho jaate hain.
- "20 nahi, 10^5 puzzles hal karo." Tab har call ki keemat zyada maayne rakhti hai. Khaali cells ki ek list rakho taaki scan bhare cells par na chale, aur allowed digits har baar bits gin kar nahi, balki 64 mumkin masks ki lookup table se gino.

**Reflection ek naye idea ko purane se jodta hai: teen used tables phir se queen arrays hain, har tarah ke niyam ke liye ek, aur naya idea order hai: sabse kam choices waala cell bharo, aur search ka zyadatar hissa majboori waale moves ban jaata hai.**
