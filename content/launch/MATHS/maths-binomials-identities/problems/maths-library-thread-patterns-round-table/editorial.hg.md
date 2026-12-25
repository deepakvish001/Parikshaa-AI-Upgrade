## Samasya

**2n kursiyon ke non-crossing pairings gino, jahan table ghumane se same pattern banta hai.**

```text
Input   Output
2       2
3 2     1
```

n = 3 ke 5 tareeke 2 patterns bante hain: teen ek doosre ke turns aur do ek doosre ke turns.

## Samasya samjho

- Dhaage kabhi cross nahi karte, aur har kursi ek baar use hoti hai.
- Turns se tareeke barabar hote hain, mirrors se nahi.
- Jawab modulo 1000000007.

> **Note:** Bina ghumaye ginti Catalan number hai.

## Hal tak pahuncho

### Example 1: aath kursiyan

n = 4 lo. Turns ke orders 1, 2, 4, 8 hain. Order 1 poore 14 rakhta hai. Order 2 C(4, 2) = 6. Order 4, 4 ko baantta hai, to C(2, 1) = 2, aur φ(4) = 2 turns. Order 8, 4 ko nahi baantta: 0. Total 14 + 6 + 4 = 24, 8 se baanta to 3.

**Kyun ye example?** Odd n chhodkar rule ki har shaakh isme aati hai.

### Brute force

Saare Catalan(n) tareeke banao aur unke turns milao. Catalan lagbhag 4^n jaisa badhta hai, to sirf chhote n chalte hain.

### Optimal

Burnside: jawab 2n turns ke fixed tareekon ka average hai. Order d wala turn aisi picture fix karta hai jo d baar dohrati hai. d = 2 par beech me ek diameter ho sakta hai, jisse C(n, n//2) milta hai. d ≥ 3 par dhaage d barabar blocks me aate hain, d | n chahiye aur C(2n/d, n/d) milta hai. d | 2n par φ(d) guna fixed count jodo.

## Code likho

Input padho, `threadPatterns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-library-thread-patterns-run]]

Time complexity O(N + t · (√N + τ(2N))), N is the largest n hai aur extra space O(N) hai.

Aam galti: half turn ko baaki turns jaisa maanna aur diameter wala case kho dena.

**Har turn kya bachata hai gino, φ se tolo, average lo.**
