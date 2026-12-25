## Samasya

**Wo neighbour jode gino jinke paas same question paper set hai.**

```text
Input   Output
4       8
3 4 2   0
3 4 3   4
2 2 1   0
1 5 3
```

Pehle hall me rows 1212, 1212 aur 1212 hain, to 4 me se har column me 2 jode milte hain. Doosre me rows 1231, 2312, 3123 hain aur kuch nahi milta.

## Samasya samjho

- Baantna ek row ke end se agli row ki shuruaat me chalta rehta hai.
- Sirf bagal aur theek peeche wale ginte hain, diagonal nahi.
- Hall me 10^18 seats ho sakti hain, to use bana nahi sakte.

> **Note:** Match sirf do seat numbers ke farak se tay hota hai.

## Hal tak pahuncho

### Example 1: fit hone wali row length

2 rows, 6 seats aur 3 sets lo. Rows 123123 aur 123123 hain. Bagal wale kabhi barabar nahi. Aage-peeche ke saare 6 jode milte hain, to jawab 6 hai.

**Kyun ye example?** 6, 3 ka multiple hai, to doosri row phir set 1 se shuru hoti hai.

### Brute force

Grid banao aur har seat ko daayein aur peeche wale se milao. r guna c steps lagte hain, 10^18 tak.

### Optimal

Seats ko baant-ne ke kram me 0, 1, 2, ... number do. Seat x ko set x mod k plus 1 milta hai. Do seats tabhi match karti hain jab k unke numbers ke farak ko bhaag de. Bagal walon ka farak 1 hai, to wo tabhi match karte hain jab k 1 ho, aur aise r · (c - 1) jode hain. Aage-peeche walon ka farak c hai, to wo tabhi jab c, k ka multiple ho, aur aise c · (r - 1) jode hain. Jo hisse lagte hain unhe 64-bit me jodo.

## Code likho

Input padho, `samePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exam-hall-paper-sets-neighbour-run]]

Time complexity O(1) per hall hai aur extra space O(1) hai.

Aam galti: seats ki jagah rows ki ginti check karna, ya k = 1 wala case bhool jaana.

**Dohrane wale labels me sirf do jagahon ki doori matter karti hai.**
