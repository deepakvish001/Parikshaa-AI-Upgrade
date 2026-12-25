## Samasya

**Random letters ki expected ginti nikaalo jab tak `k` words me se kam se kam `r` dikh jaayen.**

```text
Input   Output
2 2 2   5
ab
ba
```

Ek word ko akele 4 flashes chahiye, dono me se pehle ko 3. To dono ko 4 + 4 - 3 = 5.

## Samasya samjho

- Ek flash do words poore kar sakta hai, jab ek doosre ka end ho.
- Jo word dikh gaya, wo dikha hua hi rehta hai.
- `k` chhota hai, par words lambe hain.

> **Note:** r-th word ka time k random times me r-th sabse chhota hai.

## Hal tak pahuncho

### Example 1: do colours ke saath group a, bb

Ek ka koi end doosre ka start nahi. Equations 2·x1 = 1 aur (4 + 2)·x2 = 1 hain, to x1 + x2 = 1/2 + 1/6 = 2/3 aur time 3/2 hai. Check: ek flash, aur b ke baad theek ek aur, 1 + 1/2.

**Kyun ye example?** Isse dikhta hai ki word ke khud ke overlap me uske saare borders gine jaate hain, sirf poori length nahi.

### Brute force

Har word start aur dikhe words ke har set ki ek state. 10^5 letters aur 8 words me ye karib 25 million states hain.

### Optimal

Ek group lo. Har flash se pehle ek naya player word j ke pehle letter par 1 lagata hai, aur phir hamesha sab kuch agle letter par fair odds me lagata hai. Agar word i intezaar khatam kare, to players ke paas i ke un saare ends ka c^len sum hai jo j ke starts hain. Fair game me ye average me flashes ki ginti ke barabar hai. To chances divided by time ek chhota system solve karte hain. Overlaps KMP deta hai. Phir r-th sabse chhota time un groups S par sum hai jinme |S| ≥ L = k - r + 1, har ek ka (-1)^(|S| - L) · C(|S| - 1, L - 1) · first(S).

## Code likho

Input padho, `expectedFlashes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:signatures-in-crystal-flashes-run]]

Time complexity O(k · L + 2^k · k³), L is the total length hai aur extra space O(L + k²) hai.

Aam galti: aisa word rakhna jo apne group ke doosre word ko andar rakhta hai. Wo akela intezaar kabhi khatam nahi kar sakta.

**"Group ka pehla" solve karo, phir signs se "sab me r-th" milta hai.**
