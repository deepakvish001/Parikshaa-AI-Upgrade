## Samasya

**Ek `n × n` board par `n` queens rakho, har row me ek, sirf saaf squares (`.`) par, aise ki koi do ek doosre par attack na karein. Daag waale squares (`#`) par queen nahi reh sakti, par wo attack ko nahi rokte. Placements ko ek recursive function `countPlacements(row, cols, diag1, diag2)` se gino.**

```text
Input    Output
4        2
#..#
....
....
....
```

Khaali `4 × 4` board par theek 2 placements hain. Dono me row 0 ki queen column 1 ya column 2 me hai, to upar ke do corners ke daag kuch nahi hatate. Jawab 2 hi rehta hai.

## Samasya samjho

Seedhe code par mat koodo. Agar hum pehle samasya ko ek system se samajh lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me yahan pehla sawaal hai "kya blocked square attack ko rokta hai, jaise chess me beech ka piece rokta hai?" Jawab poora check badal deta hai. Is samasya me jawab **nahi** hai: daag sirf syaahi hai.

Statement ko uske **key parts** me todte hain:

- Board `n × n` hai, aur `n` zyada se zyada 12 hai.
- Hum theek `n` queens rakhte hain, **har row me ek**.
- Queen sirf **saaf** square par khadi ho sakti hai.
- Koi do queens ek **column** ya ek **diagonal** share nahi kar sakti. (Row wo kabhi share nahi karti, kyunki har row me ek hi queen hai.)
- Daag **bachata nahi**: ek column ki do queens, beech me daag ho tab bhi, attack karti hain.
- Hum placements **ginte** hain; unhe print nahi karte.

Koi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```cpp
long long countPlacements(int row, int cols, int diag1, int diag2) {
    // base case: row == n, every row has its queen: one placement
    // open = the clean squares of this row that no earlier queen attacks
    // for each open column: place the queen, count the ways for row + 1
}
```

Abhi har line nahi pata. Par iska vaada pata hai: "**rows 0 se `row - 1` tak ki queens di hui hain, baaki rows ko poora karne ke kitne tareeke hain, wo lautao.**" Pehli call `countPlacements(0, 0, 0, 0)` hai: koi row bhari nahi aur kuch bhi attack me nahi.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Ek saaf square 1 deta hai, ek daag waala square 0.
- Kya har square par daag ho sakta hai? **Haan.** Tab jawab 0 hai.
- Kya poori row daag waali ho sakti hai? **Haan.** Tab us row me koi queen nahi aa sakti, to jawab 0 hai.
- Kya board square hai? **Haan**, hamesha `n × n`.

### Output ke baare me sawaal

- Kya saaf board par jawab 0 ho sakta hai? **Haan**, `n = 2` aur `n = 3` ke liye.
- Jawab kitna bada ho sakta hai? **14200**, khaali `12 × 12` board ke liye. Ye kisi bhi integer type me aa jaata hai.
- Kya daag kabhi jawab bada karte hain? **Nahi.** Daag sirf squares hatata hai, to sirf placements hata sakta hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har ek ko haath se gino, phir poochho ki program ko kya check karna hai.

```text
n = 4, no stain   ->  columns 1 3 0 2  and  columns 2 0 3 1   ->  2
```

**Kyun ye example?** Ye seedhi paheli hai, lesson waali. Placement ko hum columns ki list ki tarah likhte hain, pehle row 0. Ye jaanna ki khaali `4 × 4` board par 2 placements hain, hume har daag waale `4 × 4` board ko isse milane deta hai.

```text
n = 4
#..#
....        row 0 can only use column 1 or 2
....        both placements already do
....    ->  2
```

**Kyun ye example?** Ye pehla sample hai. Daag theek wahan hain jahan koi placement nahi jaati, to wo kuch nahi badalte. Daag tabhi farak daalta hai jab koi placement wo square chahti ho.

```text
n = 5
.....
..#..       10 placements on the empty board
.....       2 of them use row 1, column 2
.....
.....   ->  10 - 2 = 8
```

**Kyun ye example?** Ye doosra sample hai, aur isme samasya ka jaal hai. Ek queen row 0, column 2 par lo aur doosri row 2, column 2 par. Daag unke beech hai. Agar daag deewar hota, to dono saath me allowed hoti. Par daag syaahi hai, to wo attack karti hain, aur jawab 8 hai, zyada nahi.

In examples se kuch observations:

- Har placement **har row ke liye ek column** hai. Yaani `n` numbers ki list.
- Daag **ek square** hatata hai. Wo kabhi nahi badalta ki kaun sa square kis par attack karta hai.
- To attack ka niyam bilkul seedhe n-queens waala hai, aur daag sirf ye badalte hain ki **queen kahan khadi ho sakti hai**.

Ye aakhri point poori samasya ki chaabi hai: board me do alag cheezein hain. **Daag tay karte hain ki kaun se squares allowed hain. Columns aur diagonals tay karte hain attacks.** Inhe code me do alag jagah rakho, to ye kabhi mix nahi honge.

### Brute force

Sabse seedha idea: har row ko ek column do, koi bhi column, aur ant me poora board check karo.

```python
from itertools import product

count = 0
for cols in product(range(n), repeat=n):
    if all(grid[r][cols[r]] == '.' for r in range(n)) and no_two_attack(cols):
        count += 1
```

Yahan `no_two_attack` rows ke har pair `r1 < r2` ko milata hai: wo attack karti hain agar `cols[r1] == cols[r2]` ho ya `abs(cols[r1] - cols[r2]) == r2 - r1` ho.

Ye sahi hai. Par bade boards ke liye bekaar hai. Ye kuch bhi check karne se pehle saari `n^n` lists bana leta hai:

```text
n     n^n                     placements
4     256                     2
8     16777216                92
10    10000000000             724
12    8916100448256           14200
```

`n = 12` ke liye ye lagbhag `8.9 · 10^12` lists hain. `10^9` simple steps per second par bhi ye ghanton ka kaam hai. Brute force apna lagbhag saara time un lists par lagata hai jo pehli do rows me hi toot chuki thi: agar row 0 aur row 1 ka column same hai, to baaki ko bharne ke saare `n^(n-2)` tareeke check hote hain aur phenk diye jaate hain.

### Optimal

Ilaaj lesson ka main niyam hai: **har niyam ko us pal check karo jab wo check ho sakta ho.** Jab hum row `r` ki queen rakhte hain, to upar ki har queen pehle se pata hai. To nayi queen ko unke against turant test kar sakte hain, aur agar wo attack me hai, to uske neeche kuch banate hi nahi.

Hum rows upar se bharte hain. Row dar row:

1. **Choose:** is row ke liye ek column `c` chuno jiska square saaf ho aur attack me na ho.
2. **Explore:** neeche ki rows ko poora karne ke tareeke gino.
3. **Unchoose:** queen hatao, taaki agla column try ho sake.

"Attack me nahi" ko `O(1)` me test karne ke liye hum teen marks rakhte hain, lesson ki tarah:

- `cols`: jo columns le liye gaye.
- `diag1`: **is row** ke wo squares jin par koi pehli queen **neeche-right** jaate diagonal se attack karti hai.
- `diag2`: wahi, **neeche-left** jaate diagonal se.

Arrays ke saath diagonals ka index `r - c` aur `r + c` hota hai. Yahan hum uski jagah **bitmasks** lete hain: har mark ke liye ek integer, jisme bit `c` current row ke column `c` ke baare me batata hai. `n ≤ 12` ke liye mask ko sirf 12 bits chahiye.

Diagonal masks ko ek row se agli row tak le jaana itna aasaan kyun hai? Column `c` ki queen ek row neeche neeche-right diagonal par column `c + 1` par attack karti hai. To poora `diag1` mask har row me **ek bit left** (bade columns ki taraf) khiskta hai: `diag1 << 1`. Neeche-left diagonal par wo column `c - 1` par attack karti hai, to `diag2` **ek bit right** khiskta hai: `diag2 >> 1`. `& full` us bit ko kaat deta hai jo board ke right kinare se bahar gir jaati hai, jahan `full = (1 << n) - 1` me `n` neeche ki bits set hain.

Ab daag. Search se pehle har row ke liye hum `free[r]` banate hain, ek mask jisme bit `c` tab set hai jab square `(r, c)` saaf ho. Tab row ke open columns ek line hain:

```python
avail = free[row] & ~(cols | diag1 | diag2)
```

Ise shabdon me padho: "wo squares jo **saaf** hain, **aur** kisi liye gaye column ya attack waale diagonal par **nahi** hain". Dekho daag kahan jaate hain: **sirf** `free` me. Wo `cols`, `diag1` ya `diag2` ko kabhi nahi chhoote. Yahi to niyam hai "daag attack nahi rokta": queen ke marks daag waale squares ke upar se waise hi guzarte hain jaise kisi bhi square ke upar se.

Har open column try karne ke liye hum baar baar sabse neeche ki set bit lete hain:

```python
while avail:
    bit = avail & -avail      # the lowest set bit
    avail ^= bit              # remove it from avail
    total += count_placements(row + 1, cols | bit, ((diag1 | bit) << 1) & full, (diag2 | bit) >> 1)
```

Trick `avail & -avail` sirf sabse neeche ki set bit rakhti hai. `avail = 0110` (columns 1 aur 2) ke liye ye `0010` (column 1) deti hai; `avail ^= bit` ke baad `avail` `0100` hai, aur agla round column 2 deta hai.

**Unchoose** step kahan hai? Wo arguments me chhupa hai. Hum `cols`, `diag1` ya `diag2` nahi badalte; hum agli call ko **naye** numbers `cols | bit` waghera dete hain. Jab wo call lautti hai, hamara apna `cols` ab bhi purani value hai. To undo free me ho jaata hai. Arrays ke saath hum call se pehle `colUsed[c] = true` aur baad me `false` karte; value se pass hue masks ke saath undo karne ko kuch hai hi nahi.

Function ke chaar hisse ye hain:

- **Vaada.** `countPlacements(row, cols, diag1, diag2)` upar ki queens ke marks diye hone par rows `row` se `n - 1` tak queens rakhne ke tareekon ki ginti lautata hai.
- **Base case.** `row == n`: har row me queen hai. Ye ek poori placement hai: 1 lautao.
- **Bharosa.** Har open column ke liye, bharosa karo ki `row + 1` ki call uske neeche poora karne ka har tareeka ginegi, aur wo ginti jodo.
- **Prune.** Daag waala ya attack waala square kabhi `avail` me nahi hota, to uska subtree kabhi banta hi nahi.

```python
def count_placements(row, cols, diag1, diag2):
    if row == n:
        return 1
    total = 0
    avail = free[row] & ~(cols | diag1 | diag2)
    while avail:
        bit = avail & -avail
        avail ^= bit
        total += count_placements(row + 1, cols | bit, ((diag1 | bit) << 1) & full, (diag2 | bit) >> 1)
    return total
```

Ye har placement ko **theek ek baar** kyun ginta hai? Koi bhi sahi placement lo, maan lo columns `c0, c1, ..., c(n-1)`. Row 0 me square `(0, c0)` saaf hai aur abhi koi use attack nahi karta, to bit `c0` `avail` me hai aur loop use ek baar leta hai. Row 1 me square `(1, c1)` saaf hai, aur upar ki akeli queen us par attack nahi karti (placement sahi hai), to bit `c1` `avail` me hai, phir se ek baar liya gaya. Neeche chalte hue placement root se ek base case tak ka ek raasta hai, aur base case uske liye 1 jodta hai. Kya wo do baar gini ja sakti hai? Nahi: do alag raaste kisi row ke column me alag hote hain, to wo do alag placements hain. Aur kya search kuch aisa gin sakta hai jo placement nahi hai? Nahi: jo bhi queen wo rakhta hai, wo upar ki saari queens ke against test hui thi, aur queens ka har pair sirf ek baar test hota hai, jab neeche waali rakhi jaati hai. To jo raaste `row == n` tak pahunchte hain, wo theek sahi placements hain.

Agar kisi row me koi open column nahi hai, to `avail` 0 hai, loop kuch nahi karta, aur call 0 lautati hai. Wahi dead end pruning hai: iski keemat ek call hai, poora subtree nahi.

Chalo pehle sample par haath se chalate hain. Board:

```text
     c0 c1 c2 c3
r0   #  .  .  #
r1   .  .  .  .
r2   .  .  .  .
r3   .  .  .  .
```

To `free = [0110, 1111, 1111, 1111]` (bit 0 right me likhi hai, to `0110` ka matlab columns 1 aur 2), aur `full = 1111`. Ye rahe frames, har call ki ek line:

1. `count(0, 0000, 0000, 0000)`. `avail = 0110 & ~0000 = 0110`: columns 1 aur 2. Pehle column 1 lo.
2. `count(1, 0010, 0100, 0001)`. Column 1 ki queen column 1 le leti hai, neeche-right column 2 aur neeche-left column 0 par attack karti hai. `avail = 1111 & ~0111 = 1000`: sirf column 3.
3. `count(2, 1010, 1000, 0100)`. Ab `diag1 = (0100 | 1000) << 1 & 1111 = 1000` aur `diag2 = (0001 | 1000) >> 1 = 0100`. `avail = 1111 & ~1110 = 0001`: sirf column 0.
4. `count(3, 1011, 0010, 0010)`. `avail = 1111 & ~1011 = 0100`: sirf column 2.
5. `count(4, ...)`: `row == 4`, base case, 1 lautao. Frames 4, 3 aur 2 har ek 1 lautate hain.
6. Wapas frame 1 me: `total = 1`. Column 2 lo. Mirror image se rows 1, 2 aur 3 ko columns 0, 3 aur 1 milte hain, aur base case phir 1 lautata hai.
7. Frame 1 `total = 2` lautata hai. Hum 2 print karte hain.

Search ne theek **9 calls** ki: root, phir dono raaston me se har ek me 4 calls neeche. Ek bhi dead end nahi. Row 0 ke neeche har row me theek ek open column tha, kyunki upar ke marks baaki sab pehle hi rok chuke the.

Ise **khaali** `4 × 4` board se milao. Ye raha uska poora tree:

```text
count(0)
├── c0: count(1)
│   ├── c2: count(2)            avail = 0000: dead end, returns 0
│   └── c3: count(2)
│       └── c1: count(3)        avail = 0000: dead end, returns 0
├── c1: count(1) -> c3 -> c0 -> c2 -> count(4) base: 1
├── c2: count(1) -> c0 -> c3 -> c1 -> count(4) base: 1
└── c3: count(1)                (the mirror of c0: two dead ends)
```

Ye 17 calls karta hai aur 2 placements dhoondhta hai. Upar ke corners ke do daag theek `c0` aur `c3` ke neeche ke subtrees kaat dete hain, jahan har branch waise bhi dead thi. To pehla sample wahi jawab kam calls me hai: 17 ki jagah 9.

Ab doosra sample, `5 × 5` board jisme row 1, column 2 par ek daag hai. Khaali `5 × 5` board par ye 10 placements hain (pehle row 0):

```text
0 2 4 1 3   *        2 0 3 1 4
0 3 1 4 2            2 4 1 3 0
1 3 0 2 4            3 0 2 4 1
1 4 2 0 3            3 1 4 2 0
4 2 0 3 1   *        4 1 3 0 2
```

`*` waali do placements row 1 ki queen ko column 2 me, daag par, rakhti hain. Hamara code wo square kabhi offer nahi karta: bit 2 `free[1]` me nahi hai, to un do branches me kabhi ghusa hi nahi jaata. Baaki 8 bilkul khaali board ki tarah milti hain. Jawab 8 hai.

"Daag deewar hai" waala program kya jodta? Wo `2 0 2 4 1` aur `2 4 2 0 3` ko bhi maan leta. Dono me row 0 aur row 2 ki queens column 2 me khadi hain, beech me sirf daag hai. Hamare masks unhe turant reject karte hain: jab row 0 ki queen column 2 leti hai, to neeche ki har row ke liye `cols` ki bit 2 set hai, daag ho ya na ho.

Yahi search arrays se bhi likha ja sakta hai, jo kuch logon ko padhne me aasaan lagta hai. Ye lesson waala version hai, ek aur test ke saath:

```cpp
bool colUsed[12], d1[23], d2[23];

long long countWithArrays(int row) {
    if (row == n) return 1;
    long long total = 0;
    for (int c = 0; c < n; c++) {
        if (grid[row][c] == '#') continue;               // the stain: no queen here
        if (colUsed[c] || d1[row + c] || d2[row - c + n - 1]) continue;
        colUsed[c] = d1[row + c] = d2[row - c + n - 1] = true;     // choose
        total += countWithArrays(row + 1);                          // explore
        colUsed[c] = d1[row + c] = d2[row - c + n - 1] = false;    // unchoose
    }
    return total;
}
```

Dono versions bilkul same tree ghoomte hain. Array version har call me saare `n` columns par loop chalata hai aur apne marks haath se undo karta hai; mask version seedha open columns par koodta hai aur use undo karne ko kuch nahi hai. `n = 12` ke liye C++ me dono tez hain; Python me masks saaf taur par tez hain, kyunki ek `&` `n` tests ke loop ki jagah le leta hai, isiliye hamara Python reference unhe use karta hai.

> **Note:** Dekho daagon ne code me kya kiya. Unhone sirf `free[0]` badla. Attack masks wahi numbers the jo khaali board par hote. "Daag syaahi hai" (hamari samasya) aur "daag deewar hai" ke beech poora farak yahi hai.

Ab khaali boards par poore search ki keemat dekho, jo hamare liye worst case hai:

```text
n     calls of count_placements     n^n (the brute force)
8     2057                          16777216
10    35539                         10000000000
12    856189                        8916100448256
```

`n = 12` ke liye hamara search das lakh se kam calls karta hai. Python me ye lagbhag ek chauthai second hai. Brute force ko `10^13` se zyada steps chahiye. Daag hamare tree ko sirf chhota karte hain, to khaali board hamara sabse slow case hai.

Stack kitna gehra jaata hai? Har row ka ek frame, plus base case: zyada se zyada `n + 1 = 13` frames. Kisi language ko special stack settings nahi chahiye.

Ab kuch galat raaste jo dekhne laayak hain.

**Galat raasta 1: daag deewar hai.** Asli chess se ye natural lagta hai: raaste ka piece queen ko rokta hai. To koi attack test ko naye square se upar ki taraf ek walk ki tarah likhta hai, column aur dono diagonals par, pehle `#` par rukte hue:

```python
for dc in (-1, 0, 1):
    r, c = row - 1, col + dc
    while r >= 0 and 0 <= c < n:
        if grid[r][c] == '#':
            break
        if queen_col[r] == c:
            return True
        r -= 1
        c += dc
```

Doosre sample par ye 8 nahi, 10 print karta hai. 2 extra placements wo hain jahan do queens row 1, column 2 ke daag ke aar-paar aamne-saamne hain. **Seekh: blocked squares ka niyam do baar padho. Yahan daag sirf ek square hatata hai; wo piece nahi hai.** Agar daag sirf `free` me rakho aur kahin nahi, to ye galti ho hi nahi sakti.

**Galat raasta 2: diagonal index me chook.** Arrays ke saath kisi ko yaad hai ki diagonal "`r - c` hai", aur negative index se bachne ke liye wo `abs(r - c)` likh deta hai:

```cpp
int dd = abs(row - c);
if (colUsed[c] || diagSum[row + c] || diagDiff[dd]) continue;
```

Index array ke andar rehta hai, to kuch crash nahi hota. Par diagonals `r - c = 2` aur `r - c = -2` ab ek slot share karte hain. `(0, 2)` ki queen square `(3, 1)` ko "rokti" hai, jis par wo bilkul attack nahi karti. Safe squares reject hote hain, aur khaali `4 × 4` board par ginti 2 se gir kar 0 ho jaati hai. **Seekh: khiskao, modo mat. Value `r - c` `-(n - 1)` se `n - 1` tak jaati hai; use `r - c + n - 1` par rakho, jo har diagonal ke liye alag slot hai.**

**Galat raasta 3: daag bhool gaye.** Seedha n-queens code lesson se copy hua, board padha gaya, aur phir kabhi use nahi hua: `avail = full & ~(cols | diag1 | diag2)`. Doosre sample par ye 10 print karta hai, `n = 5` ki seedhi ginti. **Seekh: jab koi jaana-pehchaana hal dobara use karo, to likho ki is samasya me naya kya hai, aur check karo ki har naya niyam code me hai.**

**Galat raasta 4: sirf ant me check.** Ye phir se brute force hai. Ye sahi hai aur chhote boards paas karta hai, par `n = 12` ke liye kabhi khatam nahi hota. **Seekh: jo niyam queen rakhte waqt check ho sakta hai, wo tabhi check hona chahiye. Har fail hua check poora subtree hata deta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum `free[r]` sirf `.` squares se banate hain? Haan: bit `c` tab set hai jab `grid[r][c] == '.'`.
- Kya `full = (1 << n) - 1` hai, yaani `n` neeche ki bits? Haan.
- Kya base case `row == n` hai, jo 1 lautata hai? Haan.
- Kya `avail = free[row] & ~(cols | diag1 | diag2)` hai? Haan, daag sirf `free` me.
- Kya `diag1` left (`<< 1`) aur `diag2` right (`>> 1`) khiskta hai? Haan. Ulta bhi chalega, bas dono masks opposite directions me khiskne chahiye.
- Kya left shift ke baad `& full` lagta hai? Haan; iske bina column `n - 1` ke paar ki bits jama hoti jaati hain. `free[row] &` unhe kabhi nahi padhta, to jawab phir bhi sahi rehta, par masks bina wajah bade hote jaate.
- Kya hum pehli call `countPlacements(0, 0, 0, 0)` ki ginti print karte hain? Haan.

Kuch language notes. C++ aur C me `avail & -avail` `int` par chalta hai kyunki masks chhote aur non-negative hain. C++ dry run ke liye column number `__builtin_ctz(bit)` se nikalta hai; ginti ko iski zaroorat nahi. Java isi ke liye `Integer.numberOfTrailingZeros(bit)` use karta hai. Python me `bit.bit_length() - 1` column deta hai. JavaScript ke numbers 64-bit floats hain, par bit operators 32-bit integers par chalte hain, jo 12 bits ke liye kaafi se zyada hai. Jawab zyada se zyada 14200 hai, phir bhi hum aadat se counting functions me `long long` / `long` lautate hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har queen jo open column par rakhi gayi, neeche jaate hue, aur har base case jo ek placement ginta hai.

[[visual:queens-blocked-dry-run]]

### Time complexity kya hai?

Time complexity calls ki ginti guna har open column par `O(1)` kaam hai. n-queens me calls ki ginti ka koi saaf formula nahi hai, par humne use naapa: khaali `12 × 12` board ke liye zyada se zyada 856189 calls, aur daag sirf calls hatate hain. Har call har open column par kuch bit operations karti hai. Ise `O(n^n · n^2)` brute force se milao: `n = 12` ke liye uske paas hamare poore tree ki calls se lagbhag ek crore guna zyada leaves hain.

### Space complexity kya hai?

`O(n)`: `free` array me `n` masks hain, aur stack me zyada se zyada `n + 1` frames hain, har ek me chaar chhote integers.

### Dilchasp observations

- Jawab `n` ke saath hamesha nahi badhta. Khaali boards `n = 1` se 8 tak 1, 0, 0, 2, 10, 4, 40, 92 dete hain. `n = 6` me `n = 5` se kam placements hain.
- Jis board me saaf squares sirf ek placement par hon, uska jawab theek 1 hai. Hamare tests `n = 12` ke liye aisa board use karte hain: ye check karta hai ki tumhara code symmetry ki madad ke bina ek akeli sui dhoondh leta hai.
- Khaali board par jawab symmetric hai: placement ka mirror bhi placement hai. Daag ye symmetry tod dete hain, to mirror karke kaam aadha mat karo jab tak check na karo ki daag bhi symmetric hain.
- Kyunki masks value se pass hote hain, search ko koi global "undo" chahiye hi nahi. Yahi idea kisi bhi aisi state ke liye chalta hai jo ek integer me aa jaaye.
- Pehla sample dikhata hai ki jaldi ke checks kitne taakatwar hain: 9 calls, bina kisi dead end ke, us board ke liye jise brute force 256 lists ki tarah scan karta.

### Aam galtiyan

- Daag ko deewar maanna, to daag ke aar-paar queens allowed ho jaati hain: ginti bahut badi.
- Diagonal index ko `abs(r - c)` se modna: alag diagonals ek slot share karte hain aur ginti bahut chhoti.
- `r - c` ko `+ n - 1` shift ke bina array index ki tarah use karna: negative index, jo C++ me undefined behaviour hai.
- Free mask bhool jaana, to queens daagon par khadi ho jaati hain.
- Masks ki jagah arrays use karte waqt call ke baad `colUsed[c]` aur diagonal marks unmark karna bhool jaana.
- Dono diagonal masks ko ek hi direction me khiskana.

### Hamare tests kin edge cases ko check karte hain

`n = 1` saaf aur daag waala; `n = 2` aur `n = 3`, jahan koi placement nahi hai; khaali `12 × 12` board (14200) aur khaali `11 × 11` board (2680); poora daag waala `12 × 12` board; ek `12 × 12` board jahan sirf ek placement ke squares saaf hain; poori daag waali row aur poora daag waala column; daagon ka checkerboard; main diagonal par daag; beech ki rows me daag jo deewar hote to queens ko bachate; aur `12 × 12` board ke sirf kinare par daag.

### Interview follow-ups

- "Har placement **print** karo, sirf ginti nahi." Ek `colOf[row]` array rakho, queen rakhte waqt use set karo, aur base case par print karo.
- "Daag attack **rokta** hai." Tab masks kaafi nahi, kyunki attack ab is par nirbhar hai ki do squares ke beech kya hai. Column aur diagonals par pehle daag tak walk karo, jaise galat raasta 1 me, jo us version ke liye sahi hai.
- "Kya ye aur tez ho sakta hai?" Lesson ke fewest-choices niyam ki tarah, pehle us row ki queen rakho jisme **sabse kam** open squares hon. Bahut daagon ke saath ye tree aur kaatta hai. `n = 12` ke liye hamara seedha order pehle hi kaafi tez hai.
- "Kuch squares par queen **honi hi chahiye**." Pehle un rows ko fix karo: search se pehle unki bits masks me set karo, aur check karo ki fixed queens ek doosre par attack nahi karti. Phir wahi search sirf baaki rows par chalao. Ye sudoku ke pehle se bhare cells jaisa hi idea hai: di hui value bas ek choice hai jo tumhare liye pehle hi kar di gayi.

**Reflection ek naye idea ko purane se jodta hai: daag bas ek chautha mask, `free[row]`, hain jo lesson ke teen marks me juda; "queen kahan khadi ho sakti hai" ko "queen kis par attack karti hai" se alag rakhna hi code ko chhota aur sahi dono banata hai.**
