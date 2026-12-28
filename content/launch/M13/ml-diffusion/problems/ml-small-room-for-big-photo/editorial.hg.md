## Samasya

**Alag alag size ki photos ke liye chhota block, har level ke tokens, attention memory aur kitni photos ka batch aayega, ye gino.**

```text
Input                  Output
1                      13 8 43.269231 28 8 256 390
2 8 4 2 2 2 2 100000   64 64 48.000000 1024 256 262144 0
0 1
100 60
512 512
```

100 by 60, `f = 8` ke saath 13 by 8 banta hai. Level 1 par 7 by 4 hai, jise 2 by 2 squares 4 by 2 tokens se dhakte hain, yaani 8. Do heads 2 bytes wale 64 numbers rakhte hain: 256.

## Samasya samjho

- `saved` mein photo ki asli sides lagti hain, padding ke baad wali lambi nahi.
- Har level pichhle level ki round ki hui sides se shuru hota hai.
- Jis level par `blocks[i] = 0` hai, uske tokens jawab mein hain par memory nahi.

> **Note:** Dono sides dugni karne par memory 16 guna ho jaati hai, isliye attention wala pehla level hi aksar sab tay karta hai.

## Hal tak pahuncho

### Example 1: shaadi ki ek photo

20 by 12 ki photo, `f = 4`, `z = 2`, `p = 1`, 1 byte ka ek head, 2 levels par ek ek layer. Block 5 by 3 hai, saved 720 / 30 = 24. Tokens 15, phir 3 guna 2 = 6. Memory 225 + 36 = 261.

**Kyun ye example?** Dono sides odd ho jaati hain, isliye aadha karte waqt upar round karna padta hai.

### Brute force

Photo by photo aur level by level chalo, whole-number division aur remainder ki jaanch ke saath. Ye sahi hai, dheema sirf isliye ki Python hazaaron photos par loop chalata hai.

### Optimal

Saari sides shape `(N, 2)` ke ek array mein rakho. `(a + b - 1) // b` bina float ke upar round karta hai. Har level par dono side counts ka product tokens hai, phir aadha karo. Tokens ke square ka `blocks` ke saath matrix product layers ko jodta hai, aur `heads * size` use bytes banata hai. `room` ko usse whole divide karo to batch milta hai.

## Code likho

Input padho, `photo_room` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N · L) hai aur extra space O(N · L) hai.

Aam galti: Teen jagahon mein se kisi ek par neeche round karna. Sides power of two hon to kuch nahi dikhta; 1000 by 700 ki photo galat size deti hai.

**Har kaat par upar round karo, aur yaad rakho ki attention tokens ke square ka daam leti hai.**
