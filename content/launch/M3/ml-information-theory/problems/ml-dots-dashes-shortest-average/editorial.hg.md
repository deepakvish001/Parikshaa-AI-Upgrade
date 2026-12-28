## Samasya

**Har letter ko word ki length do taaki average sabse chhota ho, aur use do simple numbers se compare karo.**

```text
Input     Output
2         1 2 3 3
4         1.750000000 1.702819531 1.812500000
8 4 3 1   1
1         1.000000000 0.000000000 1.000000000
5
```

Counts 8, 4, 3, 1 ko lengths 1, 2, 3, 3 milti hain. Ye 16 letters ke liye 28 signals hain, yaani 1.75 har letter. Floor 1.70282 hai.

## Samasya samjho

- Words ek tree par latakte hain jisme har fork par do branches hain, isliye chhota word bahut jagah le leta hai.
- Floor letters ki entropy hai.
- Upar round karne se hamesha mumkin lengths milti hain, aur do ya zyada letters par kharch floor se ek signal se kam upar rehta hai.

> **Note:** $N / c$ ka $\log_2$ `np.log2` se lo. Natural logarithms ka division saaf 3 ki jagah 3.0000000000000004 de sakta hai, aur upar round karne par 4 ban jaata hai.

## Hal tak pahuncho

### Example 1: paanch letters

Counts 6, 3, 2, 2, 1. 1 aur 2 ko baandho: 3. Ab 6, 3, 3, 2: 2 aur 3 ko baandho: 5. Ab 6, 5, 3: 3 aur 5 ko baandho: 8. Aakhir mein 6 aur 8: 14. Jod 3 + 5 + 8 + 14 = 30 hi kul signals hain, lagbhag 2.14 har letter.

**Kyun ye example?** Har baar baandhne par gaththar ke har letter ke aage ek signal aur lagta hai, isliye in sabka jod hi total hai.

### Brute force

Lengths ki har wo list try karo jo tree mein samaati ho. Aisi lists bahut tezi se badhti hain: 30 letters par hi kaam namumkin hai.

### Optimal

Best tree mein do sabse rare letters sabse gehri fork par saath baith sakte hain, kyunki rare letter ko neeche badalne se signals kabhi nahi badhte. Isliye unhe baandho aur chhota problem solve karo. Heap do sabse chhote counts $\log n$ time mein deta hai. Phir root se neeche chalo: child apne parent se ek gehra hai.

## Code likho

Input padho, `shortest_words` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Sirf ek baar sort karna. Naya gaththar un letters se bada ho sakta hai jo abhi baaki hain, isliye use apni sahi jagah par wapas jaana chahiye.

**Do sabse rare ko baandho, gaththar wapas rakho, dohrao.**
