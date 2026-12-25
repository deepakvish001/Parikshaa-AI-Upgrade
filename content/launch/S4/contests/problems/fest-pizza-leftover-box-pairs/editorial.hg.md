## Samasya

**Dabbon ke wo pairs gino jinke bache hue fraction milakar theek ek pizza banate hain.**

```text
Input   Output
5       4
1 4
3 4
2 8
1 2
3 4
```

Reduce karne par dabbe 1/4, 3/4, 1/4, 1/2, 3/4 hain. Dono 1/4 wale dabbe dono 3/4 wale dabbon se pair banate hain, to 4.

## Samasya samjho

- Dabba `i` ka matlab fraction `p_i / q_i` hai.
- Slices ki ginti maayne nahi rakhti, sirf kitna pizza hai.
- Jawab 2.45 · 10^9 tak ja sakta hai, jo 32-bit int me nahi aata.

> **Note:** Decimals yahan aasaan lagte hain par exact nahi hote: 1 - 0.9 memory me 0.1 jaisa store nahi hota.

## Hal tak pahuncho

### Example 1: utna hi pizza, alag cut

Dabbe 2/6, 4/6, 1/3. Reduce hokar 1/3, 2/3, 1/3. 2/3 wala dabba baaki dono se pair banata hai, to 2 pairs. Dono 1/3 aapas me pair nahi banate.

**Kyun ye example?** Reduce kiye bina 2/6 aur 1/3 alag dabbe lagte.

### Brute force

Har pair ko p1·q2 + p2·q1 = q1·q2 se test karo. 70000 dabbon par ye do billion se zyada pairs hain.

### Optimal

`p` aur `q` ko gcd se divide karo, taaki barabar hisson ki key bhi barabar ho. Dabbe `a/b` ko `(b-a)/b` chahiye, aur wo bhi reduced hai. Dabbon par chalo: zaroori key wale purane dabbon ki ginti jodo, phir apni key likho.

## Code likho

Input padho, `wholePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-pizza-leftover-box-pairs-run]]

Time complexity O(n log q) hai aur extra space O(n) hai.

Aam galti: lookup se pehle apni key daal dena, jisse aadha dabba khud se pair ban jaata hai.

**Fractions match karne ke liye unhe whole numbers ki key me reduce karo.**
