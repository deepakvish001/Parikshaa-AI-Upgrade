## Samasya

**Har sawaal me sabse bada h batao jisme path ke h looms kam se kam c·h metre bun sakein.**

```text
Input        Output
5 3          4
4 9 7 10 2   2
1 1 2 2      0
4 3 1
4 5 4
3 3 8
```

Pehle path me chaar looms kam se kam 4 metre wale hain. Doosre me do looms 8 metre wale. Teesre me ek 7 metre wala loom aur step 8.

## Samasya samjho

- Path me dono sire wale ghar shaamil hain.
- Size `h` ko `reach >= c * h` wale `h` looms chahiye.
- Koi size chalta hai to har chhota size bhi chalta hai.

> **Note:** Parent ka number chhota hai, to har ghar apne parent se ek pass me ban jaata hai.

## Hal tak pahuncho

### Example 1: mile jule looms wala ek path

Path ke reaches 12, 3, 8, 8 hain aur step 3 hai. Size 1 ko ek 3 wala loom chahiye: haan. Size 2 ko do 6 wale: haan, 12 aur 8. Size 3 ko teen 9 wale: sirf 12. Jawab 2.

**Kyun ye example?** Lamba path matlab bada order nahi, kyunki size ke saath zaroori length badhti hai.

### Brute force

Har sawaal ka path ikattha karke sort karo. Limits par ye lagbhag 6·10^9 steps hai.

### Optimal

Har ghar ke liye main ghar se wahan tak ke reaches par count tree rakho; wo parent ke tree ki sirf ek branch copy karta hai. Path `u..v` ka tree, meeting house `w` ke saath, `u + v - w - parent(w)` hai. Ab `min(t se kam na hone wale looms, t / c)` ki sabse badi value chahiye. Pehla hissa `t` badhne par girta hai aur doosra badhta hai. Value tree par utro: split value `t` par count `t / c` tak ho to wo count chalta hai, use note karke chhoti values dekho; warna `t / c` note karke badi values dekho. `w` heavy-light chains se milta hai.

## Code likho

Input padho, `biggestOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:festival-order-looms-along-lan-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: Meeting house ka tree do baar ghata dena, jisse uska loom gayab ho jaata hai.

**Jab ek taraf girti aur doosri badhti ho, to values par ek hi utraai unka crossing dhoondh leti hai.**
