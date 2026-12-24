## Samasya

**Line ko zyada se zyada k blocks me kaato, har block me m tak customers, aur sabse slow counter ko jitna ho sake tez banao.**

```text
Input       Output
5 3 2       8
4 2 7 3 5
```

Limit 8 par blocks (4 2), (7), (3 5) hain, yaani 3 counters. 7 par chautha counter chahiye, to jawab 8 hai.

## Samasya samjho

- Counter sirf padosi customers leta hai.
- Dono limits lagti hain: time aur logon ki ginti.
- Jawab `-1` sirf tab hai jab `k · m < n`.

> **Note:** `k` se kam counters bhi chalte hain, isliye check `used <= k` hai.

## Hal tak pahuncho

### Example 1: beech me ek bhaari customer

Times `2 2 9 2 2`, `k = 3`, `m = 2`. Limit 9 par (2 2), (9), (2 2): teen counters. Limit 8, 9 se chhoti hai, to jawab 9.

**Kyun ye example?** Ek akela customer jawab ka floor tay karta hai, isliye search sabse bade time se shuru hoti hai.

### Brute force

Customers aur counters ki table jo har aakhri block try kare, sahi jawab deti hai par 100000 customers ke liye bahut mehngi hai. Pehle chhote tests isse nikaalo.

### Optimal

Agar limit `X` chalti hai to har badi limit bhi chalegi. `X` ko binary search karo. Har limit ke liye line par ek baar chalo: agla customer time `X` se upar le jaaye ya counter par `m` log ho chuke hon to naya counter kholo.

## Code likho

Input padho, `finishTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sale-counter-line-split-run]]

Time complexity O(n log S), S is the sum of all t hai aur extra space O(1) extra hai.

Aam galti: time limit dekhna par cap `m` bhoolna, ya sum `int` me rakhna.

**"Sabse badi value ko sabse chhota karo" ho to value search karo aur greedy se jaancho.**
