## Samasya

**Kaunsa callable object apni aakhri `k` readings ka spread batata hai?**

```text
Input   Output
1 5     0
2       5
1 1 4   2
1 1 9   0
1 1 7   4
1 1 7   4
2 1
```

`k = 2` ke saath windows {4}, {4, 9}, {9, 7} aur {7, 7} hain, to `0`, `5`, `2`, `0` milte hain. Ginti aur total dono `4` hain.

## Samasya samjho

- `meter(x)` meter ko badalta hai; `meter()` sirf padhta hai, isliye wo `const` hai.
- Copy kiya hua meter aur uska source uske baad apne apne raaste chalte hain.

> **Note:** do `int` values ka fark `2 * 10^9` tak ho sakta hai, isliye `long long` mein nikalo.

## Hal tak pahuncho

### Example 1: teen ki chhoti window

`k = 3` aur readings `5`, `1`, `4`, `2` lo. `5` ke baad spread `0` hai. `1` ke baad `4`. `4` ke baad window {5, 1, 4} hai, abhi bhi `4`. Jab `2` aata hai, `5` teen jagah purana hai aur nikal jaata hai; {1, 4, 2} ka spread `3` hai.

**Kyun ye example?** jawab badhne ke saath ghat bhi sakta hai, kyunki purani readings nikalti hain.

### Brute force

Aakhri `k` readings deque mein rakho aur har call par dono sire dhoondho. `k = 80000` aur `80000` calls par ye lagbhag `3 * 10^9` steps hain.

### Optimal

`operator()` ko do baar overload karo: ek argument ke saath reading lene ko, bina argument ke ginti batane ko. Andar sabse badi ke candidates ki deque girti values ke saath rakho, aur sabse chhoti ki badhti values ke saath. Nayi reading peeche se un candidates ko hataati hai jinhe wo haraati hai, khud judti hai, aur aage wala bahut purana ho to nikalta hai. Har reading ek baar aati aur ek baar jaati hai, to call average constant time leti hai. Sab members mein hai, isliye default copy ek alag independent meter deti hai.

## Code likho

Ek `SpreadMeter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(m * k) hai.

Aam galti: deques ko `static` rakhna, jisse har meter ek hi history share karta hai.

**Function object apni private memory wala function hai.**
