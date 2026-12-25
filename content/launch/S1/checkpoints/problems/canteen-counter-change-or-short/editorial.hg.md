## Samasya

**Har student ke liye change, kami ya exact batao.**

```text
Input   Output
4       CHANGE 15
35 50   SHORT 15
40 25   EXACT
20 20   SHORT 15
15 0
```

Pehla bill 35 hai aur 50 diye, to CHANGE 15. Doosra bill 40 hai aur 25 diye, to SHORT 15.

## Samasya samjho

- `t` students ki ginti hai.
- Har line me pehle bill aur phir paise aate hain.
- Print hone wali rakam hamesha positive hoti hai.

> **Note:** Kram maayne rakhta hai: dono numbers badlo to change kami ban jaata hai.

## Hal tak pahuncho

### Example 1: do jaldi wale customers

Bill aur paise lo 60 aur 100, phir 30 aur 20. Pehle me 100 bada hai, to jawab CHANGE 40. Doosre me 20, 30 se chhota hai, to jawab SHORT 10.

**Kyun ye example?** Isme ghatane ki dono dishayein dikhti hain.

### Brute force

Har student ke liye `m - b` nikalo, phir uske sign se word aur uski absolute value se number chuno. Ye wahi kaam doosre roop me hai.

### Optimal

t padho. t baar dohrao: b aur m padho. m bada ho to CHANGE aur `m - b` print karo. Else if m chhota ho to SHORT aur `b - m`. Warna EXACT. Har jawab turant print ho sakta hai, kyunki koi case doosre par nahi tika.

## Code likho

Input padho, `counterAnswer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canteen-counter-change-or-shor-run]]

Time complexity O(t) hai aur extra space O(1) hai.

Aam galti: rakam barabar hone par CHANGE 0 print karna.

**Loop ke andar ek case hal karo, loop saare hal kar dega.**
