## Samasya

**Line ko L se R orders ke dinon me kaato taaki daily maxima ka jod sabse chhota ho.**

```text
Input         Output
6 2 3         17
4 2 9 8 3 5
```

2 ya 3 orders ke dinon me mota 9 pehle din ke aakhir me aur 8 doosre din me rakhne se 9 + 8 milta hai.

## Samasya samjho

- Din line ke kram me orders lete hain, koi order chhodte nahi.
- Din ka daam uski sabse badi motai hai, jod nahi.
- Kuch n legal sizes ke jod se nahi bante; tab `-1` print karo.

> **Note:** Shuruaaton ki window ka paas wala sira L hai aur door wala R.

## Hal tak pahuncho

### Example 1: dono siron par mota kapda

4 orders 7, 1, 1, 7 lo, din theek 2 ke. Ek hi tareeka hai, 7 + 7 = 14. 1 se 4 orders ke din hon to chaaron ka ek din sirf 7 ka.

**Kyun ye example?** Isse dikhta hai ki orders jodne se chhote bade ke peeche chhup jaate hain, aur limits jawab badal deti hain.

### Brute force

Agle cut ki har jagah try karo. Cuts 2^n ki tarah badhte hain, aur seedha DP bhi lagbhag n times R steps leta hai.

### Optimal

`dp[i]`, j in [i-R, i-L] par `dp[j] + max(a[j+1..i])` ka minimum hai. Aisi positions ka stack rakho jinki values ghatti hain: stack ke har block ke j ka maximum ek hi hai. a[i] top se chhota na ho to pop karke antar us block me jodo. Segment tree me `dp[j] + max` rakho, `j = i - L` hone par naya j daalo, aur window ka minimum lo.

## Code likho

Input padho, `minCharge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-daily-lots-thickest-clo-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: seedhi deque lagana, jaise daam window ke saath bas badhta ho. Best start window me kahin bhi ho sakta hai.

**Naya element maximum badalta hai to poore blocks badalte hain, aur tree block me jod sakta hai.**
