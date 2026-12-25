## Samasya

**Keys ke wo blocks gino jo XOR se do codes me se theek ek bana sakte hain.**

```text
Input     Output
4 3 5     3
4 1 2 8
```

Keys 4, 1, 2, 8 aur codes 3 aur 5 me blocks 1..2, 2..3 aur 2..4 sirf ek code banate hain.

## Samasya samjho

- Block apni keys ka koi bhi non-empty subset le sakta hai.
- Usi right end wala lamba block chhote block ka har kaam kar sakta hai.
- Code 0 ke liye aisi keys chahiye jo ek doosre ko kaat dein.

> **Note:** Dono codes ek jaise chalte hain, sivaay 0 ke, jise reduce karne ko kuch nahi hota.

## Hal tak pahuncho

### Example 1: dohraayi hui keys

Keys 1, 2, 1 aur code 2. Right end 3 par basis me position 3 se 1 aur position 2 se 2 hai. Code 2 sirf position 2 use karta hai, to 1 ya 2 se shuru hone wale blocks chalte hain.

**Kyun ye example?** 1 ki nayi copy purani ko hata deti hai, jisse left ends jitne ho sake bade rehte hain.

### Brute force

Har left end se shuru karke badhao. 80000 clerks me 3.2 billion blocks hain.

### Optimal

Right end ke liye har bit slot me sabse naya vector rakho: naya aaye to use rakho aur purane ko neeche bhejo. Tab code l..r se banta hai agar reduce karne me sirf l ya uske baad wali positions lagein. To sabse bada l sabse chhoti use hui position hai. Code 0 ke liye jo vector reduce hokar khatam ho jaaye wo ek cancel group batata hai, aur uski position us group ki shuruaat hai; maximum rakho. Theek ek box wale blocks dono left ends ka farak hain.

## Code likho

Input padho, `oneBoxBlocks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exactly-one-ballot-box-opens-run]]

Time complexity O(30 · n) hai aur extra space O(30) hai.

Aam galti: code 0 ko hamesha possible maanna, ya slot me pehla vector hi rakhna.

**Naye vectors ko pasand karne wala basis har suffix ka jawab ek saath deta hai.**
