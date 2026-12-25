## Samasya

**Vector se kisi value ya rule se match karne wale har item ko, kram rakhte hue, kaise hatate ho?**

```text
Input   Output
7       2 2 35 25
1 40    1 2 35 25
1 10    bill 10 25
1 40
1 25
2 40
1 8
3 10
```

40 cancel karne ke baad bill 10, 25 hai, total 35. Phir 8 judta hai, aur 10 se neeche ke items hatane par sirf 8 hatta hai. Bill 10, 25 hai.

## Samasya samjho

- Cancel ek theek price ko har jagah se hataata hai.
- Drop `m` se strictly neeche ke prices hataata hai.
- Vector sach mein chhota hona chahiye.

> **Note:** total `int` ki range paar kar sakta hai, isliye program use `long long` mein jodta hai.

## Hal tak pahuncho

### Example 1: pehle remove phir kaatna

3, 7, 3, 9 lo aur 3 cancel karo. `remove` 7 aur phir 9 ko aage laata hai aur teesri place ka iterator deta hai. Aakhri do places mein bacha kachra hai jise use nahi karna, aur size abhi bhi 4 hai. `erase(keep, end)` unhe kaat deta hai aur 7, 9 bachte hain. Do items hate.

**Kyun ye example?** erase ke bina size 4 hi rehta.

### Brute force

Rakhne wale items doosri vector mein daalo aur use bill mein assign karo. Ye sahi hai, par extra memory aur apna loop lagta hai.

### Optimal

Algorithm sirf iterators se kaam karta hai, isliye wo container ka size nahi badal sakta. `remove` aur `remove_if` rakhe elements ko kram rakhte hue aage sarkate hain aur naya logical end lautate hain. Phir member function `erase` poonch mita deta hai. Us iterator se `end()` tak ki doori hi hataye items ki ginti hai. Khali range par `erase` allowed hai, isliye koi special case nahi chahiye.

## Code likho

Input padho, `cancelPrice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * q) hai aur extra space O(1) hai.

Aam galti: erase bhool jaana, ya `partition` lagana jo kram nahi rakhta.

**Remove sarkata hai, erase chhota karta hai.**
