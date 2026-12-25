## Samasya

**Wo settings gino jinme ek rocket strictly sabse ooncha ho.**

```text
Input   Output
2       9
3 4
```

Limits 3 aur 4 hain, to 12 settings hain. Teen me barabari hai, (1,1), (2,2) aur (3,3). Baaki 9 jeetti hain.

## Samasya samjho

- Har rocket apni oonchai alag chunta hai, `1` se `a[i]` tak.
- Sabse badi oonchai sirf ek rocket ki ho sakti hai.
- Ek hi rocket ho to har setting jeetti hai.

> **Note:** Baaki rockets aapas me barabar ho sakte hain; sirf top akela hona chahiye.

## Hal tak pahuncho

### Example 1: limits 2, 3 aur 3

Winner ki oonchai 2: saare 3 pahunch sakte hain, baaki ko 1 hona hai, to 3 tareeke. Oonchai 3: limit 3 wale jeet sakte hain, winner ke 2 choices. Doosre limit 3 wale ke 2 choices, limit 2 wale ke 2, to 2·2·2 = 8. Total 11.

**Kyun ye example?** Isme ek rocket aakhri oonchai par winner nahi ban sakta.

### Brute force

Har setting aazmao aur top dekho. Badi limits me settings ki ginti bahut vishaal hai.

### Optimal

Winner ki oonchai `v` se gino. Maano `c` rockets ki limit kam se kam `v` hai. Unme se ek winner hai. Inme se har doosre ke paas `v - 1` choices hain. Chhoti limit wala har rocket apni koi bhi `a[j]` oonchai le sakta hai. To tareeke `c · (v-1)^(c-1) · P` hain, jahan `P` chhoti limits ka product hai. `v` par kram se chalo aur limits ki ginti se `c` aur `P` update karo.

## Code likho

Input padho, `countSingleTop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:single-highest-rocket-at-mela-run]]

Time complexity O(n + A log n), A is the largest limit hai aur extra space O(A) hai.

Aam galti: baaki rockets ko oonchai `v` tak jaane dena, jisse barabari bhi gin jaati hai.

**Akele maximum ki value fix karo, phir baaki har cheez independent hai.**
