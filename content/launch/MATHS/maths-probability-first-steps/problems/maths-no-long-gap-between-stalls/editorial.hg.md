## Samasya

**Chance batao ki random stalls koi gap `M` se lamba na chhodein, modulo 998244353.**

```text
Input   Output
3 2 1   748683265
```

Sample 1 me har gap 1/4 chance se lamba hai, do saath nahi ho sakte, to chance 1/4.

## Samasya samjho

- `k − 1` stalls `k` gaps banate hain jinki lengths ka jod `L` hai.
- Stall kisi bhi point par ho sakta hai, to chance lengths ka ratio hai.
- `M` sabse lamba allowed gap hai.

> **Note:** Gaps ek dusre par depend karte hain, to ek chhote gap ka chance `k` baar multiply nahi kar sakte.

## Hal tak pahuncho

### Example 1: 5 metre ki sadak, do stall

`k = 3`, `L = 5`, `M = 2`. Koi lamba gap nahi: 1. Ek lamba gap: 3 sets, har ek (3/5)^2 = 9/25. Do lambe: 3 sets, har ek (1/5)^2 = 1/25. Teen ko 6 metre chahiye, to 0. Total 1 − 27/25 + 3/25 = 1/25.

**Kyun ye example?** Yahan jode sach me hote hain, to unhe chhodne se jawab negative aata hai.

### Brute force

t = 1 se k ke liye t·L ke poore number wale bantware gino aur us polynomial ka leading coefficient lo. Exact hai, par bade values par bahut slow.

### Optimal

Chune hue `j` lambe gaps me se har ek se `M` kaat lo; stalls ko ab `L − jM` ki sadak par aana hai, to chance `((L − jM)/L)^(k−1)` hai. `j` size ke saare sets ek jaise hain, ginti `C(k, j)`. `jM < L` tak ulte signs ke saath jodo, aur `C(k, j)` ko ek pass me bane inverses se badhao.

## Code likho

Input padho, `noLongGap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-no-long-gap-between-stal-run]]

Time complexity O(k + (L/M) · log k), at most k terms hai aur extra space O(k) hai.

Aam galti: `jM = L` wala term rakh lena, jo `k = 1` par galat value deta hai.

**"Saare tukde chhote" sabse aasaan "koi tukda lamba nahi" ke roop me, inclusion-exclusion se.**
