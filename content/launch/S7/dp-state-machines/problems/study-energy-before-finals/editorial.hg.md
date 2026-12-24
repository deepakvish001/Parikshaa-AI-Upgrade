## Samasya

**Jab padhai energy leti hai aur aaram lautata hai, tab sabse zyada marks nikalo.**

```text
Input     Output
4 2       20
5 6 7 8
```

Din 1, 3, 4 padhne aur din 2 aaram se 20 marks milte hain, aur energy 0 se neeche nahi jaati.

## Samasya samjho

- `cap` sabse zyada energy hai.
- Padhai 1 leti hai aur aaram 2 jodta hai.
- Marks sirf padhai wale din se milte hain.

> **Note:** Aaj raat same energy wale do plans ka bhavishya same hai, isliye sirf zyada marks wala matter karta hai.

## Hal tak pahuncho

### Example 1: aaram kahan rakhein

Cap 2 aur marks 9, 9, 1, 9, 9, 9 ho to wo din 1 aur 2 padhkar energy 0 par hai. Din 3 par aaram se sirf 1 mark jaata hai aur din 4, 5 ke liye 2 energy lautti hai.

**Kyun ye example?** Isse dikhta hai ki aaram kamzor din par aana chahiye, jo greedy plan pehle nahi dekh sakta.

### Brute force

Har din padhai ya aaram aazmao. 2 ki power n plans hain, 50000 dinon ke liye bahut zyada.

### Optimal

`dp[e]` rakho, energy `e` ke saath best marks. `dp[cap]` ko 0 se shuru karo. Har din har possible level se ya to aaram karke `min(cap, e+2)` par jao, ya `e` kam se kam 1 ho to padhkar `e-1` par jao aur `gain[i]` jodo. Jawab bachi values me sabse badi hai. Har din sirf 11 levels.

## Code likho

Input padho, `bestMarks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:study-energy-before-finals-run]]

Time complexity O(n · cap) hai aur extra space O(cap) hai.

Aam galti: aaram par energy ko `cap` se upar jaane dena.

**Upar neeche hone wala chhota resource ek state hota hai.**
