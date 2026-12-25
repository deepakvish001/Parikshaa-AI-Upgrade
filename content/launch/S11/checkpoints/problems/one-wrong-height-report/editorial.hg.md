## Samasya

**Wo reports batao jinhe akela hatane par koi takraav na bache.**

```text
Input   Output
4 4     3
1 2 5   1 2 3
2 3 4
1 3 7
3 4 2
```

Reports 1, 2, 3 ki cycle ek taraf 9 aur doosri taraf 7 deti hai. Inme se koi bhi ja sakti hai. Report 4 kisi cycle me nahi, to use hatane se kuch theek nahi hota.

## Samasya samjho

- Heights free hain: sirf differences matter karte hain.
- Takraav wo cycle hai jiske differences ka jod zero nahi.
- Kuch na takraye to saari reports chalti hain.

> **Note:** Har kharab cycle par hona kaafi nahi. Cycles ko is par bhi sehmat hona hai ki wo kitni galat hain.

## Hal tak pahuncho

### Example 1: ek shared report wali do cycles

Marks 1, 2 ek 0 wali report se jude hain, aur do aur raaste wapas aate hain jinke jod 5 aur 6 hain. Shared report hatao to dono raaston ki cycle bachti hai, total 5 − 6, zero nahi. To wo nahi chalti.

**Kyun ye example?** Dono kharab cycles shared report use karti hain, phir bhi uski koi ek value dono ko theek nahi kar sakti.

### Brute force

Har report hatakar dobara search karo: karib m · (n + m) steps, in limits par billions.

### Optimal

Depth first forest banao aur usse heights do. Har doosri report ek mark ko ancestor se jodti hai, aur uska error d minus height difference hai. Non-tree report tabhi chalti hai jab akeli usi me error ho. Mark v ke upar wali tree report hatane se v ka subtree kisi s se khisak sakta hai. Subtree se bahar jaane wali har back report ka error, gehre sire ki taraf se seedha karke, s ke barabar hona chahiye; sahi wali ko s = 0 chahiye. To saari galat reports ek hi s se v ko cover karein, aur koi sahi na kare. Gehre sire par +1, ancestor par −1 aur neeche se upar jod se coverage gino.

## Code likho

Input padho, `suspects` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-wrong-height-report-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: errors ko unki direction theek kiye bina milana.

**Hati hui tree edge sirf ek number free karti hai, uske subtree ka shift.**
