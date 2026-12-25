## Samasya

**Har order ke liye tree path ki saari ghantiyon ka wazan barabar karne ka sabse sasta tareeka nikalo.**

```text
Input     Output
4 2       12
5 9 2 8   0
1 1 2
4 3 1 3
2 2 5 5
```

Sample 1 ki pehli line ke wazan 8, 9, 5, 2 hain aur ghisna jodne se teen guna mehenga hai, to T = 8 aur kharch 12. Doosri line me ek ghanti hai, to kharch 0.

## Samasya samjho

- Har order asli wazano se shuru hota hai.
- Jodne aur ghisne ke daam alag hain.
- Path me wo mould bhi aata hai jahan dono taraf milti hain.

> **Note:** Sirf kharch poocha hai, to kai T chalein to koi bhi le lo.

## Hal tak pahuncho

### Example 1: chhoti line, alag daam

Wazan 2, 6, 10 lo, a = 1 aur b = 3. Rank ceil(3·3/4) = 3 hai, to T = 10: 8 + 4 jodne ka kharch 12. T = 6 par jodne ka 4 aur ghisne ka 12, total 16.

**Kyun ye example?** Isse dikhta hai ki daam alag hon to sabse achha T beech wala wazan nahi hota.

### Brute force

Path ke wazan jama karo aur har ek ko T maan kar dekho. 20000 ghantiyon ka path aur 20000 orders hon to ye bahut slow hai.

### Optimal

T ko ek badhane par T ya usse kam wali har ghanti par a lagta hai aur upar wali har ghanti par b bachta hai. Jab T tak ki ghantiyan m·b/(a+b) ho jayen to badhana band, yani T wahi rank hai. Root paths ke persistent count-aur-sum trees ek hi walk me rank, aur usse neeche ki ginti aur sum dete hain.

## Code likho

Input padho, `recastCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:temple-bells-mould-line-same-w-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: Beech wala wazan lena, ya milne wale mould ko do baar ya bilkul na ginna.

**Do alag daam hon to median ek weighted rank ban jata hai.**
