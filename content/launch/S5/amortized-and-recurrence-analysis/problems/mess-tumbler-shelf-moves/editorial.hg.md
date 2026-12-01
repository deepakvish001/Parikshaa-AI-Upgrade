## Samasya

**Ek shelf `c` slots se shuru hota hai. Jab ek tumbler aata hai aur shelf bhara hai, to har tumbler `k` zyada slots wale naye shelf par move hota hai. `n` tumblers ke baad kul kitne moves hue? `t` din ka jawab do, har ek `O(1)` me.**

```text
Input              Output
4                  9
5 2 1              0
3 4 2              18
10 3 3             7
8 7 5
```

Din 1: tumblers 3, 4 aur 5 par badlaav 2, 3 aur 4 tumblers move karte hain, to 9. Din 2: sab kuch aa jaata hai, to 0. Din 3: tumblers 4, 7 aur 10 par badlaav 3, 6 aur 9 move karte hain, to 18. Din 4: ek badlaav 7 move karta hai.

## Samasya samjho

Seedha code par mat kudo. Ye samasya simulation jaisi dikhti hai, par numbers batate hain ki simulation khatam nahi hoga. Isliye pehle theek-theek samajhna hai ki move **kab** hota hai.

> **Note:** Interview me sawaal "mehenga step theek kab hota hai?" kisi bhi code se zyada keemti hai. Yahan jawab hai "jab ek tumbler aata hai aur shelf pehle se bhara hai", aur shabd **aata hai** hi poora off-by-one tay karta hai.

Statement ko uske **key parts** me todte hain:

- Shelf `c` slots ke saath **khaali** shuru hota hai.
- Tumblers **ek-ek karke** aate hain, kul `n`.
- Badlaav tabhi hota hai jab ek tumbler **aata hai** aur shelf ko **bhara** paata hai.
- Badlaav purane shelf ke **har tumbler ko move** karta hai: agar purane shelf me `cap` slots the, to `cap` moves.
- Naye shelf me `cap + k` slots hote hain. To sizes hain `c`, `c + k`, `c + 2k`, aur aage aise hi.
- Hum **kul moves** print karte hain, badlaavon ki ginti nahi.

Koi bhi logic se pehle, us function ka shape likhte hain jise hum bharenge:

```cpp
long long totalMoves(long long n, long long c, long long k) {
    // return the moves of one day:
    // shelves of size c, c + k, c + 2k, ... ; each change moves a full shelf
}
```

Andar ka kaam abhi nahi pata. Par itna pata hai ki ye teen numbers leta hai aur ek number lautata hai jo bahut bada ho sakta hai.

### Input ke baare me sawaal

- Kya `n` `c` se chhota ho sakta hai? **Haan.** Tab sab kuch aa jaata hai aur jawab 0 hai.
- Kya `n` theek `c` ho sakta hai? **Haan.** Din ke ant me shelf bhara hai, par koi aur nahi aata, to jawab phir bhi 0 hai.
- Kya `k` 1 ho sakta hai? **Haan.** Tab shelf bahut dheere badhta hai aur badlaav bahut hote hain.
- Numbers kitne bade hain? **Har ek `10^9` tak**, aur `10^4` din tak.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? `c = 1`, `k = 1` aur `n = 10^9` par moves hain `1 + 2 + ... + 999999999`, jo `499999999500000000` hai. Ye lagbhag `5 · 10^17` hai. **32-bit `int` overflow karta hai; 64-bit chahiye.**
- Kya final shelf size bhi print karna hai? **Nahi**, sirf moves.

### Niyam ke baare me sawaal

- Kya badlaav sirf naye tumbler ko move karta hai? **Nahi.** Wo purane shelf ke **har** tumbler ko move karta hai. Isiliye wo mehenga hai.
- Naye shelf me `k` slots hain ya `cap + k` slots? **`cap + k`.** Ye purana size plus `k` hai, to sizes badhte rehte hain.
- Kya ek tumbler ke liye do badlaav ho sakte hain? **Nahi.** Naye shelf me kam se kam ek khaali slot hota hai, kyunki `k ≥ 1`.
- Kya din aapas me jude hain? **Nahi.** Har din phir se `c` slots ke khaali shelf se shuru hota hai.

Kaam ko apne shabdon me dobara kehte hain: **shelf sizes `c, c + k, c + 2k, ...` ki list banao, sirf wo sizes rakho jo zyada se zyada `n - 1` hain, aur unhe jod do.** Agar hum samasya ko aise ek line me keh sakte hain, to hum tez tareeka dhoondhne ke liye taiyaar hain.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain aur har shelf likh dete hain.

```text
n = 5, c = 2, k = 1
shelves:  2 -> 3 -> 4 -> 5
changes when tumbler 3, 4, 5 arrive
moves:    2 + 3 + 4 = 9
```

**Kyun ye example?** Ye pehla sample hai. Ye dikhata hai ki har badlaav ek **poora bhara shelf** move karta hai, aur moves har baar `k` se badhte hain.

```text
n = 7, c = 3, k = 4
shelves:  3 -> 7
change when tumbler 4 arrives (3 moves)
tumbler 7 fills the shelf of 7 exactly; nobody comes after it
moves:    3
```

**Kyun ye example?** Ye off-by-one ka jaal hai. 7 wala shelf ant me **bhara** hai, par tumbler 8 hai hi nahi, to wo kabhi nahi badalta. `n = 8` par jawab `3 + 7 = 10` hota.

```text
n = 3, c = 4, k = 2
the shelf of 4 never fills
moves:    0
```

**Kyun ye example?** Ye khaali case hai: jab `n ≤ c`, koi badlaav hota hi nahi.

Kuch observations:

- Shelf sizes ek **arithmetic sequence** hain: `c`, `c + k`, `c + 2k`, ...
- Size `cap` ka shelf theek tab badalta hai jab tumbler number `cap + 1` aata hai. Wo tumbler tabhi hai jab `cap + 1 ≤ n`, yaani **`cap ≤ n - 1`**.
- To moves sequence ke un sab sizes ka jod hain jo **zyada se zyada `n - 1`** hain.

### Brute force

Seedha idea hai shelves par ek-ek karke chalna:

```python
cap = c
moves = 0
while cap < n:      # tumbler cap + 1 exists, so this shelf is changed
    moves += cap
    cap += k
```

Ye sahi hai. Condition `cap < n` wahi hai jo `cap ≤ n - 1`, yaani hamara observation. Par ye kitne rounds chalata hai? Lagbhag `n / k`. `k = 1` aur `n = 10^9` par ye **ek** line ke liye ek arab rounds hain, aur lines `10^4` tak hain. Ye bahut zyada slow hai.

Phir bhi brute force kaam ka hai. Ise din 3 (`n = 10`, `c = 3`, `k = 3`) par chalao aur dekho ye kaunse shelves jodta hai:

```text
cap = 3:   3 < 10, so add 3    -> moves = 3,  cap = 6
cap = 6:   6 < 10, so add 6    -> moves = 9,  cap = 9
cap = 9:   9 < 10, so add 9    -> moves = 18, cap = 12
cap = 12: 12 < 10 is false     -> stop, answer 18
```

Loop ne `3`, `6` aur `9` jode: sequence `3, 6, 9, 12, ...` ke pehle teen terms. Loop asal me sirf ek sawaal ka jawab deta hai: "kitne terms, aur unka jod kya hai?". Ye arithmetic series ka sawaal hai, aur series ka formula hota hai. Is loop ko hum apna **checker** bhi rakhenge: chhote inputs par iska jawab formula ke jawab ke barabar hona chahiye.

Simulation imaandaar hai, par wo har badlaav ka alag se bhugtaan karta hai. Chalo poori series ek step me jodte hain.

### Optimal

Maan lo `m` badlaavon ki ginti hai. Badle gaye shelves hain `c`, `c + k`, ..., `c + (m - 1)k`, aur aakhri wala bhi zyada se zyada `n - 1` hona chahiye:

```text
c + (m - 1) · k ≤ n - 1
(m - 1) · k ≤ n - 1 - c
m - 1 = (n - 1 - c) / k        (integer division, rounds down)
m = (n - 1 - c) / k + 1
```

Ye tabhi chalta hai jab `n - 1 - c ≥ 0`, yaani `n > c`. Jab `n ≤ c` ho to koi badlaav nahi aur jawab 0 hai. Ye check pehle karna zaroori hai: C++ aur Java me `(n - 1 - c) / k` negative upar wale hisse ke saath **zero ki taraf** round hota hai, to `(-1) / 5` `0` hai aur `m` galti se 1 ban jaata.

`+ 1` kahan se aaya? Sequence ke terms ginna ek classic off-by-one hai. Terms ke number `0, 1, ..., m - 1` hain, to sabse bada index `m - 1` hai, aur ginti sabse bade index se ek zyada hai. Din 3 par jaancho: badle gaye shelves `3, 6, 9` hain, sabse bada index `(10 - 1 - 3) / 3 = 2` hai, aur ginti `2 + 1 = 3` hai. Yahi niyam batata hai ki 10 metre ki baadh me har metre par ek khamba ho to 11 khambe hote hain.

Ab arithmetic series jodo:

```text
moves = c + (c + k) + (c + 2k) + ... + (c + (m - 1)k)
      = m · c + k · (0 + 1 + ... + (m - 1))
      = m · c + k · m · (m - 1) / 2
```

Guna `m · (m - 1)` hamesha even hota hai, to 2 se bhaag bilkul exact hai. Ye raha poora function:

```python
def total_moves(n, c, k):
    if n <= c:
        return 0
    m = (n - 1 - c) // k + 1
    return m * c + k * m * (m - 1) // 2
```

Pehle sample ke chaaron din par ise haath se chalate hain, pehli line se:

```text
day 1: n = 5,  c = 2, k = 1:  m = (5 - 1 - 2) / 1 + 1 = 3;  moves = 3·2 + 1·3·2/2 = 6 + 3 = 9
day 2: n = 3,  c = 4, k = 2:  n <= c, so 0
day 3: n = 10, c = 3, k = 3:  m = (10 - 1 - 3) / 3 + 1 = 3; moves = 3·3 + 3·3·2/2 = 9 + 9 = 18
day 4: n = 8,  c = 7, k = 5:  m = (8 - 1 - 7) / 5 + 1 = 1;  moves = 1·7 + 0 = 7
```

Chaaron `9 0 18 7` se milte hain.

Ek shelf niyam aur har chhote `n` ke liye formula ko brute force se bhi milate hain. `c = 2` aur `k = 1` lo, to shelves `2, 3, 4, 5, ...` hain:

```text
n   changed shelves (cap <= n - 1)   m   formula m·2 + m(m-1)/2   brute
1   none                             0   0                        0
2   none                             0   0                        0
3   2                                1   2                        2
4   2, 3                             2   4 + 1 = 5                5
5   2, 3, 4                          3   6 + 3 = 9                9
6   2, 3, 4, 5                       4   8 + 6 = 14               14
```

Har row milti hai. Uchhaal dekho: `n = 5` se `n = 6` jaane par ek aur tumbler ke liye 5 moves judte hain, yaani poora ek shelf. Ek tumbler ki cost fixed nahi hai; ye is par nirbhar hai ki use shelf bhara milta hai ya nahi.

Ek galat mod dekhne laayak hai: "shelf tab badalta hai jab wo bhar jaata hai". Tab condition `cap ≤ n - 1` ki jagah `cap ≤ n` ho jaati hai:

```python
def total_moves(n, c, k):
    if n < c:
        return 0
    m = (n - c) // k + 1
    return m * c + k * m * (m - 1) // 2
```

`n = 5, c = 2, k = 1` par ye `m = 4` aur `2 + 3 + 4 + 5 = 14` deta hai, 9 nahi. `n = c` par ye poora shelf move kar deta hai jabki koi aaya hi nahi. **Seekh: mehenga step tab hota hai jab agla item aata hai, tab nahi jab container bhar jaata hai. Formula likhne se pehle theek pal likh lo.**

Doosra jaal size ka hai. Sabse bada case jaancho: `c = 1`, `k = 1`, `n = 10^9`. Tab `m = 999999999` aur `k · m · (m - 1)` lagbhag `10^18` hai. Ye signed 64-bit integer me aa jaata hai (lagbhag `9.2 · 10^18` tak), par 32-bit `int` me nahi. Asal me `c = k = 1` ke saath total `n = 65537` par hi `2147483647` paar kar jaata hai.

> **Note:** Kya beech ka guna `k · m · (m - 1)` har input ke liye surakshit hai, sirf is ek ke liye nahi? Kyunki `m - 1 ≤ (n - 1 - c) / k`, hume milta hai `k · (m - 1) ≤ n`, to `k · m · (m - 1) ≤ n · m ≤ 10^9 · 10^9 = 10^18`. Hamesha sabse bada **beech ka** value jaancho, sirf final jawab nahi.

## Code likho

Agar examples aur formula ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum `n ≤ c` par 0 lautate hain, division se **pehle**? Haan, to negative upar wala hissa kabhi `/` tak nahi pahunchta.
- Kya ginti `(n - 1 - c) / k + 1` hai, `n - 1` (jo tumbler aata hai) ke saath, `n` nahi? Haan.
- Kya `n`, `c`, `k`, `m` aur result **64-bit** hain? Haan: C++ aur C me `long long`, Java me `long`. JavaScript me jawab `2^53` paar kar sakta hai, isliye hum `BigInt` lete hain.
- Kya order `k * m * (m - 1) / 2` hai, pehle guna phir bhaag? Haan; `m · (m - 1)` even hai, to kuch nahi khota.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam badlaav ka theek pal dhoondhne me tha.

## Jaancho aur seekho

Pehle sample par code ko chalte dekho: din 2 pehle check par ruk jaata hai, aur baaki din pehle `m` nikaalte hain aur phir series.

[[visual:tumbler-dry-run]]

### Time complexity kya hai?

Har din kuch guna aur ek bhaag hai, to har din `O(1)`. Poore program ki Time complexity `O(t)` hai, zyada se zyada `10^4` din. Brute force har din `O(n / k)` shelves par chalta hai, saare dinon me lagbhag `10^13` rounds tak.

### Space complexity kya hai?

`O(1)`: har din kuch numbers. Hum shelves kabhi store nahi karte.

### Asli array ke liye +k growth bura idea kyun hai?

Ye samasya dynamic arrays ka asli sabak hai. Jo vector fixed `k` se badhta hai wo `c + (c + k) + ...` items copy karta hai, jo `n` pushes ke liye lagbhag `n^2 / (2k)` hai. `n` se bhaag do: har push **average me** lagbhag `n / (2k)` copies ka hai. Ye average `n` ke saath badhta hai, to push amortized `O(1)` **nahi** hai. `n = 10^9`, `c = 1`, `k = 1000` (doosre sample ka din 1) par lagbhag `5 · 10^14` moves hain, har tumbler par aadha million.

Ise us shelf se milao jo **double** hota hai. Sizes hain `c`, `2c`, `4c`, ..., aur moves hain `c + 2c + 4c + ...` `n - 1` tak, jo `2n` se kam hai. Yaani har tumbler par 2 se kam moves, `n` chahe kitna bhi bada ho. Ye lesson ka aggregate method hai: poore run ke saare mehenge steps jodo, phir operations ki ginti se bhaag do.

### Bank ke coins se ek jaanch

Lesson ka bank method ek aur tareeka deta hai ye dekhne ka ki ye growth niyam mehenga kyun hai. Maan lo har tumbler aate waqt `P` coins ki fixed fees deta hai, aur har move bank se chukaaya jaata hai. Double hone wale shelves ke liye 3 coins ki fees hamesha kaafi hai. Kya +k shelves ke liye koi fixed fees kaafi ho sakti hai?

Size `cap` wale shelf ko dekho. Use pichhle badlaav ke baad aaye tumblers bharte hain, jo sirf `k` hain (pichhle shelf me `cap - k` slots the). Un `k` tumblers ne milkar `k · P` coins diye. Is shelf ka badlaav `cap` moves ka hai. Bank hamesha 0 se upar rahe, iske liye har shelf par `k · P ≥ cap` chahiye, par `cap` badhta rehta hai jabki `k · P` wahi rehta hai. To **koi fixed fees kaam nahi karti**: der-saber bank 0 se neeche jaata hai. Ye wahi `n^2 / (2k)` wala sach hai, ek-ek badlaav karke dekha hua.

### Dilchasp observations

- Jawab sirf is par nirbhar hai ki **kaunse shelves kisi ke aane par bhare the**, to ye run ke ek chhote varnan par jod hai, tumblers par nahi.
- Jo `n` tumblers shelf ko **theek** bhar dete hain aur `n + 1` tumblers ke jawab bahut alag ho sakte hain: extra tumbler poore shelf ka bhugtaan karta hai.
- Fixed `n` ke liye bada `k` hamesha kam moves deta hai, aur sabse bada mumkin `k` zyada se zyada ek badlaav deta hai.
- Badlaavon ki ginti `m` zyada se zyada lagbhag `n / k` hai, par moves lagbhag `m^2 · k / 2` hain. Mehenge steps ki ginti seedhi line me badhti hai, unka total quadratic: har badlaav pichhle se thoda mehenga hai.

### Aam galtiyan

- Shelf bharte hi badalna: jab bhi `n` shelf ko theek bhar de, ek badlaav zyada.
- `n ≤ c` case bhoolna: C++ aur Java me `(n - 1 - c) / k` zero ki taraf round hota hai, to `n = 3, c = 4` par ye `m = 1` aur galat jawab 4 deta hai.
- Total ke liye `int`: jaise hi wo `2147483647` paar kare, galat.
- Guna se pehle bhaag: `k * (m * (m - 1) / 2)` theek hai, par `k / 2 * m * (m - 1)` odd `k` ka aadha kho deta hai.
- Shelves par loop: sahi, par `k = 1` ke liye bahut slow.
- Java ya C me numbers `int` me padhna aur sirf jawab `long` rakhna: inputs aa jaate hain, par `m * c` store hone se pehle `int` me banta hai, aur overflow karta hai.

### Apna code kaise test karo

Submit karne se pehle apne formula ko har chhote input par brute-force loop se milao: jaise saare `n`, `c`, `k` 1 se 30 tak. Ye sirf 27000 lines hain, aur unke liye loop tez hai. Agar ek bhi line alag aaye, use print karo aur dono ko haath se chalao. Is samasya ke zyadatar bugs `n = c`, `n = c + 1`, ya kisi baad wale shelf ko theek bharne wale `n` par dikhte hain, aur aisa check unhe ek second me pakad leta hai.

### Hamare tests kaunse edge cases jaanchte hain

`n ≤ c` (koi badlaav nahi), `n = c` aur `n = c + 1`, baad wale shelf ko theek bharne wala `n` aur ek tumbler zyada, bahut bada `k` (ek badlaav), `c = k = 1` (sabse bade jawab), `2147483647` se thoda upar ke totals, aur sabse bade numbers ke saath `10^4` din.

### Interview follow-ups

- "Final shelf size bhi print karo." `n > c` par ye `c + m · k` hai, warna `c`.
- "Agar har naya shelf **do guna** bada ho to?" Sizes `c, 2c, 4c, ...` par loop chalao jab tak wo zyada se zyada `n - 1` hain. `n ≤ 10^9` ke liye ye sirf lagbhag 30 hain.
- "Average me har push kitne ka hai?" Moves ko `n` se bhaag do. +k growth me ye `n / (2k)` jaisa badhta hai; doubling me 2 se neeche rehta hai.
- "Kaunsa `k` total ko budget `B` ke andar rakhta hai?" `k` badhne par total ghatta hai, to `k` par 1 se `n` tak binary search karo aur formula ko test ki tarah use karo. Ye lagbhag 30 steps ka `O(1)` kaam hai.
- "Agar Raju bhaiya tumblers wapas bhi le jaayein to?" Tab shelf chhota bhi ho sakta hai, aur operations ka order maayne rakhta hai. Shrink niyam dhyaan se chunna padta hai, warna kinare par ek push aur ek pop dono poore shelf ka bhugtaan kar sakte hain. Is chapter ki samasya `thali-rack-bulk-resize` theek isi ke baare me hai.

**Reflection: simulation aur formula ek hi cheez ginte hain, wo shelves jo tumbler aane par bhare hain. Loop unse ek-ek karke milta hai; formula dekhta hai ki wo ek arithmetic series banate hain aur unhe ek step me jod deta hai. Mehenge step ka theek pal dhoondhna hi dono ko sahi banata hai.**
