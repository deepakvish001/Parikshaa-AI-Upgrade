## Samasya

**Har event ke liye batao seat `p` se shuru hui champion ne kitne match khele.**

```text
Input   Output
2       2
7 7     3
6 3
```

7 players me aakhri seat pehle round me aaraam karti hai, jisse 4 players bachte hain. Phir wo semi-final aur final khelti hai, yaani 2 match.

## Samasya samjho

- Padosi seats `1-2`, `3-4` waale aapas me khelte hain.
- Sirf odd row ki aakhri seat aaraam karti hai.
- `n` 10^18 tak ho sakta hai, to rounds numbers se chalane honge, list se nahi.

> **Note:** Bye is par depend nahi karta ki player kaun hai, sirf uski seat aur us round me players ki ginti par.

## Hal tak pahuncho

### Example 1: paanch players, champion aakhir me

5 players aur seat 5 lo. Wo odd row ki aakhri hai, to aaraam, ab 3 players bache aur wo seat 3 par hai. Phir wo odd row ki aakhri hai aur aaraam karti hai. Phir 2 players bachte hain, aur wo final khelti hai. Usne sirf 1 match khela, jabki rounds 3 the.

**Kyun ye example?** Isse dikhta hai ki rounds ki ginti aur matches ki ginti bahut alag ho sakti hai.

### Brute force

Players ki list rakho aur usse agla round banao. `n` 10^18 ke paas ho to list store hi nahi ho sakti.

### Optimal

Sirf champion maayne rakhti hai. Round me wo khelti hai jab tak `p == n` aur `n` odd na ho. Round ke baad seat `1` aur `2` seat `1` ban jaati hain, seat `3` aur `4` seat `2`, to `p` banta hai `(p + 1) // 2`, aur `n` banta hai `(n + 1) // 2`. Sabse bade `n` ke liye bhi lagbhag 60 rounds kaafi hain.

## Code likho

Input padho, `matchesPlayed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-carrom-matches-before-tit-run]]

Time complexity O(t log n) hai aur extra space O(1) hai.

Aam galti: rounds ki ginti, lagbhag `log2 n`, de dena aur byes bhool jaana.

**Jab ek hi player maayne rakhe, to uski seat follow karo, poora tournament nahi.**
