## Samasya

**Jab har block me kam se kam k steps hon, to joint dance me zyada se zyada kitne steps ho sakte hain.**

```text
Input     Output
2         6
abcdxef
abcdef
```

k = 2 ke saath routines abcdxef aur abcdef me pehle block abcd aur baad me block ef common hai. Milakar 6 steps.

## Samasya samjho

- Block dono routines me bina toote hona chahiye.
- Blocks ka kram wahi rehta hai aur wo overlap nahi karte.
- `k` se chhote run ke common steps ki koi ginti nahi.

> **Note:** Steps ki sabse lambi saanjhi list blocks se allowed ginti se kaafi badi ho sakti hai.

## Hal tak pahuncho

### Example 1: chhote match jo nahi gine jaate

`garba` aur `gbrba` lo, k = 2. g sirf ek ka run hai, to wo nahi gina jaata. Baad me `rba` dono me bina toote hai, 3 ka block. Jawab 3.

**Kyun ye example?** Isme akela common step chhoot jaata hai aur lamba block poora liya jaata hai.

### Brute force

Har point par step chhodne ya block kaatne ko aazmao, bina memory ke. Tareeke exponential badhte hain.

### Optimal

`run` dono jagahon par khatam hone wale match ki length hai. `run ≥ k` ho to yahan block khatam ho sakta hai. Ya to usme theek `k` steps hain, `best[i-k][j-k] + k`, ya wo ek step pehle khatam hua block hai jo ek badha, jiske liye `run > k` chahiye. Inme bade ko `end` kaho. Phir `best[i][j]` upar ka cell, baayein ka cell aur `end` me sabse bada hai. Block lengths par koi loop nahi.

## Code likho

Input padho, `blockSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wedding-dance-shared-blocks-run]]

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: sirf theek k wale blocks allow karna, jisse lambe run ke extra steps kho jaate hain.

**Minimum block length ho to block shuru karne aur badhane ke liye ek state rakho.**
