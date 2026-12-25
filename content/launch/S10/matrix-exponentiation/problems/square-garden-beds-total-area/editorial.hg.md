## Samasya

**Do-step recurrence ki pehli `n` sides ke squares jodo.**

```text
Input       Output
5 1 1 1 1   40
```

Chaaron numbers 1 hon to sides Fibonacci 1, 1, 2, 3, 5 hain aur squares ka jod 40 hai.

## Samasya samjho

- Niyam sides ka hai, par sawaal unke squares ka hai.
- Sirf jawab modulo `1000000007` lena hai, to har step par reduce kar sakte ho.
- `n` 10^18 ho sakta hai.

> **Note:** Matrix sirf linear kaam karta hai, to jo bhi product chahiye wo pehle se state ka entry hona chahiye.

## Hal tak pahuncho

### Example 1: ek niyam se badhna

`a = 1`, `b = 2`, `p = 1`, `q = 1` lo. Sides 1, 2, 3, 5 hain aur `n = 4` par area ka jod 39 hai.

**Kyun ye example?** Isse dikhta hai ki padosi sides wala shortcut yahan fail hai, kyunki 5 guna 8, 40 hota hai.

### Brute force

Har side banao aur uska square jodo. Ye `O(n)` hai aur 10^18 tak nahi pahunchta.

### Optimal

`x` sabse nayi side aur `y` pichhli lo. Agli side `px + qy` hai. Uska square `p²x² + q²y² + 2pq·xy` hai, saathi square `x²` hai, aur naya product `p·x² + q·xy` hai. Total me naya square judta hai. To (x², y², xy, total) ek tay matrix se guna hota hai. Uski `n - 2` power lo.

## Code likho

Input padho, `totalArea` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:square-garden-beds-total-area-run]]

Time complexity O(64 · log n) hai aur extra space O(1) hai.

Aam galti: `2pq·xy` me 2 chhod dena.

**Squares chahiye to products bhi saath le chalo.**
