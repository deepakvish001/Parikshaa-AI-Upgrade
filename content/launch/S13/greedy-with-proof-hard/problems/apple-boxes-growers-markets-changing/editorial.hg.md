## Samasya

**Batao ki shuru me aur 1 ke har badlav ke baad kitne box markets tak ja sakte hain.**

```text
Input     Output
3 3 5 2   8
4 1 3     8
5 1 2     9
3 2       8
1 1       8
4 1       9
1 1
3 3
```

Shuru me growers ke paas 8 box hain aur markets 5 + 1 + 2 = 8 leti hain. `w = 2` se growers ka koi group isse neeche limited nahi hota, to saare 8 jaate hain.

## Samasya samjho

- `w` har grower aur market ke jode ki limit hai.
- Box ghar par reh sakta hai.
- 1 ka badlav jawab ko zyada se zyada 1 se hilata hai.

> **Note:** Growers aur markets sirf apne numbers se alag hain, to barabar wale apni jagah badal sakte hain.

## Hal tak pahuncho

### Example 1: ek beech ka group

Growers 9, 9, 1, 1 box ke saath lo, markets 7, 7, 1 aur `w = 2`. `i = 0` ke liye bound 20 hai. `i = 2` ke liye chhote growers ke 1 + 1 aur 4 + 4 + 1, yaani 11. `i = 4` ke liye 7 + 7 + 1 = 15. Jawab 11 hai.

**Kyun ye example?** Yahan na saare box limit hain, na saari jagah.

### Brute force

Har badlav ke baad flow network me ek ek box bhejna bahut slow hai.

### Optimal

Max-flow min-cut theorem se jawab sabse chhota cut hai. Wo `i` growers chuno jinki apni edge nahi kati. Baaki apne box dete hain, aur market `j` `min(c_j, i * w)` deti hai. Best choice `i` sabse bade growers hain. `v` box wale grower ka ek box badhna waisa hi hai jaise `v` wale growers me aakhri ka badhna, to kram bana rehta hai. Tab bound har chhote `i` ke liye 1 se badhta hai. Market bound ko un saare `i` ke liye badalti hai jinme `i * w`, `c_j` se upar hai. To har badlav ek tree ka ek point hai, jo sums aur sabse chhote prefix sums rakhta hai.

## Code likho

Input padho, `mostBoxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:apple-boxes-growers-markets-ch-run]]

Time complexity O(n log n + m + q log n) hai aur extra space O(n + the largest number) hai.

Aam galti: Ek grower badhne par barabar walon me pehle ko badalna.

**Greedy ki limit ko cut ki tarah likho, aur badlav borders ban jaate hain.**
