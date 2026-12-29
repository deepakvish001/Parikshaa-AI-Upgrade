`n` jagahon me se har ek par `k` heights `0, 1, ..., k − 1` me se ek ka stack banana hai. Jagah `i` par height `x` ka kharch `cost[i][x]` rupaye hai; ooncha stack sasta bhi ho sakta hai aur mehenga bhi.

Kuch jagahein padosi hain, jo `a b w d` se di jaati hain:

- dono heights me **zyada se zyada `d`** ka fark ho sakta hai;
- fark ke har step ke `w` rupaye lagte hain, to jodi ka kharcha `w · |height[a] − height[b]|` hai.

**Saari heights aise chuno ki har jodi apni limit maane aur banane plus ramp ka kul kharcha kam se kam ho.** Wahi total print karo.

Function `cheapestHeights(n, k, cost, pairs)` likho (Python aur C me: `cheapest_heights`) jo ye total lautaye.
