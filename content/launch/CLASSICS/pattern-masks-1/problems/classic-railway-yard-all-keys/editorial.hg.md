## Samasya

**Kam se kam steps batao jinke baad Pintu ke paas yard ki har chaabi ho, ya `-1`.**

```text
Input     Output
1 7       6
@.a.A.b
```

Wo right chalta hai, `a` uthata hai, use gate `A` par lagata hai aur 6 steps me `b` tak pahunchta hai.

## Samasya samjho

- Jab tak Pintu ke paas uski chaabi nahi, gate deewar jaisa hai.
- Chaabi uthane ka alag step nahi lagta.
- Chaabiyan zyada se zyada 6 hain, to jeb 64 masks me se ek hai.

> **Note:** Pintu baad me zyada chaabiyon ke saath usi cell par lautta hai, to wahan se naye kaam kar sakta hai.

## Hal tak pahuncho

### Example 1: start ke peeche wali chaabi

Row `a@.A` lo. Pintu left jaata hai aur 1 step me `a` uske paas hai. Gate ki zaroorat nahi. Ab `b.@Aa` lo. Wo `a` ke liye right jaana chahta hai, par beech me gate `A` hai. `a` khud `A` ke us paar hai, to jawab `-1` hai.

**Kyun ye example?** Isse dikhta hai ki gate usi chaabi ko band kar sakta hai jo use kholti hai.

### Brute force

Chaabiyon ka har order try karo aur unke beech BFS se chalo. 6 chaabiyon par 720 order aur har ek me kai BFS, sahi par bekaar kaam.

### Optimal

`(cell, keys)` states par ek hi BFS chalao. Chaabi par jaane se uska bit set hota hai. Gate par tabhi jaa sakte ho jab bit set ho. Visited states ko mark karo, cells ko nahi. Saare bits wali pehli state jawab deti hai, kyunki BFS doori ke order me states dekhta hai. States zyada se zyada `80 * 80 * 64` hain.

## Code likho

Input padho, `fewestSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-railway-yard-all-keys-run]]

Time complexity O(r · c · 2^k) hai aur extra space O(r · c · 2^k) hai.

Aam galti: sirf cell ko visited mark karna, jisse chaabi lekar wapas chalna band ho jaata hai.

**Jo tumhare paas hai wo badal de ki tum kya kar sakte ho, to use BFS state me daalo.**
