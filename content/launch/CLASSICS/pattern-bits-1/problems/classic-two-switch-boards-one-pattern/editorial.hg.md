## Samasya

**Kam se kam switch toggles batao jinke baad `a OR b`, `c` ke barabar ho jaye.**

```text
Input     Output
1         2
12 2 13
```

Sabse neeche wale bit se padho: pehle lamp ke liye ek switch on karna hai aur doosre lamp ke liye board B ka ek on switch off karna hai. Baaki do lamps pehle se sahi hain.

## Samasya samjho

- `a` aur `b` ka bit `k` lamp `k` ke do switches hain.
- `c` ka bit `k` batata hai ki lamp `k` jalna chahiye ya nahi.
- Ek move `a` ya `b` ka theek ek bit badalta hai.

> **Note:** Ek move kabhi do lamps ko nahi chhoota, isliye ek position ka faisla doosri ki cost nahi badalta.

## Hal tak pahuncho

### Example 1: ek lamp jiske dono switch on hain

`a = 5`, `b = 1`, `c = 6` lo. Position 0: dono switch on hain aur lamp band hona chahiye, to 2 moves. Position 1: dono off hain aur lamp jalna chahiye, to 1 move. Position 2: board A se wo pehle se jal raha hai, to 0 moves. Total 3.

**Kyun ye example?** Isme 2 cost wala case hai, jise log bhool jaate hain.

### Brute force

Har position par do switches ki sirf chaar settings hain. Chaaron try karo, sahi lamp dikhane wali rakho aur sabse kam badlav wali lo. Ye fast hi hai, bas wo kaam karta hai jo ek seedha niyam bacha leta hai.

### Optimal

Ek position dekho. Target bit 1 hai to ek switch ka on hona kaafi hai, isliye 1 tabhi lagta hai jab dono off hon. Target bit 0 hai to dono switch off hone chahiye, isliye har on switch ka ek move. Saari positions jodo. Loop tab tak chalao jab tak `a`, `b` ya `c` me koi bit bacha ho.

## Code likho

Input padho, `minFlips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-two-switch-boards-one-run]]

Time complexity O(number of bits) a case hai aur extra space O(1) hai.

Aam galti: un positions ko ginna jahan `a OR b`, `c` se alag hai. Band hone wale lamp ke dono switch on hon to 2 moves lagte hain, 1 nahi.

**Jab bits ek doosre par asar nahi karte, to ek bit solve karo aur jodo.**
