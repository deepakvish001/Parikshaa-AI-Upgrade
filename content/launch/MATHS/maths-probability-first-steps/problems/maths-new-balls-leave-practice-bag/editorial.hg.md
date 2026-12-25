## Samasya

**k draws ke baad theek s nayi balls ka chance nikalo, jab sirf purani wapas jaati hai.**

```text
Input     Output
3 1 3 1   147888053
```

3 balls, 1 nayi aur 3 draws me nayi ball tabhi nahi aati jab teeno baar purani aaye: `(2/3)^3 = 8/27`. To chance `19/27` hai, jo `147888053` print hota hai.

## Samasya samjho

- Bag tabhi chhota hota hai jab nayi ball nikalti hai.
- Agle draw ke chances sirf is par depend karte hain ki kitni nayi balls nikal chuki hain.
- Jawab ek fraction hai jo modulo `998244353` likha jaata hai.

> **Note:** Do aasaan formule, hamesha wapas daalna aur kabhi wapas na daalna, dono yahan fail hote hain.

## Hal tak pahuncho

### Example 1: do nayi balls, do draws

4 balls, 2 nayi aur 2 draws lo, aur theek 1 poocho. Pehle nayi phir purani: `2/4`, phir bachi 3 balls me 2 purani, `2/3`. Ye `1/3` hua. Pehle purani phir nayi: `2/4` phir `2/4`, yaani `1/4`. Total `7/12`.

**Kyun ye example?** Dono order ke chance alag hain, kyunki sirf ek me bag jaldi chhota hota hai.

### Brute force

Nayi aur purani ka har sequence follow karo aur sahi wale jodo. `2^2000` tak sequences hain, to ye sirf chhote `k` par chalta hai.

### Optimal

`dp[x]` = `x` nayi balls bahar hone ka chance. `x` bahar hon to bag me `n - x` balls, `r - x` nayi. Nayi ball `x + 1` par le jaati hai, purani wahin rakhti hai. `x` ko bade se chhote update karo, aur `s + 1` inverses ek baar nikalo.

## Code likho

Input padho, `newBallChance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-new-balls-leave-practice-run]]

Time complexity O(k · s + s log M) hai aur extra space O(s) hai.

Aam galti: har baar `n` se bhaag dena, ya purani ball ke baad bhi bag chhota karna.

**Sirf wo yaad rakho jo agla draw badalta hai; yahan wo gayi hui nayi balls ki ginti hai.**
