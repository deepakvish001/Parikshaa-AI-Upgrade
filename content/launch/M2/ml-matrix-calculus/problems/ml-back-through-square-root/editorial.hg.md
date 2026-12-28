## Samasya

**Triangle L ke jaane hue slopes ko us table A ke slope mein badlo jisse L bana hai.**

```text
Input   Output
1       6.000000000
1       0.750000000
4
3
```

`L` 2 hai aur weight 3. Square root A ki speed ke chauthai par hilta hai, isliye slope 0.75 hai.

## Samasya samjho

- `W` sirf diagonal par aur uske neeche gina jaata hai.
- `S` symmetric hai, aur mirror cells ek asar baantte hain.
- `L` ek hi baar banta hai.

> **Note:** Muft test: `W` mein L ke cells daalo. L ke squares ka sum A ke diagonal ka sum hai, isliye S diagonal par 0.5 aur baaki jagah 0 aana chahiye.

## Hal tak pahuncho

### Example 1: size 2 ki saadi table

A lo jisme diagonal par 1 aur baaki 0 hai, W = [[2, 0], [6, 4]]. L bhi A jaisa hai. Beech ki table W hai aadhe diagonal ke saath: [[1, 0], [6, 2]]. Solves kuch nahi badalte. Average [[1, 3], [3, 2]] deta hai.

**Kyun ye example?** Yahan dono solves gayab ho jaate hain aur sirf aadha karna aur average lena dikhta hai.

### Brute force

20100 pairs mein se har ek ko hilao aur todne ke loop mein speeds ka peecha karo. Har ek mein lagbhag tees lakh steps hain, isliye total pachaas billion ke paar jaata hai.

### Optimal

$D = K L^\top + L K^\top$ se $L^{-1} D L^{-\top} = L^{-1}K + (L^{-1}K)^\top$ milta hai, isliye $L^{-1}K$ neeche wala hissa hai aadhe diagonal ke saath. Tab $\sum W_{ij} K_{ij}$, $L^\top W$ ke cells times us hisse ke cells ka sum hai. Sab kuch $D$ se hata do to $S = L^{-\top} P L^{-1}$ bachta hai, jahan $P$, $L^\top W$ ka neeche wala hissa hai aadhe diagonal ke saath. Uska mirror ke saath average lo.

## Code likho

Input padho, `value_and_slope` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: Diagonal poora rakhna. Symmetric table ka diagonal cell triangle aur uske mirror dono mein gina jaata hai, isliye har ek ka aadha hai.

**Aage ki harkat ko chain ki tarah likho, phir transposes ke saath chain par ulta chalo.**
