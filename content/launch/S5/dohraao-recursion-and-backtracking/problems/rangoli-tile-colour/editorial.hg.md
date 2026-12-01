## Samasya

**Level-0 pattern ek dark tile hai. Level-`k` pattern ek square me chaar level-`(k − 1)` patterns hain, aur bottom-right wale ke colours badle hue hain. Har sawaal `(k, r, c)` ke liye row `r`, column `c` wali tile ka colour print karo, pattern banaye bina.**

```text
Input    Output
3        L
2 4 3    D
1 1 2    D
2 3 2
```

Level-2 pattern me row 4 `D L L D` hai, to column 3 `L` hai. Level 1 ki row 1 `D D` hai, to column 2 `D` hai. Level 2 ki row 3 `D D L L` hai, to column 2 `D` hai.

## Samasya samjho

Turant code par mat koodo. Ye revision ki samasya hai, to pehle poochho ki module ka kaun sa tool chahiye. Level `k` ka pattern **khud ki chhoti copies se bana hai**. Ye leap of faith ka ishaara hai: level `k` ki samasya ko level `k − 1` ke jawab par bharosa karke hal karo.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan teen sawaal sab kuch tay karte hain: "rows aur columns 0 se gine jaate hain ya 1 se?", "kaun sa quarter badla hua hai?" aur "`r` aur `c` kitne bade ho sakte hain?"

Chalo statement ko uske **key hisson** me todte hain:

- Level-`k` pattern me **`2^k` rows aur `2^k` columns** hain.
- Ise **chaar quarters** me kaata gaya hai, har ek `2^(k − 1)` rows aur columns ka level-`(k − 1)` pattern.
- Teen quarters **seedhi copies** hain. Sirf **bottom-right** wala **badla hua** hai.
- Rows aur columns **1 se** gine jaate hain.
- `k` **60** tak jaata hai, to ek side `2^60` ho sakti hai. **Hum pattern bana nahi sakte.**
- **`10^4` tak sawaal** hain, har ek ka apna `k`.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
char tileColour(int k, long long r, long long c) {
    // level 0: one dark tile
    // half = 2^(k - 1), the side of a quarter
    // find the quarter of (r, c), and the position inside it
    // ask the smaller pattern, and swap the colour if it is the bottom-right quarter
}
```

Har line abhi nahi pata. Par ye pata hai ki function ek level aur ek jagah leta hai aur ek akshar lautata hai.

### Input ke baare me sawaal

- Kya `k` 0 ho sakta hai? **Haan.** Tab pattern ek tile hai, to `r = c = 1`, aur jawab `D` hai.
- `k` kitna bada hai? **60 tak.**
- `r` aur `c` kitne bade hain? **`2^60` tak**, yaani `1152921504606846976`. Iske liye **64 bits** chahiye.
- Kya jagah hamesha pattern ke andar hai? **Haan**, `1 ≤ r, c ≤ 2^k`.
- Kitne sawaal? **`10^4` tak.**

### Output ke baare me sawaal

- Kya print karna hai? **Har sawaal ka ek akshar**, `D` ya `L`, apni line par.
- Kya jawab doosre sawaalon par nirbhar hai? **Nahi.** Har sawaal alag hai.

> **Note:** Jawab ek akshar hai, par raaste ke numbers bahut bade hain. Level-60 pattern ki beech wali line `2^59` par hai. Hamesha poochho ki tumhare code ki har value kitni badi hoti hai, sirf input aur output ki nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo level-3 pattern dekhte hain, chaaron quarters ke nishaan ke saath:

```text
         c: 1 2 3 4 | 5 6 7 8
r = 1       D D D D | D D D D
r = 2       D L D L | D L D L
r = 3       D D L L | D D L L
r = 4       D L L D | D L L D
            --------+--------
r = 5       D D D D | L L L L
r = 6       D L D L | L D L D
r = 7       D D L L | L L D D
r = 8       D L L D | L D D L
```

Top-left, top-right aur bottom-left quarters har ek level-2 pattern hain. Bottom-right quarter level-2 pattern hai jisme `D` aur `L` badal diye gaye hain. Chalo is par teen sawaal aazmaate hain.

```text
k = 3, r = 2, c = 7   ->  top-right quarter, position (2, 3) of level 2   ->  D
```

**Kyun ye example?** Tile ek seedhi copy me hai, par column doosre aadhe me hai. Level 3 ka column 7 copy ka column `7 − 4 = 3` hai. Row 2 row 2 hi rehti hai. Colour copy jaisa hi hai.

```text
k = 3, r = 6, c = 7   ->  bottom-right quarter, position (2, 3) of level 2 is D, swapped   ->  L
```

**Kyun ye example?** Quarter ke andar jagah pehle example jaisi hi hai, par ab badle hue quarter me. Row aur column dono 4 se khisakte hain, aur colour palat jaata hai.

```text
k = 1, r = 1, c = 1   ->  top-left quarter, position (1, 1) of level 0   ->  D
```

**Kyun ye example?** Ye sabse chhota kadam hai: ek aur call level 0 tak pahunch jaati hai. Isse dikhta hai ki level 0 hi akela base case hai jo chahiye: level-1 ka sawaal hamesha ek kadam neeche akeli dark tile tak jaata hai.

Kuch observations:

- Level `k` ki ek tile **theek ek** quarter me hoti hai. To har call **ek** call karti hai, chaar nahi.
- Tile ka quarter sirf **do haan/na jawabon** par nirbhar hai: kya `r` neeche wale aadhe me hai (`r > half`), aur kya `c` daayen aadhe me hai (`c > half`)?
- Quarter ke andar jagah **`r − half`** hai agar row neeche wale aadhe me hai, warna `r`; `c` ke liye bhi yahi.
- Colour **sirf tab badalta hai jab dono jawab haan hon**.
- Har call `k` ko ek se ghatati hai. Zyada se zyada `k` calls ke baad hum level 0 par pahunchte hain. To search hamesha khatam hoti hai.

### Brute force

Sabse seedha idea hai ki niyam se poora pattern banao aur tile padh lo:

```python
def build(k):
    if k == 0:
        return [["D"]]
    small = build(k - 1)
    swapped = [["L" if x == "D" else "D" for x in row] for row in small]
    top = [row + row for row in small]
    bottom = [small[i] + swapped[i] for i in range(len(small))]
    return top + bottom
```

Phir jawab `build(k)[r - 1][c - 1]` hai, kyunki Python lists index 0 se shuru hoti hain aur hamari rows 1 se.

Ye sahi hai, aur chhote cases jaanchne ka achha tareeka hai. Par size dekho:

```text
k     tiles in the pattern
5     1024
10    1048576
20    1099511627776
60    about 1.3 * 10^36
```

`k = 10` par grid me pehle se das lakh tiles hain. `k = 20` par lagbhag ek trillion chahiye: koi computer itna nahi rakhta. Time aur space dono `O(4^k)` hain. Hume ek tile ka colour chahiye, baaki tiles likhe bina.

### Optimal

Chalo **leap of faith** use karte hain. Maan lo `tileColour(k − 1, r', c')` level-`(k − 1)` pattern ki kisi bhi tile ka sahi colour pehle se lautata hai. Hum nahi poochhte kaise. Hum sirf tay karte hain ki `(r, c)` kis quarter me hai, us quarter ke andar kahan baitha hai, aur kya quarter badla hua hai.

Maan lo `half = 2^(k − 1)`. Tab:

- **`k == 0`:** pattern ek dark tile hai. **`D`** lautao. Ye base case hai.
- **Warna:** `nr = r − half` agar `r > half`, warna `r`. `nc = c − half` agar `c > half`, warna `c`. Poochho `inner = tileColour(k − 1, nr, nc)`.
- **Agar `r > half` aur `c > half`:** tile badle hue quarter me hai. `inner` ka **doosra** colour lautao.
- **Warna:** **`inner`** bina badle lautao.

```python
def tile_colour(k, r, c):
    if k == 0:
        return "D"
    half = 1 << (k - 1)
    flip = r > half and c > half
    nr = r - half if r > half else r
    nc = c - half if c > half else c
    inner = tile_colour(k - 1, nr, nc)
    if flip:
        return "L" if inner == "D" else "D"
    return inner
```

Kya leap surakshit hai? Nayi jagah level-`(k − 1)` pattern ki asli tile honi chahiye. Agar `r ≤ half`, to `1 ≤ r ≤ 2^(k − 1)`, theek. Agar `r > half`, to `half + 1 ≤ r ≤ 2^k`, isliye `1 ≤ r − half ≤ 2^(k − 1)`, ye bhi theek. `c` ke liye bhi yahi sach hai. Chhoti call ko sahi sawaal milta hai, to bharose se wo sahi colour deti hai, aur hamara jawab bhi sahi hai.

Ab sample ke pehle sawaal `k = 2, r = 4, c = 3` ka recursion tree banate hain. Har call **ek** call karti hai, to tree ek seedha raasta hai:

```text
tileColour(2, 4, 3)      half 2, 4 > 2 and 3 > 2: bottom-right, swap; ask (1, 2, 1)
  tileColour(1, 2, 1)    half 1, 2 > 1 but 1 <= 1: bottom-left, no swap; ask (0, 1, 1)
    tileColour(0, 1, 1)  base case: returns D
  tileColour(1, 2, 1)    no swap: returns D
tileColour(2, 4, 3)      swap D: returns L
```

Chalo stack frames bhi step by step likhte hain, neeche wale frame se upar wale tak. Computer memory me asal me yahi rakhta hai:

```text
step 1  [tc(2,4,3)]                          half 2: bottom-right, ask (1, 2, 1)
step 2  [tc(2,4,3), tc(1,2,1)]               half 1: bottom-left, ask (0, 1, 1)
step 3  [tc(2,4,3), tc(1,2,1), tc(0,1,1)]    base case: D
step 4  [tc(2,4,3), tc(1,2,1)]               inner D, no swap: returns D
step 5  [tc(2,4,3)]                          inner D, swap: returns L
```

Picture se milao: level 2 ki row 4 `D L L D` hai, aur column 3 `L` hai. Doosra sawaal, `(1, 1, 2)`, level 1 ke top-right quarter me jaata hai aur phir level 0 par: kahin badlaav nahi, to `D`. Teesra, `(2, 3, 2)`, bottom-left (badlaav nahi), phir top-right (badlaav nahi), phir base: `D`. To print hui lines `L`, `D` aur `D` hain.

> **Note:** time = calls × har call ka kaam. Pattern me `4^k` tiles hain, par hum sirf `k + 1` calls karte hain, har ek `O(1)`. Har kadam par hum pattern ke teen quarter phenk dete hain. Isiliye ye itna tez hai.

Chalo sabse gehre case ka ek aur hand run karte hain, level 60 ka bottom-right kona, `r = c = 2^60`. Ye har level par bottom-right quarter me hai:

```text
tileColour(60, 2^60, 2^60)  ->  swap, ask (59, 2^59, 2^59)
tileColour(59, 2^59, 2^59)  ->  swap, ask (58, 2^58, 2^58)
...
tileColour(1, 2, 2)         ->  swap, ask (0, 1, 1)
tileColour(0, 1, 1)         ->  D
```

61 frames, jitne is samasya me sabse zyada ho sakte hain. Upar wapas aate waqt colour 60 baar badalta hai. Even baar badalne se wapas `D` milta hai. Isi wajah se doosre sample ka kona `(4, 16, 16)` bhi `D` hai. Yahan ek frame me kuch hi numbers hain, to 61 frames kisi bhi stack ke liye kuch nahi: hume big-stack thread ya loop nahi chahiye.

Chalo doosre sample ke pehle sawaal `(3, 6, 7)` ka bhi hand run karte hain, kyunki isme teenon tarah ke quarter aate hain. Hum level, jagah, quarter aur frame jawab ke saath kya karega, likhte hain:

```text
level  r  c  half  quarter        position inside  on the way back
3      6  7  4     bottom-right   (2, 3)           swap
2      2  3  2     top-right      (2, 1)           keep
1      2  1  1     bottom-left    (1, 1)           keep
0      1  1  -     base case      -                D
```

Ab aakhri column neeche se upar padho: `D`, keep, keep, swap. Kul ek badlaav, to jawab `L` hai. Upar level 3 ki picture dekho: row 6, column 7 `L` hai. Aisi table likhne me ek minute lagta hai, aur apne code me galat ghataav dhoondhne ka ye sabse tez tareeka hai.

Us sample ka aakhri sawaal, `(10, 1000, 999)`, 11 calls karta hai aur 7 baar badalta hai, to `L` hai. Hamare hidden tests levels 31, 32 aur 33 ke baare me bhi poochhte hain, jinki beech wali lines `2^32` ke aas-paas hain, theek us seema ke paar jo 32 bits rakh sakte hain. `int` shift wala code wahan pehli hi call me galat quarter chunta hai.

Ab galat mod. Chaar hain, aur har ek aisi galti hai jo learners sach me karte hain.

**Galat mod 1: badlaav bhool jaana.** Koi "chaar copies" dekhta hai aur `(r, c)` ko quarter me le jaata hai par kabhi colour nahi badalta. Tab har call jawab bina badle upar bhejti hai, aur base case `D` kehta hai. To har jawab `D` hai. Pehla sample hi ise pakad leta hai: `(2, 4, 3)` `L` hona chahiye. **Seekh: self-similar niyam "copies plus ek badlaav" hota hai. Badlaav ko apni alag line me likho.**

**Galat mod 2: galat quarters me badlaav.** Koi `r > half || c > half` likhta hai. Tab top-right aur bottom-left quarters bhi badal jaate hain. `(1, 1, 2)` aazmao: tile top-right quarter me hai, aur ye code `L` kehta hai, par row 1 poori `D` hai. **Seekh: condition code karne se pehle picture ke chaaron quarters par ungli rakho aur zor se bolo "badlo" ya "mat badlo".**

**Galat mod 3: beech ki line galat taraf.** Koi "neeche wale aadhe me" ke liye `r >= half` likhta hai. Row `half` **upar wale aadhe ki aakhri row** hai, neeche wale ki pehli nahi. Wo row `half − half = 0` par chali jaati hai, jo hoti hi nahi. Level-1 pattern me ye code `(1, 1)` ko `L` bana deta hai. **Seekh: mapping ko neeche wale aadhe ki pehli row, `r = half + 1`, par jaancho. Use row 1 banna chahiye.**

**Galat mod 4: 32 bits me shift.** `1 << (k - 1)` sahi dikhta hai, aur chhote `k` ke liye sahi hai bhi. Par C++ aur Java me literal `1` ek `int` hai, to shift 32 bits me hota hai, value tumhare 64-bit variable me jaane se **pehle**. Java me `1 << 31` `-2147483648` hai, aur `1 << 32` phir se `1` hai, kyunki Java shift count ke sirf aakhri 5 bits use karta hai. C++ me 32 ya zyada ka shift undefined behaviour hai. `long half = 1 << (k - 1);` likhne se madad nahi milti, kyunki nuksaan right side par ho chuka hota hai. **Seekh: 1 ko hi 64-bit banao: C++ aur C me `1LL << (k - 1)`, Java me `1L << (k - 1)`.** Python integers ki koi seema nahi, aur JavaScript me hum `BigInt` lete hain, kyunki normal `Number` sirf `2^53` tak exact hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `half` **64 bits** me nikla? Haan, `1LL << (k - 1)` / `1L << (k - 1)`.
- Kya `r` aur `c` **64-bit** numbers me padhe? Haan, `long long` / `long`, aur JavaScript me `BigInt`.
- Kya badlaav sirf **bottom-right** quarter ke liye hai? Haan, `r > half && c > half`.
- Kya row `half + 1` **row 1** par jaati hai? Haan, `r − half`.
- Kya `k = 0` `half` nikaalne se pehle `D` lautata hai? Haan. `1 << -1` ek bug hota.
- Kya depth surakshit hai? Zyada se zyada 61 frames.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain. Dekho neeche jaate waqt `k`, `r` aur `c` kaise chhote hote hain, aur colour upar kaise aata hai, badla hua ya nahi.

[[visual:rangoli-tile-dry-run]]

### Time complexity kya hai?

Har sawaal `O(1)` kaam ki `k + 1` calls karta hai, to `O(k)`. Saare sawaalon ki Time complexity `O(t · k)` hai: zyada se zyada `10^4 · 61`, lagbhag `6 · 10^5` calls. Brute force har sawaal ke liye `O(4^k)` hai.

### Space complexity kya hai?

Stack me zyada se zyada `k + 1` frames hote hain, to `O(k)`, zyada se zyada 61. Koi grid kabhi nahi banta.

### Dilchasp observations

- Level-`k` pattern **har bade pattern ka top-left kona** hai, kyunki top-left quarter seedhi copy hai. To `(r, c)` ka colour `k` par bilkul nirbhar nahi, jab tak tile maujood hai. Hamara brute force iska faayda uthata hai: wo sirf sabse bada level banata hai jo chahiye.
- Jawab `L` theek tab hai jab raaste me badlaav odd baar hue. Ek level par badlaav tab hota hai jab `r` aur `c` dono wahan doosre aadhe me hon. Binary me iska matlab hai `r − 1` aur `c − 1` dono me us jagah 1 bit hai. To jawab **`L` hai jab `(r − 1) & (c − 1)` me 1 bits ki ginti odd ho**. `(6, 7)` ke liye: `5 & 6 = 101 & 110 = 100`, ek bit, to `L`. Ye tumhari recursion ki achhi jaanch hai, par is chapter ko recursion wala idea chahiye.
- Har call zyada se zyada ek call karti hai, to recursion aasaani se loop ban jaati hai: `k`, `r`, `c` aur ek badlaav counter rakho, aur level by level neeche jao.
- Bottom-right kona `(2^k, 2^k)` even `k` ke liye `D` aur odd `k` ke liye `L` hai: wo har level par badalta hai.

### Khud kaise test karein

Brute force se level-10 pattern banao. Usme lagbhag das lakh tiles hain aur ek second lagta hai. 10 tak har `k` aur bahut si random tiles ke liye `tileColour(k, r, c)` ko grid se milao. Ye galat mod 1, 2 aur 3 pakad leta hai. Ye 32-bit shift **nahi** pakadta, kyunki wo sirf `k > 31` par tootta hai, jahan brute force nahi ja sakta. Uske liye observations wala bit niyam doosre judge ki tarah use karo: levels 30 se 60 ki random tiles par usse milao.

### Aam galtiyan

- Badlaav bilkul nahi, ya galat quarters me badlaav.
- `r > half` ki jagah `r >= half`.
- `int` 1 ke saath `1 << (k - 1)`: `k > 31` ke liye galat.
- `k == 0` jaanchne se pehle `half` nikaalna.
- `r` aur `c` ko `int` me padhna, ya JavaScript ke `Number` me.
- Bade `k` ke liye pattern banane ki koshish.

### Hamare tests kaun se edge cases jaanchte hain

`k = 0`; levels 1, 2 aur 3 ki har tile; level 10 ki beech wali line ke aas-paas ki rows aur columns; pehli row aur pehla column, jo poore `D` hain; bottom-right kone, jo har level par badalte hain; levels 31, 32 aur 33, jahan 32-bit shift pehli baar tootta hai; level 60 ki tiles kono par aur beech me; aur ek test me `10^4` sawaal.

### Interview follow-ups

- "Level-`k` pattern me kitni `L` tiles hain?" Teen copies plus ek badli hui copy: `L(k) = 3 · L(k − 1) + (4^(k − 1) − L(k − 1))`. Ise usi leap of faith se hal karo.
- "Agar koi doosra quarter badla ho, ya do quarters?" Sirf badlaav ki condition badalti hai; `(r, c)` ko khisakana waisa hi rehta hai.
- "Ise recursion ke bina likho." Observations wala loop use karo.
- "Level `k` ki row `r` me `D` tiles gino." Upar wale aadhe ki row ek chhoti row ki do seedhi copies hai, to ginti double hoti hai. Neeche wale aadhe ki row ek seedhi copy aur ek badli copy hai, to usme theek `2^(k − 1)` dark tiles hain. Is doosre daave ko khud leap of faith se saabit karke dekho.

**Seekh: jab koi picture khud ki chhoti copies se bani ho, to wo ek copy dhoondho jisme tumhari tile hai, us copy ka badlaav saath le chalo, aur chhoti call par bharosa karo. Tumhe poori picture nahi chahiye, sirf usme se ek raasta.**
