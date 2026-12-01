## Samasya

**Ek binary counter `a` se `b` tak ek-ek step jaata hai. `x` se `x + 1` ka step kuch bits flip karta hai. `10^18` tak ke `b` ke liye, steps kiye bina, saare flips gino.**

```text
Input              Output
2                  8
0 5                2
1 2
```

0 se 5 tak steps 1, 2, 1, 3 aur 1 bulbs flip karte hain: kul 8. 1 se 2 par dono bulbs badalte hain: 2.

## Samasya samjho

Seedha code par mat kudo. Binary counter amortized analysis ki har kitaab ka pehla classic example hai, kyunki ek step bahut mehenga ho sakta hai (`0111...1` se `1000...0` par har bulb badalta hai) aur phir bhi average step sasta hai. Ye samasya exact total maangti hai, jo dono baaton ko numbers me dekhne ka achha tareeka hai.

> **Note:** Interview me "binary counter ke ek increment ki cost kitni hai?" ke wahi do jawab hain jo har amortized sawaal ke: **ek** step ke liye bits ki ginti tak, aur 0 se shuru hone wale kisi bhi run par **average me** 2 se kam. Doosre jawab ko do lines me saabit karne ke liye taiyaar raho.

Statement ko uske **key parts** me todte hain:

- Counter ek number **binary** me dikhata hai; bulb `i` `2^i` ka hai.
- Ek **step** 1 jodta hai. Ek **flip** ek bulb ka jalna ya bujhna hai.
- Counter `a` se `b` tak jaata hai, to theek **`b - a` steps** hain, `a, a + 1, ..., b - 1` se nikalne wale steps.
- Hum **kul flips** print karte hain. `a = b` par wo 0 hai.
- `b` `10^18` ho sakta hai, to hum steps ek-ek karke nahi kar sakte.

Koi bhi logic se pehle, us function ka shape likhte hain jise hum bharenge:

```cpp
long long flipsFromZero(long long n) {
    // flips made while the counter goes 0 -> 1 -> 2 -> ... -> n
}
```

"Zero se" kyun? Kyunki `a` se `b` tak ki ginti 0 se `b` tak ki ginti minus 0 se `a` tak ki ginti hai. Hume sirf ek function chahiye.

### Input ke baare me sawaal

- Kya `a` 0 ho sakta hai? **Haan.** Tab jawab `flipsFromZero(b)` hai.
- Kya `a = b` ho sakta hai? **Haan.** Koi step nahi, jawab 0.
- `b` kitna bada hai? **`10^18` tak**, jiske liye lagbhag 60 bulbs chahiye.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? 0 se `10^18` tak ye `2 · 10^18` se thoda kam hai. Ye signed 64-bit integer me aata hai (lagbhag `9.2 · 10^18` tak), par 32 bits me nahi.
- Kya ant me jalte bulbs ginne hain? **Nahi**, hum badlaav ginte hain.

### Ek step ke baare me sawaal

- `x` se `x + 1` par kaunse bulbs badalte hain? `x` ke **aakhri 1-bits** bujhte hain, aur agla 0-bit jalta hai. To ek step ki cost "`x` ke aakhri ones" + 1 hai.
- Jaise `x = 3 = 011`: do aakhri ones, to 3 flips. `x = 4 = 100`: koi aakhri one nahi, to 1 flip.

### Tareeke ke baare me sawaal

- Kya hum steps simulate kar sakte hain? **Sirf checker ki tarah.** `10^18` steps bahut zyada hain.
- Kya hume `a` aur `b` ke bits chahiye? Sirf powers of two par ek loop ke zariye, zyada se zyada 60.
- Kya ek formula `a` aur `b` dono ke kaam aa sakta hai? **Haan**, 0 se ek ginti, do baar use ki hui.

Kaam ko apne shabdon me dobara kehte hain: **`a` se `b - 1` tak har `x` ke liye "aakhri ones + 1" jodo, har `x` par gaye bina.**

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain aur har step ki list banaate hain.

```text
x -> x+1     binary            flips
0 -> 1       000 -> 001        1
1 -> 2       001 -> 010        2
2 -> 3       010 -> 011        1
3 -> 4       011 -> 100        3
4 -> 5       100 -> 101        1
                         total 8
```

**Kyun ye example?** Ye pehla sample hai. Costs uchhalti hain, 1, 2, 1, 3, 1, par total, 5 steps ke liye 8, har step par 2 se kam hai.

```text
1023 -> 1024     01111111111 -> 10000000000     11 flips
```

**Kyun ye example?** Ye sabse mehenge tarah ka step hai: das aakhri ones, to gyarah bulbs ek saath badalte hain. Ek step mehenga ho sakta hai.

```text
7 -> 7     no step     0 flips
```

**Kyun ye example?** Khaali case: `a = b` matlab koi step nahi hua.

Kuch observations:

- Steps **barabar** mehenge nahi hain, to "steps × kuch" jawab nahi ho sakta.
- Par ek step ki jagah **ek bulb** dekho. 1 wala bulb **har** step par badalta hai. 2 wala har **doosre** step par. 4 wala har chauthe step par.

### Brute force

Seedha idea har step karta hai:

```python
flips = 0
for x in range(a, b):
    ones = 0
    while (x >> ones) & 1:
        ones += 1
    flips += ones + 1
```

Andar wala loop `x = 3`, binary `011`, ke liye chalao: bit 0 1 hai, bit 1 1 hai, bit 2 0 hai, to `ones = 2` aur step ki cost 3. `x = 4`, binary `100`, ke liye: bit 0 pehle se 0 hai, to `ones = 0` aur step ki cost 1. Loop theek niyam "aakhri ones + 1" dhoondhta hai.

Ye sahi hai, aur hum ise checker ki tarah rakhte hain. Par `b - a` `10^18` steps ho sakta hai. Ek arab steps har second par bhi, ye 30 saal se zyada hai. Brute force apna time saste steps par lagaata hai: unme se aadhe 1 ke hain, aur ye jaanne ke liye bhi use har ek par jaana padta hai.

### Optimal

Ginti ko ulat do. Har bulb ke liye gino ki **wo** kitni baar badalta hai.

`2^i` wala bulb counter ka bit `i` dikhata hai. Counter badhne par bit `i` ek seedha pattern follow karta hai: `2^i` numbers tak 0 rehta hai, phir `2^i` numbers tak 1, phir phir 0, aur aage aise hi. To wo har `2^i` steps me ek baar badalta hai. 0 se `n` tak jaate hue bit `i` ke badlaav `1, 2, ..., n` me `2^i` ke multiples ki ginti hain, jo `n / 2^i` (integer division) hai:

```text
n = 5:
bulb 1 (i = 0): changes at 1, 2, 3, 4, 5    5 // 1 = 5 times
bulb 2 (i = 1): changes at 2, 4             5 // 2 = 2 times
bulb 4 (i = 2): changes at 4                5 // 4 = 1 time
bulb 8 (i = 3): never                       5 // 8 = 0
total: 5 + 2 + 1 = 8
```

Yahan "4 par badalta hai" ka matlab hai "us step me jo 4 par khatam hota hai". `2^i` ke multiple par khatam hone wala har step bit `i` badalta hai, kyunki wahi `2^i` zeros ya ones ka block khatam hota hai.

Pattern ko ek table me dekho. Counter ko 0 se 8 tak likho, har bulb ka ek column, aur badlaav ko `*` se mark karo:

```text
n    bulb 4   bulb 2   bulb 1
0    0        0        0
1    0        0        1 *
2    0        1 *      0 *
3    0        1        1 *
4    1 *      0 *      0 *
5    1        0        1 *
6    1        1 *      0 *
7    1        1        1 *
8    0 *      0 *      0 *      (and bulb 8 turns on *)
```

Columns padho. Bulb 1 har row par badalta hai. Bulb 2 rows 2, 4, 6, 8 par: har doosri row. Bulb 4 rows 4 aur 8 par. Bulb 8 row 8 par. `n = 8` tak ye `8 + 4 + 2 + 1 = 15` badlaav hain, aur table ki rows bhi milkar wahi 15 deti hain. Columns se ginna hi poori chaal hai: har column ki ek fixed lay hai, to uski ginti ek bhaag hai.

To:

```python
def flips_from_zero(n):
    total = 0
    step = 1
    while step <= n:
        total += n // step
        step *= 2
    return total
```

aur ek jode ka jawab `flips_from_zero(b) - flips_from_zero(a)` hai. Loop har us bulb ke liye ek baar chalta hai jo kabhi use hota hai, zyada se zyada lagbhag 60 baar.

Pehle sample par ise haath se chalate hain, pehle jode se:

```text
pair 0 5:  F(5): step 1 -> +5, step 2 -> +2, step 4 -> +1, step 8 > 5 stop  = 8
           F(0): step 1 > 0 stop                                           = 0
           answer 8 - 0 = 8
pair 1 2:  F(2): step 1 -> +2, step 2 -> +1, step 4 > 2 stop                = 3
           F(1): step 1 -> +1, step 2 > 1 stop                              = 1
           answer 3 - 1 = 2
```

Dono expected output `8 2` se milte hain. Chaar chhote loops ne yahan chhe steps ki jagah li, aur wo `10^18` steps ki jagah bhi utni hi aasaani se lete.

Formula par bharosa karne se pehle use un numbers par aazmao jinhe tum haath se jaanch sakte ho. `F(1) = 1`: ek step, ek flip. `F(2) = 2 + 1 = 3`: steps ki cost 1 aur 2. `F(3) = 3 + 1 = 4`: cost 1, 2, 1. `F(4) = 4 + 2 + 1 = 7`: cost 1, 2, 1, 3. Har value pichhli value plus ek aur step ki cost hai, theek jaisa steps ki table kehti hai.

Farak sahi kyun hai? `flipsFromZero(b)` `0, 1, ..., b - 1` se nikalne wale steps ginta hai; `flipsFromZero(a)` `0, 1, ..., a - 1` se nikalne wale. Unka farak theek `a, ..., b - 1` se nikalne wale steps hain, yaani `a` se `b` tak ke steps. Ye array par prefix sums wala hi idea hai: range ka total shuruaat se do totals ka farak hai.

Ek aur jaanch, doosre sample ke sabse mehenge akele step par, `1023 -> 1024`:

```text
F(1024) = 1024 + 512 + 256 + ... + 2 + 1                = 2047
F(1023) = 1023 + 511 + 255 + 127 + 63 + 31 + 15 + 7 + 3 + 1 = 2036
answer  = 2047 - 2036 = 11
```

Gyarah, jaisa humne bits dekhkar paaya tha. Formula ko nahi pata ki ye step khaas hai; do totals ka farak use phir bhi dhoondh leta hai.

Ek galat mod dekhne laayak hai: "`a` se `b` ka matlab `a`, `a + 1`, ..., `b`, to ye `b - a + 1` hain". Ye numbers ginta hai, steps nahi.

```python
answer = flips_from_zero(b + 1) - flips_from_zero(a)     # one step too many
```

Jode `1 2` ke liye ye steps `1 -> 2` aur `2 -> 3` ginta hai, aur 2 ki jagah 3 print karta hai. `7 7` ke liye ye 0 ki jagah 4 print karta hai. **Seekh: do haalaton ke beech steps ginte waqt wo `b - a` hain, `b - a + 1` nahi. Formula likhne se pehle tay karo ki tum baadh gin rahe ho ya khambe.**

> **Note:** Formula ka ek closed form bhi hai: `n + n/2 + n/4 + ... = 2n - popcount(n)`, jahan `popcount(n)` `n` ke 1-bits ki ginti hai. Yahan iski zaroorat nahi, loop pehle se sirf 60 steps ka hai, par ye turant dikhata hai ki `flipsFromZero(n) < 2n`. Jaise `F(5) = 10 - 2 = 8` aur `F(1000000) = 2000000 - 7 = 1999993`, doosra sample.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya loop `step > n` par rukta hai, taaki `F(0) = 0`? Haan.
- Kya `step` 64-bit hai? Haan; ye kabhi `2n ≤ 2 · 10^18` paar nahi karta, jo aa jaata hai.
- Kya total 64-bit hai? Haan; `F(10^18)` `2 · 10^18` se thoda kam hai.
- Kya jawab `F(b) - F(a)` hai, `F(b + 1) - F(a)` nahi? Haan.
- JavaScript me numbers `2^53` paar karte hain, isliye hum `BigInt` lete hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ginti ko ulatne me tha: "har step me kitne bulbs badalte hain" se "har bulb ko kitne steps badalte hain" tak. Sawaal ulatne ke baad har bulb ki ek seedhi lay hai, aur lay ko simulation ki jagah ek bhaag se gina ja sakta hai.

## Jaancho aur seekho

Pehle sample par code ko chalte dekho: `flipsFromZero` ki chaar calls, har ek har bulb ke liye ek term jodti hai. Dekho `step` frame dar frame double hota hai, aur terms `n // step` har baar lagbhag aadhe hote hain: yahi aadha hona total ko `2n` se neeche rakhta hai.

[[visual:bit-flips-dry-run]]

### Time complexity kya hai?

`flipsFromZero(n)` `n` tak har power of two ke liye ek baar loop karta hai, lagbhag `log2 n ≤ 60` baar. Har jode par do calls, to Time complexity `O(t · log b)` hai, `10^4` jodon ke liye lagbhag `1.2 · 10^6` chhote steps. Brute force har jode par `O(b - a)` hai.

### Space complexity kya hai?

`O(1)`.

### Amortized nazariya

Ye samasya har amortized-analysis chapter ka binary counter hai, exact numbers ke saath:

- **Aggregate method.** Humne bas saare steps ke flips jode: `F(n) = n + n/2 + n/4 + ... < 2n`. To 0 se `n` steps `2n` se kam flips ke hain, har step par average 2 se kam, jabki ek step 60 ka ho sakta hai.
- **Bank method.** Har step 2 coins de: 1 us bulb ke liye jise wo **jalata** hai (har step theek ek bulb jalata hai), aur 1 us bulb par chhoda. Jab baad ka step bulb **bujhata** hai, wo bulb par pada coin use karta hai. Har jalta bulb ek coin rakhta hai, to bank kabhi 0 se neeche nahi jaata, aur `n` steps zyada se zyada `2n` ke hain.
- **Potential.** Maan lo `Φ` jalte bulbs ki ginti hai. Jo step `k` bulbs bujhata aur 1 jalata hai uski cost `k + 1` hai, aur `Φ` `1 - k` se badalta hai. Asli cost plus badlaav `k + 1 + 1 - k = 2` hai, har baar.

Dhyaan do ki teeno ko aisa run chahiye jo **0 se shuru** ho, ya kam se kam ye flips **minus** shuru me jalte bulbs ko seemit karte hain. `a = 2^60 - 1` (saare bulbs jalte) se shuru karo to ek akela step 61 ka hai. Amortized seema lambe runs ke baare me hai.

### Brute force bekaar kyun hai, numbers me

Anti tests me `a = 0` aur `10^18` tak ke `b` ke saath `10^4` jode hain. Step-by-step loop kul lagbhag `5 · 10^21` steps karta. Jo computer har second `10^9` seedhe steps karta hai use ek lakh saal se zyada lagte. Formula ko har call par lagbhag 60 steps chahiye, kul `1.2 · 10^6` steps, jo kuch milliseconds hain. Yahi "operations simulate karo" aur "gino ki har operation kya chhoota hai" ka farak hai.

### Ye idea kahan wapas aata hai

Lesson ka doubling dynamic array bhes badle wahi series hai: sizes 1, 2, 4, ... par copies milkar `2n` se kam hain, bilkul `n + n/2 + n/4 + ...` jaise. Monotonic stack ka "har index ek baar push aur ek baar pop" bhi operations ki jagah items se ginti hai. Jab bhi kisi operation ki cost uchhle, poochho: **har operation kya chhoota hai, aur har cheez kul kitni baar chhui jaati hai?** Agar har cheez fixed baar chhui jaati hai, ya itni baar jo tezi se ghatti hai, to total chhota hai.

### Dilchasp observations

- `F(b) - F(a)` zyada se zyada `2(b - a) + 60` hai: lambi range har step par lagbhag 2 flips ki hai, chhoti range har step par zyada ki ho sakti hai.
- Even number se step hamesha theek 1 bulb flip karta hai. Saare steps me se aadhe 1 ke hain.
- `F(2^k) = 2^(k+1) - 1`: 0 se power of two tak, ek ko chhodkar har bulb jalta aur phir bujhta hai.
- Jawab kabhi is par nirbhar nahi ki kitne bulbs hain, jab tak kaafi hain.
- Jawab lagbhag theek `2(b - a)` ki tarah badhte hain: closed form ka `- popcount` hissa zyada se zyada 60 hai, `10^18` ke saamne chhota. To kisi bhi bade jawab ki jhatpat jaanch "steps ki ginti ka lagbhag do guna" hai.

### Aam galtiyan

- `b - a + 1` steps ginna.
- `int` total: jaise hi `b` lagbhag `1.07 · 10^9` paar kare, galat, kyunki `F(b)` lagbhag `2b` hai. Chhoti range ka `F(b) - F(a)` bhi tab galat hai, kyunki dono totals ghatne se pehle overflow karte hain.
- `int` step jo `2^31` par overflow kare, to loop ya kabhi khatam nahi hota ya bahut jaldi khatam hota hai.
- Floating point me `n / 2^i` aur rounding: bade `n` ke liye galat.
- Steps ek-ek karke karna: sahi, bahut slow.

### Apna code kaise test karo

`0 ≤ a ≤ b ≤ 200` wale saare jodon (lagbhag 20000 jode) ke liye brute force chalao aur milao. Phir kuch bahut bade `n` ke liye closed form `2n - popcount(n)` ko apne `flipsFromZero(n)` se jaancho. Ant me jaancho ki 59 tak har `k` ke liye jodi `2^k - 1` aur `2^k` `k + 1` deti hai.

### Hamare tests kaunse edge cases jaanchte hain

`a = b`, `a = 0`, powers of two me jaane wale akele steps (`3 4`, `7 8`, `1023 1024`, `2^59 - 1` se `2^59`), even numbers se akele steps, `2^31` ke aar-paar ranges, `0` se `10^18`, aur `10^18` tak ke `10^4` random jode.

### Interview follow-ups

- "Ek reset operation jodo jo har bulb bujha de." Iski cost jalte bulbs ki ginti hai, jiska bhugtaan bank pehle hi kar chuka hai, to increments aur resets milkar bhi amortized `O(1)` hain.
- "Decrements bhi allow karo." Tab amortized seema toot jaati hai: `2^k - 1 -> 2^k -> 2^k - 1 -> ...` har step par `k + 1` ka hai.
- "Decimal counter ka kya?" Digit `i` `n / 10^i` baar badalta hai, to wahi idea `n + n/10 + n/100 + ...` deta hai, `1.12n` se kam.
- "Har bulb `i` ko flip karne ki cost `w_i` hai." Tab jawab `w_i · (b / 2^i - a / 2^i)` ka jod hai: har bulb ki wahi ginti, ab wazan ke saath.
- "`a` aur `b` ke beech kaunsa akela step sabse mehenga hai?" Range me sabse badi power of two ke multiple me jaane wala step: sabse bada `k` dhoondho jiske liye `(a, b]` me `2^k` ka multiple ho.

**Reflection: step dar step ginne par 1, 2, 1, 3, 1 ki uchhalti cost dikhti hai; bulb dar bulb ginne par shaant series `n + n/2 + n/4 + ...` dikhti hai. Jo ginte ho use badalna, operations se un cheezon tak jo wo chhoote hain, aggregate method ka dil hai, aur ye `10^18`-step simulation ko 60-step loop bana deta hai.**
