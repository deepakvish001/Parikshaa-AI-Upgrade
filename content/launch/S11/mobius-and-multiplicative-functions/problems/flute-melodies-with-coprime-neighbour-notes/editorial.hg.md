## Samasya

**Length L ki wo note sequences gino jinme padosi coprime hon aur koi banned note na ho.**

```text
Input   Output
3 3 0   17
```

Notes 1, 2, 3 me beech wale note ke har taraf 3, 2 ya 2 choices hain, to 9 + 4 + 4 = 17 melodies.

## Samasya samjho

- Sirf padosi coprime hone chahiye, door wale notes factors share kar sakte hain.
- Banned note kabhi nahi aata.
- Melodies sequences ke roop me gini jaati hain.

> **Note:** Jawab modulo 1000000007 lena hai.

## Hal tak pahuncho

### Example 1: table ka ek step

m = 4 lo aur saari ways 1. V[1] = 4, V[2] = 2, V[3] = 1. Note 4 ke liye sirf d = 1 aur d = 2 ka mu zero nahi, to use 4 - 2 = 2 milta hai (notes 1 aur 3). Note 3 ko 4 - 1 = 3.

**Kyun ye example?** Isse dikhta hai ki 4 ka apna koi term nahi, kyunki usme square hai.

### Brute force

Har step par notes ka har joda try karo. m = 50000 aur L = 20 par ye lagbhag 5 · 10^10 gcd hain.

### Optimal

ways[x] rakho, yaani x par khatam melodies. Agli table new[x] = gcd(x, y) = 1 wale ways[y] ka sum. gcd 1 ka indicator common divisors d par mu(d) ka sum hai. Sums palto: pehle d ke multiples par V[d] nikalo, phir d ke har multiple me mu(d) V[d] jodo. Har step ke baad banned notes zero karo.

## Code likho

Input padho, `countMelodies` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flute-melodies-with-coprime-ne-run]]

Time complexity O(L · m log m) hai aur extra space O(m) hai.

Aam galti: Pehle step ke baad banned notes wapas aane dena, ya bhoolna ki square wale numbers ka mu zero hai.

**Coprime transition do divisor sweeps hai, m size ki matrix nahi.**
