## Samasya

**Wo blocks gino jinke hatne ke baad ek chhota word do ya zyada baar dohraya hua bachta hai.**

```text
Input       Output
abacabcab   3
```

Word length 2: shuru me `ab` aur ant me `ab`, ya `aba` aur aakhri `b`, `abab` dete hain. Word length 3: shuru me kuch nahi, aakhri 6 letters `cabcab` hain. Length 4 se kuch nahi, to 3 cuts.

## Samasya samjho

- Bacha hua hissa length i ki shuruaat aur length j ka ant hai, aur ek khaali ho sakta hai.
- Kam se kam ek oont jaata hai, to i + j ≤ n − 1.
- Jodiyan gini jaati hain, words nahi.

> **Note:** Jawab n²/2 ke paas ho sakta hai, 32 bits se zyada.

## Hal tak pahuncho

### Example 1: chhe baar a

Rest `aaaaaa`, a·6, aa·3 aur aaa·2 hai. m = 2 ke liye +, 3 ke liye + aur 6 ke liye − sign se wo 1 + 1 − 1 = 1 baar ginta hai.

**Kyun ye example?** Ye sabse chhota rest hai jahan sirf primes ke plus signs fail hote hain.

### Brute force

n²/2 blocks hain aur har rest padhna padta hai. Ye 10^14 se bhi zyada steps hain.

### Optimal

k aur m fix karo, size = k·m. Shuruaat period k ko zyada se zyada a = k + front[k] letters tak rakhti hai, ant b = k + back[k] tak. Agar dono hisson me k ya zyada letters hain, to s ke pehle k aur aakhri k letters barabar hone chahiye, k ≤ i ≤ size − k, i ≤ a aur size − i ≤ b. Agar i < k, to word aakhri k letters hai, aur i zyada se zyada unka s ke saath common prefix hai. Case j < k iska mirror hai. Saare k aur m milkar n log n jodiyan hain. Jis rest ka sabse chhota word M baar bola gaya wo M ke har divisor m ke liye aata hai. Saare divisors par mu(m) ka sum M > 1 ke liye 0 hai, to m ≥ 2 par −mu(m) theek 1 deta hai.

## Code likho

Input padho, `countCuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bells-of-the-shortened-caravan-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: bhoolna ki cut pehle ya aakhri word ke andar ho sakta hai.

**Period fix karo, cut ko range banao, aur signs se double counting hatao.**
