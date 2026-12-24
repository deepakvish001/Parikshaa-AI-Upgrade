## Samasya

**Har delivery ke baad aakhri k delivery times ka average print karo, neeche round karke.**

```text
Input          Output
3 5            10
10 20 31 6 2   15
               20
               19
               13
```

Pehle teen jawab ab tak ke saare times lete hain. Chautha 10 ko chhodkar 20, 31 aur 6 ka average hai. Paanchva 20 ko bhi chhodta hai.

## Samasya samjho

- Sirf aakhri `k` times gine jaate hain.
- `k` deliveries se pehle ab tak ki ginti se divide karo.
- Window ka total `10^14` tak ja sakta hai.

> **Note:** Positive numbers ko neeche round karna seedha integer division hai.

## Hal tak pahuncho

### Example 1: do ki window

k = 2 aur times 4, 8, 2 hain. 4 ke baad average 4. 8 ke baad total 12 aur average 6. 2 ke baad 4 nikalta hai, total 10 aur average 5.

**Kyun ye example?** Teesre step me ek value aati hai aur ek saath hi ek jaati hai.

### Brute force

Har delivery ke baad aakhri k times dobara jodo. k = 50000 aur 100000 deliveries par ye arabon additions hain.

### Optimal

Nayi window purani se zyada se zyada do values me alag hai. Queue aur total rakho. Naya time push karke jodo. Queue me `k` se zyada hon to sabse purana nikaal kar ghatao. Total ko queue size se divide karo.

## Code likho

Ek `RecentAverage` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rider-recent-delivery-average-run]]

Time complexity O(1) per delivery hai aur extra space O(k) hai.

Aam galti: total ko 32-bit integer me rakhna.

**Window ke average ko sirf uska total aur bahar jaane wali value chahiye.**
