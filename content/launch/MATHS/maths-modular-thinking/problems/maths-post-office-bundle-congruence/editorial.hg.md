## Samasya

**`lo..hi` me `a · x ≡ b (mod m)` wale `x` gino, aur sabse chhota batao.**

```text
Input         Output
2             4 6
3 4 7 0 30    0 -1
4 3 6 1 100
```

Pehle case me `3x` ka 7 se remainder 4, x = 6 par aur phir har 7ve number par: 6, 13, 20, 27. Doosre me `4x - 6y` hamesha even hai, to wo 3 nahi ho sakta.

## Samasya samjho

- `b` ek remainder hai, to `m` se chhota hai.
- Range ke dono ends shamil hain.
- `a` 0 ho sakta hai; tab `b` 0 ho to har x chalta hai, warna koi nahi.

> **Note:** `a` ka modulo `m` inverse wo number `v` hai jiske liye `a · v ≡ 1 (mod m)`. Ye tabhi hota hai jab `gcd(a, m) = 1`.

## Hal tak pahuncho

### Example 1: common factor wala case

`6x ≡ 4 (mod 10)` lo. 6 aur 10 ka gcd 2 hai, aur 2, 4 ko divide karta hai. Sabko 2 se divide karo: `3x ≡ 2 (mod 5)`. 3 ka mod 5 inverse 2 hai, to `x ≡ 4 (mod 5)`: 4, 9, 14 aage.

**Kyun ye example?** 10 ke ek block me do solutions hain, 4 aur 9.

### Brute force

Range ka har `x` try karo. Range me 10^12 numbers ho sakte hain, aur ek period bhi 10^9 lamba ho sakta hai.

### Optimal

`a x ≡ b (mod m)` ka matlab `a x - b = m y` kisi `y` ke liye. To `b = a x - m y`, `g = gcd(a, m)` ka multiple hai; agar `g`, `b` ko divide nahi karta, solution nahi. Warna `g` se divide karo. Ab `a/g` aur `m/g` me common factor nahi, to extended Euclid `s` deta hai jisme `(a/g) s ≡ 1`. Phir `x ≡ (b/g) s (mod m/g)`. `lo` se pehla x `lo + ((x0 - lo) mod step)` hai, baaki har `step` par.

## Code likho

Input padho, `solveBundles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-post-office-bundle-congr-run]]

Time complexity O(t log m) hai aur extra space O(1) hai.

Aam galti: `g > 1` par `m` se step lena, jisse zyaadatar solutions kho jaate hain.

**Pehle gcd se divide karo; jawab har m divided by gcd par dobara aata hai.**
