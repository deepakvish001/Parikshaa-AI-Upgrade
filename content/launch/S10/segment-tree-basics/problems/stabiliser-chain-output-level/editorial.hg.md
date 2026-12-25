## Samasya

**Boxes badalte hue batao ki boxes ki range paar karke signal ka level kya hoga.**

```text
Input       Output
4 3         6
3 -5 2 -1   10
0 4 1 10
2 1 3 2
1 2 -1 0
2 1 4 2
```

Level 2 se box 1 5 deta hai, box 2 max(0, 4) = 4, aur box 3 6.

## Samasya samjho

- Box apna shift jodta hai, phir level ko kam se kam floor par rakhta hai.
- Sawaal ke boxes `l` se `r` tak order me paar hote hain.
- Har sawaal apne level `v` se shuru hota hai.

> **Note:** Boxes ka order matter karta hai. Floors ke saath pehle 10 phir -10 ka shift ulte order jaisa nahi hota.

## Hal tak pahuncho

### Example 1: do boxes

Box A ka shift 3 aur floor 10, box B ka shift -4 aur floor 5 lo. A max(v + 3, 10) deta hai. Phir B max(wo - 4, 5) = max(v - 1, 6, 5) deta hai. To jodi ek box hai jiska shift -1 aur floor 6 hai. v = 0 par A 10 aur B 6 deta hai.

**Kyun ye example?** Isse dikhta hai ki judaa hua floor pehla floor doosre shift ke baad, doosre floor se compare hota hai.

### Brute force

Signal ko box-box chalao. 20000 boxes aur 20000 sawaal matlab 40 crore steps.

### Optimal

Ek box ke baad doosra box phir ek box hai. `max(max(v + a, b) + c, d)` se shift `a + c` aur floor `max(b + c, d)` milta hai. Ye jod kisi bhi grouping me ho sakta hai, isliye segment tree me fit hota hai. Har leaf ek box hai aur har node apne block ka juda hua box. Sawaal par dhakne wale nodes ko `v` par left se right lagao; change ek path phir banata hai. Level 32 bit paar kar sakta hai.

## Code likho

Input padho, `outputLevels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stabiliser-chain-output-level-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: juda floor `max(b, d)` lena. Pehla floor doosre shift se bhi khisakta hai.

**Jis family ke functions jodne par usi family me rehte hain, unhe segment tree me rakh sakte ho.**
