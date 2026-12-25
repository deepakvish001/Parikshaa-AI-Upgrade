## Samasya

**Do kaafi alag tests bhejo jo sabse zyada entries todein.**

```text
Input   Output
4 8 3   4
0 4
1 4
4 1
2 2
```

2 aur 5 islands wale tests chaaron entries todte hain.

## Samasya samjho

- Entry x = `a + 1` se `S − b − 1` tak fail karti hai.
- Range khaali ho sakti hai.
- Dono tests fail karne wali entry ek baar ginti hai.

> **Note:** Sabse achha akela test best jodi me ho, ye zaroori nahi.

## Hal tak pahuncho

### Example 1: lalchane wala beech

Ranges 1..2, 1..2, 4..5, 4..5 aur teen ranges 2..4 lo jinme point 3 hai. Test 3 akela 3 todta hai, par tests 2 aur 4 saari 7 todte hain.

**Kyun ye example?** Isse dikhta hai ki pehla test greedy se chunna kyun fail hota hai.

### Brute force

Tests ki har jodi try karke gino. S = 100000 par arbon jodiyaan hain.

### Optimal

Har entry x ki ek range hai. cover(x) us x par ranges ki ginti hai. Bade test r ke liye chhota test l, cover(l) minus dono ko rakhne wali ranges kamata hai. r wali range l ko tabhi rakhti hai jab wo l par ya usse pehle shuru ho. To r jab s se shuru hone wali range me aaye, saare l ≥ s se 1 ghatao, aur bahar nikalne par wapas jodo. Segment tree l ≤ r − G ka maximum deta hai.

## Code likho

Input padho, `mostBroken` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-stress-tests-far-apart-run]]

Time complexity O((n + S) log S) hai aur extra space O(S + n) hai.

Aam galti: shared entries hataye bina cover(l) aur cover(r) jodna.

**Do choices me se ek ko sweep se fix karo aur doosri ki value update karte raho.**
