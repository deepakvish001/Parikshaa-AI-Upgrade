## Samasya

**Har session ke baad ab tak ka k-va sabse bada page number print karo.**

```text
Input               Output
3 6                 -1
40 10 30 20 50 30   -1
                    10
                    20
                    30
                    30
```

Pehle do jawab -1 hain kyunki teen sessions chahiye. Phir teesra best 10, 20, 30, 30 hota hai.

## Samasya samjho

- Barabar values alag gini jaati hain.
- Line sirf wahi rehti hai ya upar jaati hai.
- `k` se kam sessions par `-1`.

> **Note:** Best k se bahar hui value wapas nahi aati.

## Hal tak pahuncho

### Example 1: best do

k = 2 aur pages 4, 9, 7 hain. 4 ke baad -1. 9 ke baad line 4. 7 ke baad best do 9 aur 7 hain, to 4 nikalta hai aur line 7.

**Kyun ye example?** Ek nayi beech wali value purani line ko bahar karti hai.

### Brute force

Har session ke baad sab sort karo. 100000 sessions par ye arabon kaam dohrata hai.

### Optimal

Sirf k sabse badi values ka matlab hai, aur poocha gaya unme sabse chhota hai. Min-heap use top par deta hai. Nayi value push karo aur k se zyada hon to pop. Heap me k values hote hi top jawab hai.

## Code likho

Ek `PrizeLine` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:reading-app-kth-best-score-run]]

Time complexity O(log k) per session hai aur extra space O(k) hai.

Aam galti: size k ka max-heap lagana, jo galat sira hatata hai.

**k-va sabse bada chahiye to k values rakho aur sabse chhoti dekho.**
