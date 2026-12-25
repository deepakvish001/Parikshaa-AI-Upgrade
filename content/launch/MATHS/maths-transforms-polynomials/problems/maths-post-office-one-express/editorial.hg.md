## Samasya

**m alag letters ko bundle karne ke tareeke gino jab theek ek bundle express jaye.**

```text
Input   Output
3       1 3 10
1 1 1
1 1 1
```

Sab jagah ek tareeka ho to 3 letters ke 10 results hain: har batwara uske har bundle ke liye ek baar.

## Samasya samjho

- Letters alag hain, bundles ka order nahi.
- Express bundle `e` use karta hai, `c` nahi.
- Express bundle theek ek hai.

> **Note:** Express bundle me saare letters ho sakte hain, tab pack karne ko kuch nahi bachta.

## Hal tak pahuncho

### Example 1: alag weights wale do letters

Size 1 aur 2 ke liye `c = [2, 3]`, `e = [5, 7]` lo. Express jodi ke 7. Do akele jinme ek express: 2 choice, guna 5, guna 2, yaani 20. Kul 27.

**Kyun ye example?** Isse dikhta hai ki ek bundle me dono tarah ke weight kabhi mix nahi hote.

### Brute force

Pehle letter ka bundle fix karke `f` banao, phir express letters chuno. Dono har m ke liye saari sizes ka sum hain, karib n^2 operations, 50000 ke liye bahut slow.

### Optimal

Weights ko factorial se bhaag do. Alag letters par bina order wale ordinary bundles `C^k / k!` dete hain, to unka total `e^C` hai. Express letters chunna `E` se ek multiplication hai. To answer series `E · e^C` hai. Exponential Newton method se banao, inverse saath me rakho, phir har coefficient ko `m!` se multiply karo.

## Code likho

Input padho, `expressPost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-post-office-one-express-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `e` ko exponential ke andar daalna, jisse kai express bundles ho jate hain.

**Jo part theek ek baar aata hai wo seedha factor hai; jo kitni bhi baar aaye wo exponential me jata hai.**
