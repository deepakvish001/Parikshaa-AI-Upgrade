## Samasya

**Sadak ka wo whole-number post batao jahan se sabse zyada rockets `R` doori ke andar hon.**

```text
Input   Output
4 5     2 4
0 3
7 -4
9 5
2 6
```

Blocks -4..4, 4..10 aur 9..9 hain, to koi post teeno me nahi aur 4 do blocks wala pehla post hai.

## Samasya samjho

- Rocket tab sunai deta hai jab `(x - c)² + y² ≤ R²`.
- `c` whole number hona chahiye.
- Kahin kuch sunai na de to jawab `0 0` hai.

> **Note:** Rocket ki taraf se dekho.

## Hal tak pahuncho

### Example 1: sadak par do rockets

Sadak par 0 aur 8 par rockets, `R = 4`: blocks -4..4 aur 4..12 sirf post 4 par milte hain, wahan dono sunai dete hain.

**Kyun ye example?** Isse dikhta hai ki block ke sire shamil hain.

### Brute force

Har candidate post ke liye saare rockets gino. `n = 30000` par ye lagbhag 900 million distance checks hain.

### Optimal

`|y| ≤ R` wala rocket posts `x - w` se `x + w` tak sunai deta hai, jahan `w` `√(R² − y²)` ka integer hissa hai. Ab wo number chahiye jo sabse zyada blocks me ho. Ginti sirf left end par badhti hai, to wahi jaancho. Saare left ends aur right ends sort karo; k-we left end par wo blocks ghatao jo usse pehle khatam ho gaye. Pehla strictly behtar post rakho.

## Code likho

Input padho, `bestPost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-metre-post-to-hear-rocket-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: floating square root ki rounding par bharosa karna, ya theek post par khatam hote block ko hata dena.

**Line se kata circle bas ek interval hai.**
