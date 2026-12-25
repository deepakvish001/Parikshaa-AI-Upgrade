## Samasya

**Har part ka ek test din chuno taaki order rules maane jaayein aur din ke kharche plus intezaar ke kharche sabse kam hon.**

```text
Input     Output
3 3 1 1   7
1 5 9
0 3 6
9 6 1
1 2 1
2 3 2
```

Part 1 din 1 leta hai, kharcha 1. Part 2 ko kam se kam ek din baad hona hai, wo din 2 leta hai, kharcha 3. Part 3 din 3 leta hai, kharcha 1, aur part 2 se ek din door hai, 2 per din. Total 7.

## Samasya samjho

- Rule sirf antar ki lower bound maangta hai.
- Share ka kharcha dono dinon ke door hone ke saath badhta hai.
- Din dohra sakte hain aur khali bhi reh sakte hain.

> **Note:** "Kya part ka din kam se kam d hai" ka jawab saare chhote d ke liye haan aur saare bade d ke liye na hota hai.

## Hal tak pahuncho

### Example 1: do parts, do din

Part 1 ke kharche 4 aur 1 hain, part 2 ke 1 aur 4, aur ek share wazan 2 ka. Alag din par 1 + 1 + 2 = 4. Saath kisi bhi din 5. To dono alag din lete hain.

**Kyun ye example?** Intezaar chhota ho to har part ka apna sasta din sahi ho sakta hai.

### Brute force

Saare K ki power n plans aazmao. 25 din aur 40 parts par ye bekaar hai.

### Optimal

Part i ko d = 1 se K + 1 tak points (i, d) do. (i, 1) source hai aur (i, K + 1) sink. (i, d) se (i, d + 1) ki edge ki capacity cost[i][d] hai, aur ulti edge infinite, to finite cut har chain ko theek ek baar kaatta hai, chune hue din par. Share barabar d ke beech dono taraf w capacity ki edges jodta hai; theek |day_u - day_v| edges katti hain. Rule x y g, (x, d) se (y, d + g) tak infinite edge jodta hai, aur d + g, K se aage ho to sink tak. Minimum cut jawab hai; infinite ho to -1 print karo.

## Code likho

Input padho, `cheapestPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:test-days-for-rocket-parts-run]]

Time complexity O(V^2 E) with V about n·K hai aur extra space O(n·K + (a + s)·K) hai.

Aam galti: ulti infinite edges bhoolna, ya aakhri dinon ke liye rule chhod dena.

**Antar ke kharche wale kram-baddh choices parallel chains par ek cut ban jaate hain.**
