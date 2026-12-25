## Samasya

**Zyada se zyada k stations ki rides wale safar me height ke farak minus fee ka best total batao.**

```text
Input       Output
5 2         3
5 1 6 4 9
0 6 2 6 1
```

Paanchon stations ke best score 0, -2, 1, -3 aur 3 hain. Station 4 ki fee badi hai, isliye safar use chhod deta hai.

## Samasya samjho

- Safar stations ki wo list hai jo 1 se shuru ho, n par khatam ho aur ek baar me zyada se zyada k aage badhe.
- Har ride height ka farak kamati hai aur jis station par khatam ho uski fee leti hai.
- Station 1 ki fee kabhi nahi deni.

> **Note:** Kamaai ride ke dono siron par depend karti hai, isliye scores ka ek seedha window maximum kaafi nahi.

## Hal tak pahuncho

### Example 1: do candidates, do formulas

Maano do pehle wale stations ka score 10 height 2 par aur score 4 height 20 par hai, aur naye station ki height 15 hai. Pehla 10 + 13 = 23 deta hai. Doosra 4 + 5 = 9. Keys score + height (12 aur 24) aur score − height (8 aur -16) se 24 − 15 = 9 aur 8 + 15 = 23 ka maximum 23 hai.

**Kyun ye example?** Isse dikhta hai ki dono formulas ka maximum lena safe hai: galat sign wali value hamesha asli value se chhoti hoti hai.

### Brute force

Har station ke liye pichhle saare k stations try karo. n = 50000 aur k lagbhag n ho to ye ek billion se zyada steps hain.

### Optimal

Hum maximize kar rahe hain, isliye |h[j] − h[i]| yaani h[j] − h[i] aur h[i] − h[j] me se bada. To best[j] = max(best[i] − h[i]) + h[j] aur max(best[i] + h[i]) − h[j] me se bada, minus f[j]. Dono maximum pichhle k stations par chalte hain. Monotonic deque inhe amortised constant time me rakhta hai.

## Code likho

Input padho, `scenicScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scenic-ropeway-rides-with-boar-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: window ka sabse bade score wala station rakhna aur sirf wahin se ride lena. Bahut alag height wala chhota score jeet sakta hai.

**Maximum ke andar absolute value bas do expressions hain, to do windows lagao.**
