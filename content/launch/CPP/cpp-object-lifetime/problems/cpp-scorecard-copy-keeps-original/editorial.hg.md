## Samasya

**Card ki aisi copy kaise banayein jise badalne se original na chhue?**

```text
Input        Output
1 4          22 12 2
3 4 6 2      2 2
try 1 2 10   13
dup 1        12 12 3
edit 2 1 1
try 1 1 0
```

Card ka total 12 hai. `try` copy mein 10 jodta hai, to 22 aur 12, aur function mein doosra array hota hai. `dup` copy rakhta hai, use edit karne par 13 aata hai jabki card 1 12 rehta hai.

## Samasya samjho

- Value se pass karna aur `new ScoreCard(*card)` dono copy constructor chalate hain.
- `sheets` arrays ginta hai, isliye array rakhne wala har object ek baar gina jaata hai.

> **Note:** `tryOut` ke andar call se pehle ke mukable ek array zyada hota hai.

## Hal tak pahuncho

### Example 1: pehle original jaata hai

3 aur 4 ka card copy hota hai, phir bin. Copy ka total ab bhi 7 hai, kyunki uske paas apna array hai.

**Kyun ye example?** shared array original ke saath free ho gaya hota.

### Brute force

Lists rakho aur har use par haath se copy karo. Sahi hai, par tab class har caller ke yaad rakhne par tiki hai.

### Optimal

Copy constructor mein `overs` lo, `new int[overs]` banao, values ek ek copy karo aur `sheets` mein 1 jodo. Destructor mein array `delete[]` karo aur 1 ghataao. Phir har copy, kaise bhi bani ho, alag hoti hai.

## Code likho

Ek `ScoreCard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((q + n) * k) hai aur extra space O((q + n) * k) hai.

Aam galti: sirf pointer copy karna, ya copy ka array ginna bhool jaana.

**Array tumhara hai to copy aur free dono ka tareeka bhi likho.**
