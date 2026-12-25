## Samasya

**Desk tak ek random safar ka expected time nikaalo, jab 2000 stations me se har ek ke sirf do outlets hain.**

```text
Input       Output
2           332748123
2 2 1 0 1
4 1 1 0 1
```

Do equations e1 = 2 + e2/2 aur e2 = 4 + e1/2 se 16/3 milta hai.

## Samasya samjho

- Time station par nirbhar hai, pipe par nahi.
- Tube ek station par kai baar wapas aa sakta hai.
- Jawab prime ke modulo fraction hai, to rounding wale tareeke kaam nahi aate.

> **Note:** Equations sparse hain: har ek me teen unknowns. Elimination ise jaldi bigaad deta hai.

## Hal tak pahuncho

### Example 1: ek station, t = 3, rukne ka chance 2/3

Values 3, 2, 4/3, ... hain, rule s[m] = 2/3 · s[m-1]. To Q(z) = 1 - 2z/3 aur N(z) = 3. Sum 3 / (1/3) = 9 hai.

**Kyun ye example?** Infinite sum ek value aur ek rule se milta hai, bina kisi limit ke.

### Brute force

2000 equations par Gauss elimination me billions steps lagte hain, kyunki khaali jagahein bhar jaati hain.

### Optimal

s[m] un expected seconds ko maano jo m moves ke baad wali jagah par lagte hain; desk 0 ginta hai. 2n - 1 tak ki har value O(n) me milti hai, do outlets se hokar. List zyada se zyada order n ka linear rule maanti hai, kyunki wo ek n × n matrix ki powers se aati hai. Berlekamp-Massey 2n values se sabse chhota rule dhoondhta hai. Q(z) = 1 - c1·z - c2·z² - ... lo, to product s · Q ek polynomial N hai jiski degree order se kam hai. Saare s[m] ka sum N(1) / Q(1) hai.

## Code likho

Input padho, `expectedSeconds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lost-tube-in-the-air-pipes-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: pehli values ke sum ko Q(1) se divide karna. Product s · Q ke shuru ke terms ko rule se kaatna padta hai.

**Linear rule wali list ka infinite sum ek division hai.**
