## Samasya

**Dono racks se ek ek rail ke saare pairs me k-va sabse bada gcd batao.**

```text
Input   Output
2 2 2   4
6 4     2
3 8
1 3
```

Cuts kram me 4, 3, 2, 1 hain, to k = 1 par 4 aur k = 3 par 2.

## Samasya samjho

- Har pair gina jaata hai, chahe lambai repeat ho.
- Cut dono lambaiyon ka gcd hai.
- Unhi racks par kai queries hain.

> **Note:** Pairs 2.5 billion tak ho sakte hain, to ginti 64 bit me rakho.

## Hal tak pahuncho

### Example 1: barabar rails wale racks

A = 6, 6 aur B = 4 lo. Dono pairs ka gcd 2 hai. To k = 1 aur k = 2 dono par 2.

**Kyun ye example?** Repeat hui lambaiyon ko alag pairs ginna zaroori hai.

### Brute force

Saare n · m gcds nikaal kar sort karo. Ye 2.5 billion values hain, bahut zyada.

### Optimal

Gino ki har rack ki kitni rails `d` se divisible hain. Unka product un pairs ki ginti hai jinka gcd `d` ka multiple hai. `d` ko bade se chhote chalao aur `2d`, `3d` waghera ki exact ginti ghatao; jo bacha wo `d` ki exact ginti hai. Kam se kam `d` gcd wale pairs ka running total rakho. `k` ka jawab sabse bada `d` hai jiska total kam se kam `k` ho, binary search se.

## Code likho

Input padho, `kthLargest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-kth-largest-gcd-two-rack-run]]

Time complexity O(V log V + q log V) hai aur extra space O(V) hai.

Aam galti: dono ginti ko 32 bit integers me multiply karna.

**Pehle "d ka multiple" gino, phir bade multiples hatao to "theek d" milta hai.**
