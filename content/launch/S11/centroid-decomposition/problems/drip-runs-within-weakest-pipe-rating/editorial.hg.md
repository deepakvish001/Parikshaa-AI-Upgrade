## Samasya

**Junctions ke wo pairs gino jinka total friction unke raaste ki sabse chhoti rating se zyada na ho.**

```text
Input      Output
4          4
1 2 2 10
2 3 3 5
3 4 4 4
```

Chaar raaste pass hote hain: teeno single pipes aur junctions 1 se 3. Aakhri pipe ko kisi aur ke saath use karne wale dono raaston ko 4 se zyada chahiye.

## Samasya samjho

- Friction raaste par judta jaata hai.
- Raaste ki sirf sabse chhoti rating maayne rakhti hai.
- Barabar hona safe hai, aur pair ek hi baar ginta hai.

> **Note:** Jo arm pehle se unsafe hai wo lamba hone par bhi unsafe rahega, kyunki friction badhta hai aur sabse chhoti rating badh nahi sakti.

## Hal tak pahuncho

### Example 1: alag taakat wale do arms

Junction 5 par arm A lo jiska friction 4 aur rating 20 hai, aur arm B jiska friction 3 aur rating 6 hai. Saath me friction 7 aur sabse chhoti rating 6 hai, to run unsafe hai. A ki rating se dekhte to safe lagta.

**Kyun ye example?** Jude hue raaste ki limit kamzor arm se aati hai.

### Brute force

Har junction se friction sum aur sabse chhoti rating ke saath ghoomo. 30000 junctions par ye 900 million steps hain.

### Optimal

Centroid lo. Us se nikle arm ka friction `s` aur rating `m` hai, aur centroid khud `s = 0` aur infinite `m` wala arm hai. Do arms safe hain jab `s1 + s2 ≤ min(m1, m2)`. Arms ko `m` ke bade se chhote order me sort karo. Kisi arm par pehle wale sabki rating badi hai, to limit uski apni `m` hai: pehle wale arms me `s ≤ m - s` wale gino. Isme ek hi branch ke pairs bhi aa jaate hain, to har branch par yahi count chala kar ghatao. Centroid hatao aur dohrao.

## Code likho

Input padho, `count_runs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:drip-runs-within-weakest-pipe-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: same branch ke pairs ghatana bhoolna, ya pair ko galat arm ki rating se check karna.

**Minimum se sort karo, aur do taraf wali limit ek taraf ki ginti ban jaati hai.**
