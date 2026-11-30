## Samasya

**Hiralal har room `i` by `j` metre ki list banata hai jisme `1 ≤ i < j ≤ n` (1 ≤ n ≤ 1000). Har room ke liye, bilkul fit hone wali sabse badi square tile ki side `gcd(i, j)` hai. Saare rooms par `gcd(i, j)` ka sum chhapo.**

```text
Input:  4
Output: 7
```

Ye problem loops module ke 2 tools milati hai. Pair loops nested-loops chapter se aate hain. Euclid ka remainder loop while-loop chapter se aata hai. Akele har tool aasaan hai. Bugs tab aate hain jab ek ko doosre ke andar rakhte ho.

## Samasya samjho

**Input.** Ek number `n`, aapke liye pehle se padha hua.

- Kaunse rooms gine jaate hain? Har pair jisme `i < j`. To `(2, 4)` ek baar ginta hai. `(4, 2)` wahi room hai aur dobara nahi ginta. `(3, 3)` room hi nahi hai, kyunki `i < j` fail hota hai.
- Kitne rooms hain? `n = 4` ke liye 6 hain. General me `n × (n − 1) / 2` hain. `n = 1000` ke liye ye 499500 rooms hain.
- Sabse chhota gcd kya hai? Ye 1 hai, kyunki 1 har number ko divide karta hai. Isliye jawab kam se kam rooms ki ginti jitna hai.
- Agar `n = 1` ho to? Koi pair nahi hai, isliye sum 0 hai, aur aapko phir bhi `0` chhapna hai.
- Jawab kitna bada ho sakta hai? `n = 1000` ke liye ye 2 × 10^6 se neeche hai. Ye `int` me aa jaata hai, par `long long` total ka koi nuksaan nahi.

**Output.** Ek number: sum.

> **Note:** Pair problem code karne se pehle chhote `n` ke pairs haath se likho. `n = 4` ke liye list hai (1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4). Agar aapke loops alag list banate hain, to wo galat hain, gcd wala hissa kuch bhi kare.

## Hal tak pahuncho

Kaam ko 2 loops me baanto jo aap pehle se jaante ho.

1. **Pair loops.** `i` 1 se `n` tak jaata hai. Andar, `j` `i + 1` se `n` tak jaata hai. `j` ko `i + 1` se shuru karne se har room ek baar aata hai aur `(i, i)` chhoot jaata hai.
2. **Euclid ka loop.** Ek pair ke liye `r = a % b; a = b; b = r;` tab tak dohraao jab tak `b` 0 na ho. Tab `a` gcd hai.

Dono ko jodne wala step hi asli step hai. Euclid ka loop `a` aur `b` ko **badal** deta hai. Agar aap use khud `i` aur `j` dete ho, to wo loop counters ko bigaad deta hai. Isliye pehle copy karo: `a = i`, `b = j`. Lesson ise "copy rakho" kehta hai (10 ki list me trap 4).

**Udaharan 1:** `n = 4` → `7`

Kyun ye example? Ye pehla sample hai, aur iske 6 rooms ek table me aa jaate hain. 5 rooms ka gcd 1 hai aur sirf (2, 4) ka gcd 2 hai. Isliye sum 5 + 2 = 7 hai.

| Room | gcd |
|---|---|
| (1, 2) (1, 3) (1, 4) | har ek 1 |
| (2, 3) | 1 |
| (2, 4) | 2 |
| (3, 4) | 1 |

**Udaharan 2:** `n = 6` → `20`

Kyun ye example? Ye doosra sample hai, 15 rooms ke saath. 4 rooms ka bada divisor common hai: (2, 4), (2, 6) aur (4, 6) ka gcd 2 hai, aur (3, 6) ka gcd 3. Isse 11 + 2 + 2 + 2 + 3 = 20 milta hai. Ye check karta hai ki gcd wala hissa asli hai, sirf rooms ki ginti nahi.

**Udaharan 3:** `n = 1` → `0`

Kyun ye example? Andar wala loop `j = 2` se shuru hota hai, jo `n` ke paar hai, isliye wo kabhi nahi chalta. Total 0 rehta hai, aur `0` chhapta hai. Zero passes ek normal case hai, error nahi.

**Udaharan 4:** `n = 7` → `26`

Kyun ye example? 7 prime hai, isliye 6 naye rooms (1, 7) se (6, 7) tak sabka gcd 1 hai. 7 se neeche ke rooms `n = 6` jaise hi hain aur 20 dete hain. Isliye jawab 20 + 6 = 26 hai. Ye dikhata hai ki jab bhi `n` 1 se badhta hai, jawab rooms ke ek naye column se badhta hai.

**Observations.**

- Euclid ke pehle pass me `a < b`, isliye `a % b` bas `a` hai. Ye pass 2 numbers ko swap kar deta hai. Bade number ko pehle rakhne ki zaroorat nahi.
- 1000 tak ke numbers ke liye Euclid ko zyada se zyada 15 passes chahiye. `n = 1000` ke liye poora program lagbhag 3.2 × 10^6 passes karta hai.
- `n − 1` se `n` par jaane se sirf rooms `(i, n)` judte hain. Isi liye har jawab pichhla jawab plus ek naya column hai.

### Brute force

Har gcd seedhe tareeke se nikalo. `d = i` try karo, phir `i − 1`, aur aise hi aage. Pehle `d` par ruko jo dono numbers ko divide kare.

```text
READ n
total ← 0
FOR i FROM 1 TO n:
    FOR j FROM i + 1 TO n:
        d ← i
        WHILE i % d ≠ 0 OR j % d ≠ 0:
            d ← d − 1
        total ← total + d
PRINT total
```

Ye sahi hai, aur is par bharosa karna aasaan hai. Par `n = 1000` ke liye ye lagbhag 1.7 × 10^8 steps leta hai, jo Python me bahut slow hai.

### Optimal

```text
READ n
total ← 0
FOR i FROM 1 TO n:
    FOR j FROM i + 1 TO n:
        a ← i
        b ← j
        WHILE b ≠ 0:
            r ← a % b
            a ← b
            b ← r
        total ← total + a
PRINT total
```

**Ek galat mod: `j` 1 se shuru.** `j` ko bhi `i` ki tarah 1 se `n` tak chalana natural lagta hai. Ab har room 2 baar aata hai, `(i, j)` aur `(j, i)` ki tarah. Saath me har `(i, i)` bhi andar hai, aur wo `i` jodta hai. `n = 4` ke liye ye 2 × 7 + 10 = `24` chhaapta hai.

**Ek aur galat mod: `i` aur `j` par Euclid.** C++ ya Java me ye hamesha ke liye loop bhi kar sakta hai, kyunki `j` baar baar 0 par set hota rehta hai. Python me `for` nahi tootta, par `i` ab ek gcd hai. Row ka agla room us badle hue `i` se nikalta hai. `n = 4` ke liye room (2, 4) `gcd(1, 4)` ban jaata hai aur program `6` chhaapta hai.

> **Note:** Loop counter apne loop ka hota hai. Agar andar ke code ko koi number badalna hai, to use copy do. Ye rule doosre galat mod ko hamesha ke liye theek karta hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `j` `i + 1` se shuru hota hai, 1 ya `i` se nahi?
- Kya aap **har** pair ke liye, andar wale loop ke andar, `i` aur `j` ko `a` aur `b` me copy karte ho?
- Kya Euclid ka loop `b` 0 hone par rukta hai, aur kya aap `a` jodte ho, `b` nahi?
- Kya `total` dono loops se pehle ek baar 0 set hota hai, aur unke baad ek baar chhapta hai?
- Kya `n = 1` `0` chhaapta hai?
- Kya samples `7` aur `20` chhaapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 4`, par code ka dry run karte hain.

[[visual:pair-gcd-dry-run]]

| i | j | Euclid ke baad a | total |
|---|---|---|---|
| 1 | 2, 3, 4 | 1, 1, 1 | 3 |
| 2 | 3 | 1 | 4 |
| 2 | 4 | 2 | 6 |
| 3 | 4 | 1 | 7 |

Dhyaan do ki table me `i` aur `j` ko Euclid kabhi nahi badalta. Sirf `a` aur `b` chalte hain.

**Time complexity (samay) kya hai?** Pair loops `n × (n − 1) / 2` rooms banate hain, aur har ek ke liye Euclid ko zyada se zyada lagbhag `log n` passes chahiye. Isliye ye O(n^2 log n) hai. `n = 1000` ke liye ye lagbhag 3.2 × 10^6 passes hain, jo Python me bhi ek second se kaafi kam me chalte hain. Brute force O(n^3) hai, lagbhag 1.7 × 10^8 steps.

**Space complexity kya hai?** O(1): kuch poore numbers.

**Interesting observations.**

- Jawab kabhi rooms ki ginti se chhota nahi hota, kyunki har gcd kam se kam 1 hai. `n = 1000` ke liye 499500 rooms hain aur jawab uska lagbhag 4 guna hai.
- gcd 1 wale rooms `coprime-pairs-count` ke "coprime" pairs hain. Ye problem 1 ginne ki jagah khud gcd jodti hai.

**Common mistakes.**

- `j` ko 1 se shuru karna, jisse har room 2 baar ginta hai aur `(i, i)` jud jaata hai.
- Euclid ko loop counters par chalana.
- `i` ko har row me ek baar, andar wale loop ke bahar, `a` me copy karna. Pehle room ke baad `a` pehle se ek gcd hai.
- Loop ke baad `b` jodna. Us waqt `b` hamesha 0 hai.

> **Note:** Pair program ko pehle `n = 1` aur `n = 2` se test karo. `n = 1` ko 0 rooms dene chahiye, aur `n = 2` ko bilkul 1 room. Zyada tar loop-limit bugs wahin dikh jaate hain.

**Related problems.** `coprime-pairs-count` wahi pair loops aur Euclid use karti hai, par gcd 1 wale pairs ginti hai. `gcd-by-remainder` akela Euclid ka loop hai, ek pair ke liye. `list-all-pairs` pairs `i < j` chhaapti hai, jo is problem ka bahar wala aadha hissa hai.

**Interview follow-up.** Agar `n` 10^6 hota to? Tab 5 × 10^11 pairs try karne ke liye bahut zyada hain. Ek tez tareeka har `g` ke liye ginta hai ki kitne pairs ka gcd bilkul `g` hai, sabse bade `g` se shuru karke. Uske liye arrays chahiye, jo aage ke module me aate hain.

**`j` ko `i + 1` se chala kar pairs banao, copies `a` aur `b` par Euclid chalao, aur `a` ko total me jodo.**
