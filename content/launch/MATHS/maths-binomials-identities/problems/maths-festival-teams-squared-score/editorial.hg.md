## Samasya

**`n` bachchon ke har team split par `t × t` jodo, jahan `t` teams ki ginti hai.**

```text
Input   Output
2       5
2 3     22
```

2 bachchon ke scores 1 aur 4 hain, to 5. 3 bachchon ke 1, 4, 4, 4 aur 9, to 22.

## Samasya samjho

- Teams ke naam nahi, to yeh set partitions hain.
- n cheezon ke set partitions ki ginti Bell number B(n) hai.
- Kai queries ek hi table se chalti hain.

> **Note:** Bell numbers n = 0, 1, 2 se aage 1, 1, 2, 5, 15, 52, 203 hote hain.

## Hal tak pahuncho

### Example 1: ek bachcha jodna

n = 4 ke liye B(6) = 203 aur B(5) = 52 lo. Phir 203 - 2 × 52 = 99, jo 1, score 4 ke 7 splits, score 9 ke 6 aur score 16 ke 1 ko jodne jaisa hai.

**Kyun ye example?** Isse formula ko team ginti se kiye count se milate hain.

### Brute force

Har split list karna n = 15 ke aas paas ruk jaata hai, jahan splits ek billion paar karte hain. Bache bachche aur bani teams par memo chalta hai, par n squared states chahiye.

### Optimal

n bachchon ka t teams wala split lo. Naya bachcha t teams me se kisi me jaata hai ya nayi banata hai: n+1 bachchon ke t+1 splits. To B(n+1) sab t+1 ka sum hai. Ek aur bachcha jodo: t teams wale t splits me se har ek t+1 splits deta hai, aur t+1 teams wala t+2 deta hai. To B(n+2) `t(t+1) + (t+2) = t·t + 2t + 2` ka sum hai. `2·B(n+1)` ghatao, jo 2t+2 ka sum hai, aur sirf t·t ka sum bachta hai. Sabse bade n plus 2 tak Bell triangle ek baar banao aur har query turant do. Modulo M me ghatate waqt dhyan rakho.

## Code likho

Input padho, `totalScores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-festival-teams-squared-s-run]]

Time complexity O(N² + q), N the largest n hai aur extra space O(N) hai.

Aam galti: asli Bell numbers rakhna, jinme hazaaron digits hote hain, ya difference ko non-negative na karna.

**Ek element jodne se partitions ke sums padosi Bell numbers ban jaate hain.**
