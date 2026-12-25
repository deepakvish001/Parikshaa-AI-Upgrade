## Samasya

**Diye gaye beads ki wo rows gino jinme galat jodiyan theek k hain.**

```text
Input   Output
3 4     2
2 1 1
```

Beads 1, 1, 2, 3 ki 12 rows me se sirf 3 1 2 1 aur 2 3 1 1 me chaar galat jodiyan hain.

## Samasya samjho

- Padosiyon ka ek swap zyada se zyada ek galat jodi theek karta hai, to swaps aur galat jodiyan barabar hain.
- Ek hi shade ke beads kabhi galat jodi nahi banate.
- `c_i`, `k` se bahut bada ho sakta hai.

> **Note:** Kul beads 10^14 tak ho sakte hain.

## Hal tak pahuncho

### Example 1: shade 1 ke do beads aur shade 2 ka ek

3 beads ka product bhaag 2 beads ka product, bachta hai (1 - x³) / (1 - x) = 1 + x + x². To 0, 1 aur 2 swaps ki ek-ek row hai: 112, 121, 211.

**Kyun ye example?** Teeno rows aasani se likhi jaati hain aur series se milti hain.

### Brute force

Row left se banao aur yaad rakho ki har shade ka kitna bacha hai. Aise states bahut zyada ho jaate hain.

### Optimal

n alag beads ek ke baad ek rakho: i-th bead 0 se i - 1 nayi galat jodiyan bana sakta hai. Isse (1 - x^i) / (1 - x) ka product milta hai. Ek shade ke c barabar beads ko number dene se series usi product se guna hoti hai c ke liye, to use bhaag dekar hatao. Ab (1 - x^i) ki power hai (1 agar i ≤ n) minus un shades ki ginti jinme c_j ≥ i. Log derivative S multiples par ek sum hai. i · f_i = s_j · f_(i-j) ka sum, ise range aadhi karke solve karo: left half ka hissa right half ko ek convolution se do.

## Code likho

Input padho, `countRows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bead-row-exact-swap-count-run]]

Time complexity O(m + k log² k) hai aur extra space O(m + k) hai.

Aam galti: pehla product k tak chalana jab beads k se kam hain. Tab aisi rows gin li jaati hain jo hoti hi nahi.

**Lambe product ko logarithm se sum banao, phir ek online convolution se wapas aao.**
