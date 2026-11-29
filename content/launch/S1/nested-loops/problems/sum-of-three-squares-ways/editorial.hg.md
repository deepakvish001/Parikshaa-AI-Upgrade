## Samasya

**Devika ke paas `n` tiles hain (0 ≤ n ≤ 10^4). `0 ≤ a ≤ b ≤ c` wale poore numbers ke saath `n = a² + b² + c²` likhne ke tareeke gino. 2 nested loops se `a` aur `b` tay karo, aur jo bacha hai usse `c` nikalo.**

```text
Input:  27
Output: 2
```

Seedhe idea me 3 loops chahiye, har side ke liye ek. Behtar idea ek trick hai jo baar baar aati hai: jab aakhri number baaki numbers se tay ho jaata hai, to us par loop mat chalao. Use nikaal lo. Yahan, jab `a` aur `b` tay ho jaayein, to `c × c` ko bilkul utna hona hai jitna bacha hai.

## Samasya samjho

**Input.** Ek poora number `n`, aapke liye pehle se padha hua.

Ek tareeka 3 sides ka ek set hai. Hum use order me likhte hain, `a ≤ b ≤ c`, taaki har set sirf ek baar aaye.

- 27 ke liye: `1² + 1² + 5² = 1 + 1 + 25` aur `3² + 3² + 3² = 9 + 9 + 9`. Ye 2 tareeke hain.
- Sides 0 ho sakti hain. 25 ke liye `0, 0, 5` aur `0, 3, 4` dono chalte hain, kyunki `9 + 16 = 25`.
- 0 ke liye akela tareeka `0, 0, 0` hai, to jawab 1 hai.
- Kuch numbers ka koi tareeka hi nahi. 7 sabse chhota hai: usse neeche ke squares 0, 1 aur 4 hain, aur inme se koi 3 milkar 7 nahi banate.

**Output.** Ek number: tareekon ki ginti.

> **Note:** "Order me" hi ginti ko imaandaar banata hai. `1, 1, 5`, `1, 5, 1` aur `5, 1, 1` wahi 3 mats hain. Agar loops har order allow karein, to 27 ka jawab 2 ki jagah 4 aayega.

## Hal tak pahuncho

Har side zyada se zyada √n hai, kyunki akele uska square bhi fit hona chahiye. `n = 10^4` ke liye ye 100 hai. To loops chhote hain.

Pehle `a` tay karo, phir `b`. Bacha hua hai `rest = n − a² − b²`. Ab `c` azaad nahi hai: `c × c` ko `rest` ke barabar hona hai. To `rest` perfect square hona chahiye, aur order banaye rakhne ke liye uska root `c` kam se kam `b` hona chahiye.

Poora square root nikalne ke liye `c = (int) sqrt(rest)` se shuru karo. Decimal square root thoda sa chhota ya bada aa sakta hai, to use 2 chhote loops se theek karo: jab tak `c × c > rest`, `c` ko neeche le jao, aur jab tak `(c + 1) × (c + 1) ≤ rest`, upar. Tab `c` bilkul wo sabse bada poora number hai jiska `c × c ≤ rest`.

**Udaharan 1:** `27` → `2`

Kyun ye example? Ye pehla sample hai. Isme ek tareeka 2 barabar sides wala hai (`1, 1, 5`) aur ek 3 barabar sides wala (`3, 3, 3`). Dono test karte hain ki `b`, `a` se shuru ho aur `c ≥ b` barabari allow kare.

**Udaharan 2:** `7` → `0`

Kyun ye example? Ye doosra sample hai. Koi bhi `rest` kabhi fit hone wala perfect square nahi banta. Jawab 0 phir bhi chhapna hai.

**Udaharan 3:** `1` → `1`

Kyun ye example? Akela tareeka `0, 0, 1` hai. Jo program orders ginta hai, wo `0, 1, 0` aur `1, 0, 0` bhi dhoondhta hai, aur 3 chhapta hai.

**Udaharan 4:** `50` → `3`

Kyun ye example? Isme 3 alag tareeke hain: `0, 1, 7`, `0, 5, 5` aur `3, 4, 5`. Ek me 0 side hai, ek me 2 barabar sides, aur ek me saari sides alag.

| n | Tareeke (a, b, c) | Ginti |
|---|---|---|
| 27 | (1, 1, 5), (3, 3, 3) | 2 |
| 7 | koi nahi | 0 |
| 25 | (0, 0, 5), (0, 3, 4) | 2 |
| 50 | (0, 1, 7), (0, 5, 5), (3, 4, 5) | 3 |

**Observations.**

- Har pair `(a, b)` ke liye zyada se zyada 1 `c` hai. Isiliye teesra loop hat sakta hai.
- `b` loop `a² + b² > n` hone par rukta hai, to `rest` kabhi negative nahi hota.
- 7, 15, 23 aur 28 jaise numbers ka koi tareeka nahi. Ye 3 squares ke sums ke baare me ek mashhoor tathya hai, aur program ise khud dhoondh leta hai.

### Brute force

3 sides par `a ≤ b ≤ c` ke saath loop chalao, har ek sabse badi side `top` tak jisme `top × top ≤ n`, aur un triples ko gino jinke squares ka sum `n` hai.

```text
READ n
top ← biggest whole number with top × top ≤ n
ways ← 0
FOR a FROM 0 TO top:
    FOR b FROM a TO top:
        FOR c FROM b TO top:
            IF a × a + b × b + c × c = n THEN ways ← ways + 1
PRINT ways
```

Ye achha check hai, kyunki isme na `rest` ka square root hai na perfect-square test. `top ≤ 100` ke saath ye zyada se zyada lagbhag 1.7 × 10^5 checks karta hai, jo theek hai. Par isme zaroorat se ek loop zyada hai.

### Optimal

```text
READ n
ways ← 0
FOR a FROM 0 WHILE a × a ≤ n:
    FOR b FROM a WHILE a × a + b × b ≤ n:
        rest ← n − a × a − b × b
        c ← whole part of sqrt(rest)
        WHILE c × c > rest: c ← c − 1
        WHILE (c + 1) × (c + 1) ≤ rest: c ← c + 1
        IF c × c = rest AND c ≥ b THEN ways ← ways + 1
PRINT ways
```

2 chhote `while` loops sirf rounding ki chook theek karte hain. Lagbhag hamesha wo 0 baar chalte hain.

**Ek galat mod: `b` 0 se.** Har `b` try karna safe lagta hai. Par tab `a = 1, b = 5, c = 1` aur `a = 5, b = 1, c = 1` bhi `1, 1, 5` ke saath gin jaate hain. 27 ke liye jawab 4 ho jaata hai.

**Ek aur galat mod: `c ≥ b` bhool jaana.** `b` ko `a` se chalane par bhi nikla hua `c`, `b` se chhota ho sakta hai. 27 ke liye `a = 1, b = 5` se `rest = 1` aur `c = 1` milta hai. Check ke bina `1, 5, 1` gin jaata hai aur jawab 3 aata hai.

> **Note:** Aap `b` loop ko `a² + 2b² ≤ n` par bhi rok sakte ho. Tab `rest ≥ b²` pakka hai, to `c ≥ b` apne aap sach hai. Seedha check padhne me aasaan hai, isliye reference use rakhta hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `a` 0 se shuru hota hai aur `a * a > n` hone par rukta hai?
- Kya `b`, `a` se shuru hota hai aur `a * a + b * b > n` hone par rukta hai?
- Kya `rest` andar wale loop me, har `b` ke liye, nikalta hai?
- Kya `sqrt` ke baad `c` ko 2 chhote `while` loops se theek kiya gaya hai?
- Kya aap sirf `c * c == rest` aur `c >= b` hone par ginte ho?
- Kya `27`, `7` aur `0` par `2`, `0` aur `1` chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `27` par code ka dry run karte hain.

[[visual:three-squares-dry-run]]

| a | b | rest | c | Gina? |
|---|---|---|---|---|
| 0 | 0 to 5 | 27, 26, 23, 18, 11, 2 | 5, 5, 4, 4, 3, 1 | nahi, koi square nahi |
| 1 | 1 | 25 | 5 | haan |
| 1 | 5 | 1 | 1 | nahi, c < b |
| 3 | 3 | 9 | 3 | haan |
| 3 | 4 | 2 | 1 | nahi |

Baaki pairs aisa `rest` chhodte hain jo perfect square nahi. Program `2` chhapta hai.

**Time complexity (samay) kya hai?** `a ≤ b` aur `a² + b² ≤ n` wale pairs `(a, b)`, `n / 2` se kam hain, aur har ek kuch steps leta hai. To ye O(n) hai. `n = 10^4` ke liye ye kuch hazaar steps hain.

**Space complexity kya hai?** O(1): bas `n`, `a`, `b`, `rest`, `c` aur `ways`.

**Dilchasp observations.**

- 10^4 tak sabse zyada tareekon wala number 9434 hai, 43 tareekon ke saath.
- `n` ko 4 se guna karne par koi naya tareeka nahi judta. Agar 3 squares ka sum 4 ka multiple ho, to har side even honi chahiye, to 3 sides aadhi karne se `n / 4` ka ek tareeka milta hai.

**Aam galtiyan.**

- `b` 0 se shuru, to orders gin jaate hain.
- `c >= b` check nahi, to `b` se chhota `c` ghus jaata hai.
- `c * c == rest` test kiye bina `(int) sqrt(rest)` par bharosa, to har `rest` gin jaata hai.
- `a * a <= n` ki jagah `a < n` jaise bounds, jo chalte hain par time barbaad karte hain.
- `a` ko 1 se shuru karke bhool jaana ki sides 0 ho sakti hain. Tab 25 ke 2 ki jagah 1 tareeka aata hai.

> **Note:** Jab search ki aakhri value baaki values se tay ho, to use nikaalo aur check karo. Isse poora ek loop hat jaata hai. Ye aap kai pair aur triple problems me use karoge.

**Related problems.** `perfect-square-side` `sqrt` se check karta hai ki ek number perfect square hai ya nahi. `coprime-pairs-count` bhi har pair try karta hai, `j` ko `i` se shuru karke, taaki har pair ek baar dikhe.

**Interview follow-up.** Agar ordered triples ginne hon, jahan `(1, 5, 1)` aur `(1, 1, 5)` alag hain, to kaise karoge? `a` aur `b` dono ko 0 se chalao, aur har perfect square `rest` gino. 27 ke liye isse 4 aata hai.

**2 loops se `a ≤ b` tay karo, `c` par loop chalane ki jagah use `rest = n − a² − b²` se nikalo, aur sirf `c * c == rest` aur `c >= b` hone par gino.**
