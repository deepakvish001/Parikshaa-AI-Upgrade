## Samasya

**Lhamo Bomdila me apni class ke liye slate par letters ki seedhi likhti hai. `n` diya hai (1 ≤ n ≤ 26), `n` rows chhaapo. Row `i` me pehle `i` capital letters hain, `A` se, bina spaces ke. To row 3 hai `ABC`.**

```text
Input:
6

Output:
A
AB
ABC
ABCD
ABCDE
ABCDEF
```

Shape seedhi-saadi staircase hai: row `i` me `i` cheezein. Nayi baat khud cheez hai. Har jagah ek letter chhapta hai, aur letter column se column badalta hai. Isliye inner loop ko ab ek chhota formula chahiye ki **kya** chhaapna hai, sirf kitna nahi.

## Samasya samjho

**Input.** Ek line me ek poora number `n`. Starter ise pehle hi padh chuka hai.

- Kitni rows hain? Bilkul `n`.
- Row `i` me kitne letters hain? Bilkul `i`.
- Har row kahan se shuru hoti hai? Hamesha `A` se. Row 4 hai `ABCD`, `DEFG` nahi.
- Kya letters capital hain? **Haan.** `abc` ek alag text hai.
- Kya letters ke beech spaces hain? **Nahi.**
- `n` zyada se zyada 26 kyun hai? Alphabet me 26 letters hain, isliye row 26, `A` se `Z` tak hai, aur koi row `Z` se aage nahi jaati.

**Output.** `n` lines. Aakhri line me `n` letters hain.

> **Note:** Character ek number ki tarah store hota hai. `'A'` 65 hai, `'B'` 66 hai, aur aise hi, ek ke baad ek. Isiliye `'A' + 1`, `B` ka code hai. Alphabet ke letters isi kram me paas paas baithe hain.

## Hal tak pahuncho

Chhote `n` ke liye table bharo, par is baar har row ke 2 sawaal ke saath: kitne letters, aur kaunse.

| row i | ginti | letters | aakhri letter ki jagah j |
|---|---|---|---|
| 1 | 1 | `A` | 1 |
| 2 | 2 | `AB` | 2 |
| 3 | 3 | `ABC` | 3 |
| 4 | 4 | `ABCD` | 4 |
| 5 | 5 | `ABCDE` | 5 |

Ginti `i` hai, jaise har staircase me. Row ke andar, jagah `j` wala letter alphabet ka `j`-th letter hai. Jagah 1 par `A`, jagah 2 par `B`. To letter `'A' + j - 1` hai. Jaancho: `j = 1` se `'A' + 0` milta hai, jo `A` hai. `j = 5` se `'A' + 4` milta hai, jo `E` hai. Dono milte hain.

Letter sirf `j` par nirbhar hai, `i` par kabhi nahi. Isiliye har row phir se `A` se shuru hoti hai.

**Udaharan 1:** `n = 6` → `A`, `AB`, ..., `ABCDEF`

Kyun ye example? Ye pehla sample hai. Har row upar wali row hai, ant me ek aur letter ke saath.

**Udaharan 2:** `n = 1` → `A`

Kyun ye example? Ye sabse chhota input hai. Inner loop `j = 1` ke saath ek baar chalta hai, isliye formula ko `j = 1` par `A` dena chahiye. `'A' + j` jaisa formula yahan `B` deta hai, isliye turant fail hota hai.

**Udaharan 3:** `n = 2` → `A`, `AB`

Kyun ye example? Ye doosra sample hai. Ye dikhata hai ki row 2, row 1 se aage nahi chalti. Jo program alphabet aage badhata rehta hai, wo iski jagah `A`, `BC` chhaapta hai.

**Udaharan 4:** `n = 26` → aakhri row poora alphabet hai

Kyun ye example? Ye sabse bada input hai. Aakhri letter `'A' + 25` hai, jo `Z` hai. Jo formula `i` ko milata hai, wo baad ki rows me `Z` se bahut aage chala jaata hai.

**Observations.**

- Row `i`, row 26 ke pehle `i` letters hai. Har row poore alphabet ki shuruaat hai.
- Output me zyada se zyada 1 + 2 + ... + 26 = 351 letters hain. Ye bahut chhota hai.
- Yahi dhaancha, inner loop me `'A' + i - 1` ke saath, nayi shape deta hai: `A`, `BB`, `CCC`.

### Brute force

Poora alphabet ek text ki tarah likh kar rakho: `ABCDEFGHIJKLMNOPQRSTUVWXYZ`. Har row ke liye ek counter ke saath saare 26 letters par jao, aur letter tabhi chhaapo jab counter `i` se zyada na ho.

```text
ALPHABET <- "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
READ n
FOR i FROM 1 TO n:
    place <- 0
    FOR each letter in ALPHABET:
        place <- place + 1
        IF place <= i THEN PRINT letter with no line break
    PRINT a line break
```

Ye sahi hai, aur isme letter codes ka koi idea nahi chahiye. Par ye har row me 26 letters par chalta hai, tab bhi jab row ko sirf 1 chahiye. Ye saare 26 letters haath se sahi type karne par bhi tika hai.

### Optimal

Har letter ko uski jagah se formula ke zariye banao.

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM 1 TO i:
        PRINT the character 'A' + j - 1 with no line break
    PRINT a line break
```

C++ aur Java me `(char)('A' + j - 1)` likho. Python me `chr(ord("A") + j - 1)` likho. C me `putchar('A' + j - 1)` pehle se hi character chhaapta hai.

**Ek galat mod: cast bhool jaana.** Java me `System.out.print('A' + j - 1)`, `65`, `66` aur aage chhaapta hai. `char` aur `int` ka jod `int` hota hai, isliye wo number ki tarah chhapta hai. `(char)` cast use wapas letter bana deta hai.

**Ek aur galat mod: letter me `i` daalna.** `'A' + i + j - 2` likhna natural lagta hai, kyunki dono loop values haath me hain. Par tab row `i`, `i`-th letter se shuru hoti hai: row 2 hai `BC`, row 3 hai `CDE`. Sirf row 1 sahi hai.

> **Note:** Formula ki har value se poochho: kya ye row se row badalti hai, ya column se column? Letters ki ginti row ke saath badalti hai, isliye wo `i` use karti hai. Letter khud column ke saath badalta hai, isliye wo `j` use karta hai.

## Code likho

Submit karne se pehle ye jaancho:

- Kya outer loop `i` ko 1 se `n` tak chalata hai?
- Kya inner loop `j` ko 1 se `i` tak chalata hai?
- Kya letter `'A' + j - 1` hai, bina kisi `i` ke?
- Kya tumne C++ aur Java me `(char)` cast lagaya?
- Kya ye capital `'A'` hai, chhota `'a'` nahi?
- `n = 6` ke liye kya aakhri row `ABCDEF` hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 6`, par code ka dry run karte hain.

[[visual:alphabet-staircase-dry-run]]

| i | j kahan tak | bane letters | chhapi line |
|---|---|---|---|
| 1 | 1 | A | `A` |
| 2 | 1, 2 | A, B | `AB` |
| 3 | 1, 2, 3 | A, B, C | `ABC` |
| 6 | 1 se 6 | A se F | `ABCDEF` |

Har row pehle `A` banati hai, kyunki har row me `j` phir se 1 se shuru hota hai.

**Time complexity (samay) kya hai?** Inner loop 1 + 2 + ... + n baar chalta hai, isliye kaam O(n^2) hai. `n` zyada se zyada 26 hai, to ye zyada se zyada 351 letters hain. Brute force har row me 26 steps karta hai, isliye wo O(26 × n) hai.

**Space complexity kya hai?** O(1). Har letter banate hi chhap jaata hai. Brute force 26 letter wala text rakhta hai, jo bhi tay size ka hai.

**Dilchasp observations.**

- Letter ka hisaab isliye chalta hai kyunki `A` se `Z` ke codes bina gap ke ek ke baad ek aate hain.
- Chhote letters `'a'` se isi tarah chalte hain, aur digits `'0'` se.
- `#` wali staircase se sirf inner print badla. Loops wahi hain.

**Aam galtiyan.**

- C++ ya Java me `(char)` cast nahi, isliye 65 jaise numbers aate hain.
- Capital `'A'` ki jagah chhota `'a'`.
- `'A' + j - 1` ki jagah `'A' + j`, isliye har row `B` se shuru hoti hai.
- Formula me `i` milana, isliye rows aage ke letters se shuru hoti hain.
- Letters ke beech spaces.

> **Note:** C++ me `cout << 'A' + j - 1;` bhi letter nahi, number chhaapta hai, Java wali wajah se hi. Value ko pehle `char` me rakho, ya cast karo.

**Related problems.** `hash-staircase` yahi shape hai ek tay sign ke saath. `countdown-number-rows` letters ki jagah numbers chhaapta hai, aur neeche ginta hai.

**Interview follow-up.** Har row ko ulta kaise chhaapoge, taaki row 3 `CBA` ho? `j` ko `i` se neeche 1 tak chalao. Letter ka formula `'A' + j - 1` waisa hi rehta hai; sirf `j` ka kram badalta hai.

**Number `j` wala letter `'A' + j - 1` se banao, use `char` me cast karo, aur `i` ko letter se bahar rakho taaki har row `A` se shuru ho.**
