## Samasya

**Sharmistha Pascal's triangle, jise Meru Prastara bhi kehte hain, ki pehli `n` rows chhaapti hai (1 ≤ n ≤ 40). Row `r` 1 se shuru hoti hai, aur har agla number `previous × (r − k) / (k + 1)` hai. Numbers ke beech ek space hai, aur har row baayein kinare se shuru hoti hai.**

```text
Input:  5
Output: 1
        1 1
        1 2 1
        1 3 3 1
        1 4 6 4 1
```

Ab tak ke har pattern ne kuch aisa chhaapa jo turant dikh jaata tha: star, digit, space. Yahan har number **nikalna** padta hai, aur wo apne theek pehle wale number se nikalta hai. Isliye andar wala loop ek value ko kadam se kadam aage le jaata hai. Do jaal intezaar me hain: `×` aur `/` ka kram, aur numbers ka size.

## Samasya samjho

**Input.** Ek line me `n`. Starter use pehle hi padh chuka hai.

- Kaunsi rows chhapti hain? Rows 0 se `n - 1` tak, yaani `n` lines.
- Row `r` me kitne numbers hain? `r + 1`. Row 0 me bas `1` hai.
- Jagah `k + 1` wala number kaise milta hai? Jagah `k` wale number se: `r - k` se guna karo, phir `k + 1` se bhaag do.
- Kya bhaag poora jaata hai? **Haan**, agar pehle guna karo. Guna hamesha `k + 1` ka multiple hota hai.
- Numbers kitne bade hote hain? Row 39 ka beech 68923264410 hai. 32-bit `int` sirf 2147483647 tak rakhta hai.
- Kya row ki shuruaat me spaces hain? **Nahi.** Har row left aligned hai. 2 numbers ke beech bilkul ek space hai.

**Output.** `n` lines, line `r + 1` me row `r`.

> **Note:** "Left aligned" ise beech me rakhe triangle se aasan banata hai: koi space loop hai hi nahi. Spaces sirf numbers ke beech wale hain.

## Hal tak pahuncho

Bahar wala loop rows par chalta hai: `r` 0 se `n - 1` tak. Har row me ek value `v = 1` shuru karo aur use chhaapo. Phir andar wala loop `k` ko 0 se `r - 1` tak chalata hai. Har kadam `v` ko row ka agla number banata hai, aur ek space aur phir `v` chhaapta hai. Andar wale loop ke baad line break chhaapo.

Rule kaam kyun karta hai? Row `r` ki jagah `k` wala number ginta hai ki `r` cheezon me se `k` cheezein kitne tareekon se chuni ja sakti hain. `k` se `k + 1` par jaate hue ek aur chunaav hota hai: chunne ke liye `r - k` cheezein bachi hain, aur chuni hui `k + 1` cheezein kisi bhi kram me aa sakti hain, isliye hum `k + 1` se bhaag dete hain. Code likhne ke liye ye kaaran zaroori nahi, par ye batata hai ki bhaag hamesha poora kyun jaata hai.

**Udaharan 1:** `n = 5` → aakhri row `1 4 6 4 1` hai

Kyun ye example? Ye pehla sample hai. Row 4 rule ko kadam dar kadam dikhati hai: 1 × 4 / 1 = 4, 4 × 3 / 2 = 6, 6 × 2 / 3 = 4, 4 × 1 / 4 = 1.

**Udaharan 2:** `n = 7` → rows 5 aur 6 hain `1 5 10 10 5 1` aur `1 6 15 20 15 6 1`

Kyun ye example? Ye doosra sample hai. Row 5 me kadam 5 × 4 / 2 ko pehle guna chahiye: poore numbers me 5 / 2 hota 2, aur 2 × 4 = 8 galat hai.

**Udaharan 3:** `n = 1` → `1`

Kyun ye example? Row 0 me koi andar ka kadam hai hi nahi. 0 se `r - 1 = -1` tak wala loop 0 baar chalta hai, aur sirf shuru wala 1 chhapta hai.

**Udaharan 4:** `n = 40` → aakhri row ka beech 68923264410 hai

Kyun ye example? Ye sabse bada input hai. Numbers 2^31 − 1 se aage jaate hain, aur raaste me guna `v × (r − k)` lagbhag 1.4 × 10^12 tak pahunchta hai. Sirf 64-bit type hi ise sahi karta hai.

| Kadam k | Pehle v | × (r − k) | / (k + 1) | Baad me v |
|---|---|---|---|---|
| 0 | 1 | × 4 = 4 | / 1 = 4 | 4 |
| 1 | 4 | × 3 = 12 | / 2 = 6 | 6 |
| 2 | 6 | × 2 = 12 | / 3 = 4 | 4 |
| 3 | 4 | × 1 = 4 | / 4 = 1 | 1 |

Table row `r = 4` hai. Guna 4, 12, 12, 4 dekho: har ek `k + 1` se poora bhaag hota hai.

**Observations.**

- Har row dono siron se ek jaisi padhti hai, isliye doosra aadha pehle aadhe ko dohraata hai.
- Har row 1 se shuru aur khatam hoti hai: aakhri kadam hamesha `v × 1 / r` hai, jo `r` ko waapas 1 bana deta hai.
- Row `r` ke numbers ka jod 2^r hai. Row 4: 1 + 4 + 6 + 4 + 1 = 16.

### Brute force

Upar wali poori row ek list me rakho. Agli row 1 se shuru hoti hai, phir har number theek upar ke 2 numbers ka jod hai, aur ye 1 par khatam hoti hai. Ye wo rule hai jo zyada tar log pehle seekhte hain, aur isme sirf jod hain.

```text
READ n
row ← [1]
REPEAT n TIMES:
    PRINT row with spaces between
    next ← [1]
    FOR k FROM 0 TO length(row) - 2:
        add row[k] + row[k + 1] to next
    add 1 to next
    row ← next
```

Ye sahi hai aur is par bharosa karna bahut aasan hai. Par ise upar wali row rakhne ke liye list chahiye, aur lists course me baad me aati hain. Ek value wala rule bina list ke wahi kaam karta hai.

### Optimal

```text
READ n
FOR r FROM 0 TO n - 1:
    v ← 1          (64-bit)
    PRINT v
    FOR k FROM 0 TO r - 1:
        v ← v × (r - k) / (k + 1)
        PRINT " " then v
    PRINT a line break
```

**Ek galat mod: pehle bhaag.** Kaagaz par `v / (k + 1) * (r - k)` wahi dikhta hai. Par poore number wale bhaag me 5 / 2, 2 hai, aur khoya hua aadha kabhi waapas nahi aata. Row 5 `1 5 8 6 2 0` ban jaati hai. Rule sirf isliye chalta hai kyunki **guna** `k + 1` ka multiple hai; akela `v` aksar nahi hota.

**Ek aur galat mod: `int`.** `int v` ke saath 29 tak ki har row sahi hai, isliye chhote tests pass ho jaate hain. Row 30 me `k = 14` wala kadam 145422675 × 16 nikalta hai, jo 2147483647 se zyada hai. Value ghoom jaati hai, aur wahan se row bekaar ho jaati hai, kabhi kabhi negative bhi.

> **Note:** C++ aur Java me `v * (r - k)` `v` ke type me nikalta hai. Agar `v` `long long` ya `long` hai, to guna bhi 64-bit hai. Agar `v` `int` hai, to baad me result wala variable bada karne se kuch nahi hota: overflow pehle hi ho chuka.

## Code likho

Submit karne se pehle ye jaancho:

- Kya `r` 0 se `n - 1` tak chalta hai, taaki `n` lines hon?
- Kya har row andar wale loop se pehle chhape `v = 1` se shuru hoti hai?
- Kya update `v * (r - k) / (k + 1)` hai, pehle guna?
- Kya `v` `long long` (C, C++) ya `long` (Java) hai? C me kya wo `%lld` se chhapta hai?
- Kya pehle ke baad har number se pehle ek space hai, aur shuruaat me koi nahi?
- `n = 7` ke liye kya row 6 `1 6 15 20 15 6 1` hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `n = 5` par code ka dry run karte hain.

[[visual:meru-triangle-dry-run]]

| r | Kadam k | v ki values | Line |
|---|---|---|---|
| 0 | koi nahi | 1 | `1` |
| 1 | 0 | 1, 1 | `1 1` |
| 2 | 0, 1 | 1, 2, 1 | `1 2 1` |
| 3 | 0, 1, 2 | 1, 3, 3, 1 | `1 3 3 1` |
| 4 | 0, 1, 2, 3 | 1, 4, 6, 4, 1 | `1 4 6 4 1` |

Row `r` bilkul `r` kadam leti hai, pehle ke baad har number ke liye ek.

**Time complexity (samay) kya hai?** Row `r` `r` kadam karti hai, isliye saari rows milakar 0 + 1 + ... + (n − 1) kadam, jo O(n^2) hai. `n = 40` ke liye ye 780 kadam hain. Space O(1) hai: sirf `v` aur loop counters.

**Dilchasp observations.**

- JavaScript me saadha `Number` lagbhag 9 × 10^15 tak exact hai. Hamara sabse bada guna lagbhag 1.4 × 10^12 hai, isliye yahan `BigInt` ke bina `Number` surakshit hai.
- Row 40 ke beech 137846528820 hota. Bade `n` ke saath 64 bits bhi khatam ho jaate hain: guna `v * (r - k)` row 62 me overflow hota hai, aur numbers khud row 67 me.

**Aam galtiyan.**

- Guna se pehle bhaag.
- `v` ko `int` me rakhna.
- C me `long long` ke liye `%d` chhaapna.
- Andar wala loop 0 ki jagah 1 se shuru karna, jisse formula galat `k` use karta hai.
- Row ke pehle number se pehle space.

> **Note:** Jab chhote tests pass hon aur sirf bade fail, to pehle overflow par shak karo. Submit se pehle sabse bada allowed input haath se ya ek chhote check se test karo.

**Related problems.** `palindrome-number-pyramid` bhi har row me badhte aur ghatte numbers chhaapta hai, par wo saade counters hain. `checkerboard-grid` har cell `i` aur `j` se nikalta hai, jabki yahan har value apne pehle wali value se aati hai.

**Interview follow-up.** Sirf row `n - 1` kaise chhapoge, uske upar ki rows ke bina? Wahi andar wala loop ek baar chalao, `r = n - 1` ke saath. Ye O(n) time hai, aur bahut se programs ek akela "n choose k" value isi tarah surakshit nikalte hain.

**Har row 1 se shuru karo, `k + 1` se bhaag se pehle `r - k` se guna karo, aur value 64 bits me rakho.**
