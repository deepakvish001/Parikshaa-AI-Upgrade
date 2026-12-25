## Samasya

**Har K ke liye wo raga programmes gino jinme theek K padosi jodiyon me ek hi raga hai.**

```text
Input   Output
3       6 6 0 0
2 1 1
```

Sizes 2, 1, 1 par 4!/2 = 12 programmes hain. 6 me dono same gaane saath hain, to dono gintiyaan 6 hain.

## Samasya samjho

- Ek raga ke gaane programme me ek jaise dikhte hain.
- Output me K = 0 se n−1 tak `n` gintiyaan hain.
- x barabar ragon ki ek qataar me x−1 repeats hain.

> **Note:** Padosiyon ko alag rakhne par majboor karna mushkil hai; sab kuch allow karke baad me sudhaarna aasaan hai.

## Hal tak pahuncho

### Example 1: do raga, do-do gaane

Sizes 2 aur 2 lo. j repeats chipkane par 4 − j blocks bachte hain. j = 0 par 6 orders, j = 1 par 6, j = 2 par 2. K repeats wala programme level j par C(K, j) baar aata hai. To theek 2 repeats: 2 (AABB, BBAA). Theek 1: 6 − 2·2 = 2. Theek 0: 6 − 2 − 2 = 2.

**Kyun ye example?** Isse zyada ginti dikhti hai aur use upar se chheelne ka tarika.

### Brute force

Saare programmes gaana dar gaana banao. Ye sirf bahut chhote n par chalta hai.

### Optimal

Ek raga ke c gaano ko C(c−1, b−1) tarah se b blocks me kaato. Har raga ke b_i blocks aur kul B blocks hon to khule orders B! / (b_1! · b_2! · ...) hain. To saare ragon ke wo polynomials multiply karo jinme x^b par C(c−1, b−1) / b! hai, phir x^B ke coefficient ko B! se multiply karo. Ragon ko lagbhag barabar gaano wale do hisson me baanto, taaki recursion ka har level O(n log n) le. Ye ginti G[n−B] un pairs (programme, usme n−B repeats ka set) ki hai, to G[j] = Σ C(K, j) · E[K]. Ulta karne par E[K] = Σ (−1)^(j−K) · C(j, K) · G[j]. C(j, K) ko factorials me todne se ye ek correlation ban jaata hai.

## Code likho

Input padho, `neighbourCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:concert-order-same-raga-neighb-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: G[j] ko hi jawab samajhna. Wo ek programme ko uske j repeats ke har chunaav ke liye ginta hai.

**"Kam se kam ye jode chipke hain" gino, phir binomials se ulta karo; dono kadam polynomial products hain.**
