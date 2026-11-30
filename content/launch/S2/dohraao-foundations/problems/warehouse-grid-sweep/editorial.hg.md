## Samasya

**Hume stock counts ka ek `n × m` grid aur `q` sawaal milte hain. `R i` row `i` ka total poochhta hai, aur `C j` column `j` ka total. Har sawaal ka jawab print karo.**

```text
Input              Output
2 3                12
5 0 7              1000000005
1000000000 2 3     1000000005
4                  10
R 1
C 1
R 2
C 3
```

Row 1 hai `5 + 0 + 7 = 12`. Column 1 hai `5 + 1000000000 = 1000000005`. Row 2 hai `1000000000 + 2 + 3 = 1000000005`. Column 3 hai `7 + 3 = 10`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi. Ye chapter har problem par Polya ke chaar kadam maangta hai: samjho, plan, code, jaancho. Hum pehle kadam se shuru karte hain.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Ishaara do shabdon me hai: "din bhar". Ek hi tay grid par bahut saare sawaal aate hain. Jab bhi data tay rahe aur sawaal aate rahein, poochho ki kaunsa kaam pehle sawaal se pehle **ek baar** kiya ja sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Grid me `n` **rows** aur `m` **columns** hain. Ye square hona **zaroori nahi**.
- Ek **row** me `m` jagah hain. Ek **column** me `n` jagah. In dono ko mila dena yahan sabse aam bug hai.
- Rows aur columns ki ginti **1 se** hoti hai, 0 se nahi.
- `q` sawaal hain. Har ek ya to `R i` hai ya `C j`, aur har ek ko output ki **ek line** milti hai.
- Sawaal aate waqt grid **kabhi nahi badalta**.
- Ek total ek dher se **kahin bada** ho sakta hai.

Poora program hum khud likhte hain, isliye pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read n and m
    // read the grid, n lines of m numbers
    // read q
    // for each question:
    //     R i : print the total of row i
    //     C j : print the total of column j
    return 0;
}
```

Abhi hume nahi pata ki totals kahan se aayenge. Chalo input ke baare me sawaal poochhte hain jab tak plan saaf na ho.

### Grid ke baare me sawaal

- Ye kitna bada ho sakta hai? **`n · m ≤ 2·10^5`.** To grid `1 × 200000`, `200000 × 1`, `447 × 447`, ya beech me kuch bhi ho sakta hai.
- Kya `n` ya `m` 1 ho sakta hai? **Haan.** Ek akeli row ya ek akela column allowed hai, aur hamare tests dono use karte hain.
- Kya ye square hai? **Hamesha nahi.** Sirf `n · m` ki limit hai.

### Stock ke baare me sawaal

- Kya stock 0 ho sakta hai? **Haan**, khaali jagah normal hai.
- Kya negative ho sakta hai? **Nahi**.
- Kitna bada? **`10^9` tak.** Ek stock `int` me aa jaata hai (uski limit lagbhag `2.1·10^9` hai).
- Ek total kitna bada ho sakta hai? Ek row me `2·10^5` tak jagah hain, to total `2·10^5 · 10^9 = 2·10^14` tak ja sakta hai. **Ye `int` me nahi aata.** Hume C++ me `long long` aur Java me `long` chahiye.

> **Note:** "Ek value aa jaati hai, to jod bhi aa jaayega" wo jaal hai jo humne S1 me dekha tha. `10^9` ki do values hi `2^31 - 1 = 2147483647` ko paar kar deti hain, aur doosre sample me unme se teen ka ek column hai.

### Sawaalon ke baare me sawaal

- Kitne? **`10^5` tak.**
- Kya index hamesha sahi hai? **Haan**: `R` ke liye `1 ≤ i ≤ n`, aur `C` ke liye `1 ≤ j ≤ m`.
- Kya ek hi row kai baar poochhi ja sakti hai? **Haan**, use koi nahi rokta.

### Output ke baare me sawaal

- Har sawaal ka ek number, sawaalon ke kram me.
- Kam se kam ek sawaal hamesha hota hai, isliye output kabhi khaali nahi hota.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Ye Polya ka doosra kadam hai: plan. Pehle kuch examples dekhte hain.

```text
grid 2 x 3:   5 0 7 / 1000000000 2 3
R 1, C 1, R 2, C 3   ->  12, 1000000005, 1000000005, 10
```

**Kyun ye example?** Grid square nahi hai, isliye ek row (3 jagah) aur ek column (2 jagah) ki lambaai alag hai. Isme ek 0 hai, aur ek badi value jo ek row aur ek column ko bada bana deti hai.

```text
grid 3 x 2:   1000000000 4 / 1000000000 0 / 1000000000 9
C 1, C 2, R 2, R 3   ->  3000000000, 13, 1000000000, 1000000009
```

**Kyun ye example?** Column 1 ka jod `3·10^9` hai, jo `int` me jitna aata hai usse zyada. Isme columns se zyada rows bhi hain, yaani doosri non-square shakal.

```text
grid 1 x 4:   6 6 6 6
R 1, C 4, R 1, C 1   ->  24, 6, 24, 6
```

**Kyun ye example?** Ek akeli row. Har column me bas ek jagah hai, aur ek hi sawaal do baar aata hai. Ye dikhata hai ki grid patla ho sakta hai, aur sawaal dohra sakta hai.

Haath se chalane ke liye hum pehla example lenge. Ye itna chhota hai ki dimaag me aa jaaye, aur isme dono tarah ke sawaal hain.

Kuch observations:

- Row total ke liye us row ki **har** jagah chahiye, aur column total ke liye us column ki har jagah. Ek sawaal ke liye koi shortcut nahi.
- Par grid **tay** hai. Row 1 ka total pehle sawaal ke liye bhi wahi hai aur sauwen ke liye bhi.
- Har jagah **theek ek row aur ek column** ki hai. To grid par ek walk har jagah ko ek baar chhooti hai, aur us pal hume uski row aur column dono pata hote hain.
- Sawaal ka jawab sirf index par nirbhar hai, isliye zyada se zyada `n` alag row jawab hain aur `m` alag column jawab.

### Brute force

Pehla idea jo dimaag me baithta hai: poora grid rakho, aur har sawaal par poochhi gayi row ya column par chal kar jodo.

```python
for _ in range(q):
    # read kind and idx
    total = 0
    if kind == "R":
        for j in range(m):
            total += grid[idx - 1][j]
    else:
        for i in range(n):
            total += grid[i][idx - 1]
    out.append(str(total))
```

Ye sahi hai, aur chhote grids par tez jawab ko jaanchne ka achha tareeka hai. Par ye kitna kaam hai? Row ka sawaal `m` kadam leta hai aur column ka `n` kadam. Sabse bura grid `1 × 200000` hai `10^5` sawaal `R 1` ke saath: ye `10^5 · 2·10^5 = 2·10^10` jod hain. C++ bhi ise ek second me nahi kar sakta, aur Python ko ghante lagenge.

Barbaadi saaf dikhti hai: sauwan `R 1` bilkul wahi numbers jodta hai jo pehla jodta tha.

### Optimal

To jodne ka kaam pehle sawaal se pehle **ek baar** kar lete hain. Do arrays banao:

- `rowTotal[i]`, `i = 1..n` ke liye: row `i` ka total;
- `colTotal[j]`, `j = 1..m` ke liye: column `j` ka total.

Phir grid par ek baar chalo. Jab hum row `i` aur column `j` wali jagah ka stock `x` padhte hain, to wo apni row **aur** apne column dono me judta hai:

```python
row_total = [0] * (n + 1)
col_total = [0] * (m + 1)
for i in range(1, n + 1):
    for j in range(1, m + 1):
        x = next_number()
        row_total[i] += x
        col_total[j] += x
```

Har array ko ek extra box dete hain taaki sawaal ka index hi array ka index ho: box 0 kabhi use nahi hota. Sweep ke baad har sawaal ek lookup hai:

```python
if kind == "R":
    answer = row_total[idx]
else:
    answer = col_total[idx]
```

Hume grid rakhna bhi nahi padta. Har stock sirf ek baar chahiye, usi pal jab hum use padhte hain.

Chalo pehle example par ise haath se chalate hain, pehli jagah se shuru karke. Shuru me `rowTotal = [_, 0, 0]` aur `colTotal = [_, 0, 0, 0]`.

- Jagah (1, 1), stock 5: `rowTotal[1] = 5`, `colTotal[1] = 5`.
- Jagah (1, 2), stock 0: `rowTotal[1] = 5`, `colTotal[2] = 0`.
- Jagah (1, 3), stock 7: `rowTotal[1] = 12`, `colTotal[3] = 7`.
- Jagah (2, 1), stock 1000000000: `rowTotal[2] = 1000000000`, `colTotal[1] = 1000000005`.
- Jagah (2, 2), stock 2: `rowTotal[2] = 1000000002`, `colTotal[2] = 2`.
- Jagah (2, 3), stock 3: `rowTotal[2] = 1000000005`, `colTotal[3] = 10`.

Ab sawaal:

- `R 1`: `rowTotal[1] = 12`.
- `C 1`: `colTotal[1] = 1000000005`.
- `R 2`: `rowTotal[2] = 1000000005`.
- `C 3`: `colTotal[3] = 10`.

Output `12, 1000000005, 1000000005, 10` hai, jo expected output hai. Ek jhatpat sanity check: row totals ka jod `12 + 1000000005 = 1000000017` hai, aur column totals ka jod `1000000005 + 2 + 10 = 1000000017`. Dono poore grid ka total hain, jaisa hona chahiye.

> **Note:** "Row totals aur column totals ka jod barabar hona chahiye" ek muft test hai jo debugging ke waqt tum apne code me daal sakte ho. Aise checks, jo ek hi cheez ko do tareekon se ginte hain, judge se pehle hi bahut saare bugs pakad lete hain.

Chalo jo mila uska recap karte hain:

1. Grid tay hai, isliye totals sawaalon se pehle nikaale ja sakte hain.
2. Ek sweep dono arrays bhar deta hai, kyunki har jagah ki ek row aur ek column hai.
3. Phir har sawaal `O(1)` hai.
4. Totals ko 64-bit numbers chahiye.

Ab galat raaste, kyunki har ek asli galti hai.

**Galat raasta 1: totals `int` me.** Sweep sahi hai, par `int rowTotal[...]` `2147483647` ke baad ghoom jaata hai. Doosre example me column 1 `3000000000` hona chahiye, aur `int` Java me `-1294967296` deta hai (aur C++ me undefined behaviour). **Seekh: jod ka type sabse bade sambhav jod se tay karo, ek value se nahi.**

**Galat raasta 2: rows aur columns ki adla-badli.** Pehli line ko "columns rows" padh lena, ya `rowTotal` ko `m` boxes ka bana dena aasan hai. Square grid par har test phir bhi paas hota hai, isliye ye bug itni der tak bacha rehta hai. Pehle example me `n = 3, m = 2` padhne par numbers `5 0 7 1000000000 2 3` rows `5 0 / 7 1000000000 / 2 3` me kat jaate hain, aur har total galat hai. **Seekh: aise grid par test karo jo square na ho. Square grid `n` aur `m` ki har gadbad chhupa leta hai.**

**Galat raasta 3: bhool jaana ki index 1 se shuru hota hai.** Agar arrays me theek `n` aur `m` boxes hain aur code sawaal `R n` ke liye `rowTotal[i]` use karta hai, to wo aakhir se ek box aage padhta hai. Ya to har array ko ek extra box do, jaise hum dete hain, ya sawaalon ke har index se 1 ghatao. Hamare tests jaan-boojh kar aakhri row aur aakhri column poochhte hain.

**Galat raasta 4: brute force rakhna "kyunki wo simple hai".** Wo har chhota test paas karta hai aur phir time par fail hota hai. Yahan dheema version constraints se aasaani se dikhta hai: `q · max(n, m)` `2·10^10` ho sakta hai.

## Code likho

Ye teesra kadam hai: code. Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `rowTotal` aur `colTotal` 64-bit hain? Haan: C++ me `long long`, Java me `long`. Python integers kabhi overflow nahi hote, aur JavaScript ka number lagbhag `9·10^15` tak integers ko theek rakhta hai, jo `2·10^14` se zyada hai.
- Kya `rowTotal` me `n + 1` boxes aur `colTotal` me `m + 1` boxes hain? Haan, isi kram me.
- Kya andar wala loop `j` par `m` tak hai, aur bahar wala loop `i` par `n` tak? Haan.
- Kya har jagah **dono** totals me judti hai? Haan, andar wale loop me do lines.
- Kya output ek string me banta hai aur ek baar print hota hai? Haan, isliye `10^5` lines tez hain.

Ek aur detail sawaal padhna hai. Sawaal ka pehla hissa ek letter hai, isliye hum use **shabd** ki tarah padhte hain: C++ me `string` ke saath `cin >> kind`, Java me `in.next()`, aur Python me `sys.stdin.buffer` ke bytes ko `decode()` se text bana kar. Java me hum use `kind.equals("R")` se compare karte hain, kabhi `==` se nahi, jo text nahi balki references compare karta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Ye chautha kadam hai: jaancho. Chalo pehle sample par code ko dekhte hain: sweep dono totals bharta hai, aur phir har sawaal ek lookup hai.

[[visual:warehouse-grid-sweep-dry-run]]

### Time complexity kya hai?

Sweep har jagah ko ek baar chhoota hai, `O(n · m)`. Har sawaal ek lookup hai, `O(1)`. To Time complexity `O(n · m + q)` hai, sabse bure case me lagbhag `3·10^5` kadam, jabki brute force ke `2·10^10`.

### Space complexity kya hai?

Totals ke do arrays ke liye `O(n + m)`. Hum grid ko khud kabhi store nahi karte.

### Dilchasp observations

- Ye **pehle nikaalo, phir jawab do** wala pattern hai: jab data tay ho aur sawaal bahut, to ek pass me jawab bana lo, aur har sawaal sasta kar do. Ye hume prefix sums ke roop me phir milega, jahan rakhi gayi values chalte hue totals hoti hain.
- Ek sweep ek saath **kai** saar bhar sakta hai. Yahan do bharta hai; usi loop me har row ka sabse bada dher bhi dhoondh sakta tha.
- Dono arrays ke **size alag** hain, `n + 1` aur `m + 1`. Unke size batate hain ki kaunsa rows ka hai aur kaunsa columns ka, isliye unhe `rowTotal` aur `colTotal` naam dena galat raasta 2 se bachne ka hissa hai.
- Row totals aur column totals ka jod hamesha barabar hota hai: poora grid.

> **Note:** Ek lambe session se behtar hai thoda-thoda baar-baar dohraana. Ye problem pichhle chapters ke teen auzaar use karta hai: 2D grid par chalna, 64-bit me jod, aur input ke number se index hone wala array. Agar inme se koi kamzor laga, to aaj us chapter ka lesson das minute ke liye dekho, aur kuch din baad phir.

### Aam galtiyan

- `int` totals, jo `2^31 - 1` ke paar ghoom jaate hain.
- `n` aur `m` ki adla-badli, jo sirf non-square grid par dikhti hai.
- 1-based indexes ke saath theek `n` aur `m` boxes wale arrays.
- Har sawaal par row ya column par dobara chalna.
- Java me letter ko `==` se compare karna.
- C++ me dheema input bina `ios::sync_with_stdio(false)` ke; tab `2·10^5` numbers jitna chahiye usse bahut zyada time lete hain.

### Hum khud kaise test karein?

Chhote random grids banao jinke `n` aur `m` 1 se 4 ke beech hon, aur har ek par kuch sawaal. Ek hi input par brute force aur tez version chalao aur outputs line-dar-line milao. Zyaadatar **non-square** grids use karo, aur kuch tests me `10^9` ki kuch values daalo taaki 64-bit totals bhi jaanche jaayein. Phir ek lamba patla grid, `1 × 200000`, aazmao aur dekho ki brute force dheema padta hai jabki tez version turant chalta hai.

### Hamare tests kin edge cases ko jaanchte hain

`1 × 1` grid, ek akeli row, ek akela column, `1 × 200000` aur `200000 × 1` grids, square aur non-square grids, zero wali rows, har jagah `10^9` taaki totals `2·10^14` tak pahunchein, pehli aur aakhri row aur column par sawaal, ek hi sawaal kai baar, aur ek saath `10^5` sawaal.

### Interview follow-ups

- "Ek sawaal ek jagah badal bhi sakta hai: `S i j x` uska stock `x` kar deta hai." Purani value `rowTotal[i]` aur `colTotal[j]` se ghatao, nayi jodo, aur is baar grid rakho. Har sawaal phir bhi `O(1)`.
- "Kis row ka total sabse bada hai?" `rowTotal` par ek walk, tie par pehli row rakhte hue.
- "Rows `r1..r2` aur columns `c1..c2` ke ek rectangle ka total batao." Row totals kaafi nahi hain. Iske liye 2D prefix sums chahiye, jo aage ke stage me aate hain.
- "Grid itna bada hai ki memory me nahi aata." Humne use kabhi store hi nahi kiya, isliye ye hal pehle se kaam karta hai: har stock ek baar padhta hai aur bhool jaata hai.

**Reflection naye idea ko purane se jodta hai: 2D grid chapter ne rows aur columns par chalna sikhaaya, aur S1 ke overflow niyam ne `long long` chuna; wahi walk sawaalon se pehle ek baar karna hi `2·10^10` kadmon ko `3·10^5` bana deta hai.**
