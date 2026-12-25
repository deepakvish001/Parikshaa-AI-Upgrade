## Samasya

**Wheels par dikhe sabse bade number ki expected value nikalo.**

```text
Input   Output
2       249561093
2 1 6
2 3 4
```

Wheels 1 ya 6, aur 3 ya 4 dikhate hain. Maximum 3, 4, 6 ya 6 hai, aur average 19/4 hai.

## Samasya samjho

- Wheels independent hain.
- Sectors equally likely hain, to repeat number zyada likely hai.
- Prize wahi number ho sakta hai jo kisi sector par hai.

> **Note:** "Zyada se zyada v" aasaan hai kyunki har wheel ko ise akele maanna hota hai.

## Hal tak pahuncho

### Example 1: do chhote wheels

Wheels {2, 5} aur {3, 3}. 2 tak ka chance 1/2 · 0 = 0. 3 tak 1/2 · 1 = 1/2. 5 tak 1. Jawab 3 · 1/2 + 5 · 1/2 = 4.

**Kyun ye example?** Isme ek wheel chhoti values ke liye chance ko zero rakhta hai.

### Brute force

Sectors ke saare combinations try karo. Unki ginti saare m_i ka product hai, bahut badi.

### Optimal

P(max ≤ v) har wheel ke (v tak wale sectors) / m_i ka product hai. Saare sectors ko number se sort karo. Ek sector aane par ek hi factor badalta hai: naye count se multiply karo aur modular inverse se purane se divide karo. Jin wheels ka koi sector nahi aaya unhe alag gino, kyunki zero se divide nahi ho sakta. Har step ke baad v times chance ka badlaav jodo.

## Code likho

Input padho, `biggestPrize` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:biggest-number-from-many-wheel-run]]

Time complexity O(S log S), S is the number of sectors hai aur extra space O(S) hai.

Aam galti: zero factor se divide karna, ya bhool jaana ki khaali wheels chance ko zero rakhte hain.

**Maximum ke liye "v tak" wale chances multiply karo aur v ko upar sweep karo.**
