## Samasya

**Batao coach kitne moves karta hai aur ant me kaunse cards hain.**

```text
Input        Output
5            3
2 2 -3 1 5   1 1 0 2 3
```

Prefix sums 2, 4, 1, 2, 7 hain. Pehla 2, 1 se pehle khada hai, aur 4, 1 aur doosre 2 se pehle, to 3 galat jodiyan aur 3 moves hain. Sorted anant list ..., 0, 1, 2, 2, 4, 7, 8, ... se cards 1, 1, 0, 2, 3 milte hain.

## Samasya samjho

- Bachche ghere me hain, to bachcha 1 aur bachcha `n` padosi hain.
- Aakhri cards kabhi negative nahi hote, aur unka jod shuru ke jod jaisa hai.
- Moves ki ginti 10^17 se upar ja sakti hai, isliye 64-bit numbers lo.

> **Note:** Cards ka jod kabhi nahi badalta, kyunki move padosiyon me `2v` jodta hai aur bachche se `2v` leta hai.

## Hal tak pahuncho

### Example 1: ek bada udhaar

Cards -3, 2, 2 lo. Prefix sums -3, -1, 1 hain aur S = 1. Values -3 aur -1 ka fark 2 hai, par -3 pehle khada hai: 2 - 1 = 1 galat jodi. -1 aur 1 ka bhi yahi haal hai. Values -3 aur 1 se 4 - 1 = 3 milte hain. Coach 5 moves karta hai. Saare remainders 0 hain, to anant sorted list me har value teen baar hai.

**Kyun ye example?** Jo jodiyan ek chakkar me sahi dikhti hain, wo agle chakkar ki values ke saath galat hoti hain.

### Brute force

Moves khelo. 10^4 tak ke numbers aur 10^5 bachchon ke saath 10^17 se zyada moves ho sakte hain.

### Optimal

Bachche i par move, prefix sums P_{i-1} aur P_i ko swap karta hai. Bachcha 1 bhi chalta hai agar hum ghoomte rahein: P_{j+n} = P_j + S. Negative card ka matlab hai ki badi value theek chhoti value se pehle khadi hai, to har move har chakkar ki theek ek galat jodi hataata hai. Values B > b ke liye ceil((B - b) / S) galat jodiyan hain, aur b pehle khada ho to ek kam. P = qS + r likhne par ye q ka fark hai, plus 1 agar B ka r bada hai. Sorting aur Fenwick tree se ise jodo. Sorted list balance rakhti hai: jagah j ki value, j plus saare q ke jod se milti hai.

## Code likho

Input padho, `lastCircle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:circle-of-debts-final-look-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: aakhri list ko bina shift ke sabse chhote remainder se shuru karna.

**Aisa jod ya fark dhoondho jisme ajeeb move sirf ek swap ho.**
