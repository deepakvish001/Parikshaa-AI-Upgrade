## Samasya

**Zyada se zyada kitne beads use ho sakte hain jab har laboratory ki apne neeche ki har laboratory tak ek lane hai.**

```text
Input      Output
4          7
1 1 2
10 0 0 0
1 3 4 3
2 1 0 0
```

Sirf laboratory 1 beads banati hai. Wo 1 khud use karti hai, aur uski teen lanes me 2-2 beads jaate hain. To 1 + 6 = 7 beads use hote hain, aur laboratory 2 ke paas aage bhejne ko kuch nahi bachta.

## Samasya samjho

- `lane_v` neeche ki har laboratory ke liye alag limit hai, sabke liye milakar nahi.
- Beads ek laboratory se hokar aur neeche ja sakte hain.
- Beads kabhi upar nahi jaate.

> **Note:** Jawab `2^31` se bada ho sakta hai, aur `lane_v · k` bhi. 64 bits lo.

## Hal tak pahuncho

### Example 1: ek head aur uske neeche do

Head 5 banati hai, use 0 chahiye aur lane 2 hai. Neeche ki do laboratories ko 9-9 chahiye aur wo kuch nahi banati. Dono doosri side par hon to head 0 + 2 · 2 = 4 deti hai, aur wo 0. Agar head doosri side jaaye, to 5 deti hai. Sabse chhota cut 4 hai, aur 4 beads use hote hain.

**Kyun ye example?** Head ki cost sirf doosri side ki ginti par depend karti hai, is par nahi ki wo kaunsi hain.

### Brute force

Saari lanes banao aur flow chalao. 3000 laboratories ki line me karib 4.5 million lanes hain, itni par flow bhejna bahut slow hai.

### Optimal

Sabse bada flow sabse chhote cut ke barabar hai. Pehli side ki laboratory `need_v + lane_v · k` deti hai, jahan `k` neeche doosri side ki ginti hai. Doosri side par wo `make_v` deti hai. `f[k]` subtree ki sabse kam cost hai jab `k` doosri side par hain. Bachchon ko knapsack ki tarah jodo, phir `v` ko lagao. Saare jod milakar O(n^2) hain, kyunki laboratories ki har jodi ek hi baar milti hai.

## Code likho

Input padho, `mostBeads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:beads-sent-down-the-lab-tree-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: har subtree ka sirf sabse sasta cut rakhna. Chhote `k` wala mehnga cut upar ki lanes me bahut bacha sakta hai.

**Jab edges ka niyam simple ho, to flow ki jagah chhoti state se cut nikaalo.**
