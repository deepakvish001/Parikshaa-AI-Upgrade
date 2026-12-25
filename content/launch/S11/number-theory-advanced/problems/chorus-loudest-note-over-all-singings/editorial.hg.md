## Samasya

**Suron ke har mumkin chunaav ke sabse oonche sur ko jodo, modulo 1000000007.**

```text
Input   Output
2       13
2 3
```

Limits 2 aur 3 me 6 chunaav hain aur sabse ooncha sur zyada se zyada 3 hai. y = 0, 1, 2 ke liye `min(y, c)` ke products 0, 1, 4 hain. To jawab `3·6 - 5 = 13` hai.

## Samasya samjho

- Har gayak akele chunta hai, to singings ki ginti limits ka product hai.
- Har singing apne sabse oonche sur ke saath ek baar ginti hai.
- Limits itni badi hain ki har height par chalna mumkin nahi.

> **Note:** Jinme sab zyada se zyada `y` gaate hain, wo singings `min(y, c[i])` ke product jitni hain.

## Hal tak pahuncho

### Example 1: do gayak, beech me bada gap

Limits 1 aur 4 lo. 4 singings hain aur top sur 4 hai. y = 0, 1, 2, 3 ke products 0, 1, 2, 3 hain, jinka sum 6 hai. Jawab `4·4 - 6 = 10` hai, wahi jo 1 + 2 + 3 + 4 hai.

**Kyun ye example?** Ek gayak bhar chuka hai jabki doosra abhi badh raha hai, to y ki power 2 se 1 ho jaati hai.

### Brute force

Har singing try karo. 10^9 ke paas wali limits me ye namumkin hai. Saari heights par loop bhi k multiplications ke 10^9 rounds leta hai.

### Optimal

Sabse ooncha sur `m` un heights `x ≤ m` ki ginti ke barabar hai. To jawab `M · all - Σ (y ka product)` hai, `y` = 0 se `M - 1` tak, jahan `M` sabse badi limit hai. Limits sort karo. Jab `y`, `j`-th aur agli limit ke beech ho, product `(c1 · ... · cj) · y^(k - j)` hai. To `F(n) = 1^e + ... + n^e` chahiye, jo degree `e + 1` ka polynomial hai. `0..e + 1` par uski values use tay karti hain, aur Lagrange interpolation prefix aur suffix products se O(e) me `F(n)` deta hai. Powers `i^e` rakho aur agle `e` ke liye ek baar aur multiply karo. Total O(k²).

## Code likho

Input padho, `loudestTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chorus-loudest-note-over-all-s-run]]

Time complexity O(k²) hai aur extra space O(k) hai.

Aam galti: `e + 1` points lena. e-th powers ke sum ki degree `e + 1` hai, to `e + 2` chahiye.

**Jo badi range kuch polynomial tukdon me bat jaaye, uske har tukde se bas kuch values chahiye.**
