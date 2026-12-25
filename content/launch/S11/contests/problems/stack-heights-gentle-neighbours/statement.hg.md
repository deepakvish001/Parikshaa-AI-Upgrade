Kiln yard me eent ke stacks ke liye `n` jagahein hain. Har jagah par stack ko `k` heights `0, 1, ..., k − 1` me se kisi ek tak banana hai. Jagah `i` par height `x` tak banane me `cost[i][x]` rupaye lagte hain. Costs ka koi pattern nahi hai: ooncha stack sasta bhi ho sakta hai aur mehenga bhi.

Kuch jagahein padosi hain. Ek jodi `a b w d` ke roop me di jaati hai:

- dono heights me **zyada se zyada `d`** ka fark ho sakta hai, warna ooncha stack doosre par gir sakta hai;
- height ke har ek step ke fark ke liye eent ka ramp `w` rupaye ka banta hai. Yaani jodi ka kharcha `w · |height[a] − height[b]|` hai.

**Saari heights aise chuno ki har jodi apni limit maane aur banane plus ramp ka kul kharcha kam se kam ho.** Wahi total print karo.

Function `cheapestHeights(n, k, cost, pairs)` likho (Python aur C me: `cheapest_heights`) jo ye total lautaye.
