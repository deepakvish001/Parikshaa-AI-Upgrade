## Samasya

**Zyada se zyada m events rehearse karne ke liye chuno taaki worst case sabse achha ho.**

```text
Input   Output
4 1 2   11
10 4
9 8
7 1
3 3
```

9 point wala event rehearse karne par judges ke baad 3 bachte hain, plus uske pakke 8.

## Samasya samjho

- Rehearse kiye events disqualify nahi ho sakte.
- Judges tumhari choice dekh kar jawab dete hain, luck nahi.
- m se kam bhi rehearse kar sakte ho.

> **Note:** Tumhari choice badalne par judges ke chune events bhi badalte hain.

## Hal tak pahuncho

### Example 1: judges aage badh jaate hain

Events (10, 1) aur (9, 8), m = 1, k = 1 lo. Pehla rehearse karo: 1 pakka, phir 9 hat-ta hai, total 1. Doosra rehearse karo: 8 pakke, 10 hat-ta hai, total 8.

**Kyun ye example?** Isse dikhta hai ki sabse bada bold hamesha bachane wala nahi hota.

### Brute force

Rehearsed events ka har set try karo. Ye 2 ki power n se badhta hai.

### Optimal

Kuch values me se k sabse badi ka sum, t par sabse chhota `k·t + Σ max(0, v − t)` hai. To pakka score, t par sabse bada `Σ min(bold, t)` (bina rehearsal wale) plus sure points minus `k·t` hai. Fixed t par rehearse karne se `min(bold, t)` ki jagah sure aata hai; fayda tabhi jab `sure > t`, aur wo `sure − t` hai. Aise m sabse bade lo. Sirf t = 0 ya koi bold value chahiye; sorting aur prefix sums se har ek O(log n) me.

## Code likho

Input padho, `safeScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rehearse-or-risk-disqualificat-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sabse badi values rehearse karna, ya greedy se ek ek event chunna.

**"k sabse bade hatao" wala adversary threshold guess karte hi aasaan ho jaata hai.**
