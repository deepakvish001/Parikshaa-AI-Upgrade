## Samasya

**Har cheez dekhne wale sabse kam visit din nikalo, aur aise sets gino.**

```text
Input   Output
3       2 4
1 3
2 5
6 7
```

Cheez 1 aur 2 ke common din 2 aur 3 hain, aur cheez 3 alag din 6 aur 7 par hai. To 2 · 2 = 4 sets.

## Samasya samjho

- Cheez dikhti hai agar koi chuna din uske rehne ke andar ho.
- Hum dino ke sets gin rahe hain, cheez aur din ki jodiyan nahi.
- Nakli din 0 aur end + 1 chain ko band karte hain.

> **Note:** Sets ki ginti modulo 1000000007 hai, visits ki ginti nahi.

## Hal tak pahuncho

### Example 1: aapas me bandhe visits

Stays [1,2], [2,3], [3,4] lo. Do visits chahiye. Sets hain {1,3}, {2,3} aur {2,4}: 3 sets, jabki har visit ke do din ho sakte the.

**Kyun ye example?** Doosre din ka chunav pehle par depend karta hai, to ranges multiply karna galat hai.

### Brute force

Dino ke saare sets size ke kram me try karo. 300000 dino par ye namumkin hai.

### Optimal

Chune set ko left se right padho. Din `y`, `x` ke theek baad tabhi aa sakta hai jab koi cheez poori tarah beech me na ho, to `x` kam se kam `low` ho, yaani `y` se pehle khatam cheezon ki sabse badi shuruaat. Kisi din par khatam hone wale sabse kam visits din badhne par ghat-te nahi. To best pichhle din `low` se shuru hokar tab tak hain jab tak value `fewest[low]` hai: ek hi block. Ek pointer uska ant dhoondhta hai aur prefix sums tareeke jodte hain. `low` aur pointer dono sirf aage badhte hain.

## Code likho

Input padho, `planVisits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lost-property-inspector-fewest-run]]

Time complexity O(n + D), D is the last day hai aur extra space O(D) hai.

Aam galti: har greedy visit ki aazadi ko multiply karna.

**Chune points ki chain gino, aur sirf padosi check karo.**
