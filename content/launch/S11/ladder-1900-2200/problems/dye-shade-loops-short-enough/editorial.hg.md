## Samasya

**`x → a·x mod m` ke wo loops gino jinki length `T` se zyada nahi.**

```text
Input    Output
12 5 1   4
```

`m = 12` aur `a = 5` me shade tab fixed hai jab `4x`, 12 se divide ho, yaani `x` 3 ka multiple ho. Isse length 1 ke 4 loops milte hain.

## Samasya samjho

- `a` aur `m` me common factor nahi hai, to stir ulta kiya ja sakta hai, aur shades loops me bat jaate hain.
- `T` sirf ye batata hai ki kaun se loops ginne hain.
- `m` itna bada hai ki uspar chal nahi sakte.

> **Note:** Alag shades ke loops ki length bahut alag ho sakti hai, isliye poore `m` ka ek order kaafi nahi.

## Hal tak pahuncho

### Example 1: 9 shades aur a = 4

`m = 9`, `a = 4` lo. Shade 0 ek loop hai. Shades 3 aur 6 ka `gcd` 3 hai: `4·3 = 12`, yaani 3, to dono length 1 ke loops hain. Baaki chhe shades `1 → 4 → 7 → 1` jaise chalte hain, to length 3 ke 2 loops. `T = 2` par jawab 3 hai.

**Kyun ye example?** Isse dikhta hai ki bade gcd wale shades jaldi band hote hain.

### Brute force

Har naye shade ko wapas aane tak follow karo. Ye `O(m)` hai, 10^12 steps tak.

### Optimal

`gcd(x, m)` kabhi nahi badalta. `x = (m/d)·y` likho jahan `y`, `d` ke coprime hai. Stir `y` ko modulo `d` me `a` se guna karta hai, to is group ke har loop ki length `a` ka order modulo `d` hai, aur loops `phi(d)/order` hain. Modulo `d` ka order uske prime powers ke orders ka lcm hai. Prime `p` ke liye `p-1` se shuru karo aur jab tak power 1 rahe tab tak prime factors hatao. `p` ke bade powers ke liye jab tak power 1 na ho, `p` se guna karo. Phir saare divisors banao.

## Code likho

Input padho, `shortLoops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dye-shade-loops-short-enough-run]]

Time complexity O(sqrt(m) + D · log m) hai aur extra space O(D) hai.

Aam galti: har group ke liye modulo `m` wala order lena, ya ye bhoolna ki bade prime powers me order badh sakta hai.

**Modulus ke saath gcd se group karo, aur har group units ka saaf group ban jaata hai.**
