## Samasya

**Signed integers ke har pair ko sirf bit operations se jodo.**

```text
Input   Output
2       12
5 7     12
9 3
```

5 aur 7 ke liye bina carry ka jod 2 aur carry 10 hai. Phir 8 aur 4, phir 12 aur 0. Carry 0 hai, to jod 12 hai.

## Samasya samjho

- Har line ek alag pair hai.
- Negative number refund hai aur two's complement me rakha jata hai.
- Jod hamesha 32 bit signed integer me aa jata hai.

> **Note:** `a + b` likhne se tests pass ho jate hain par sawaal chhoot jata hai. Jodne wale function me sirf bit operations hone chahiye.

## Hal tak pahuncho

### Example 1: 6 aur 3 jodna

6 matlab 110 aur 3 matlab 011. XOR se 101 yaani 5 milta hai. AND se 010, left shift karke 100 yaani 4. Ab 5 aur 4: XOR 1 deta hai, carry 1000 hai. Phir 1 aur 8: XOR 9 deta hai aur carry 0. Jawab 9 hai.

**Kyun ye example?** Carry do baar aata hai, isse dikhta hai ki ek round kaafi kyon nahi.

### Brute force

32 bits ek ek karke lo aur ek carry bit sambhalo, bilkul kaagaz wale jod ki tarah. Ye sahi hai aur har pair par 32 steps leta hai.

### Optimal

Saari 32 positions ek saath karo. `a ^ b` har position ka jod hai jab carry chhod do. `a & b` wo positions batata hai jahan carry banta hai, aur left shift us carry ko sahi jagah le jata hai. Pair ko in do numbers se badlo; unka total wahi rehta hai. Har round me sabse neeche wala carry upar khisakta hai, to zyada se zyada 32 rounds me carry 0 ho jata hai. 32 bit languages me two's complement se negative numbers apne aap chalte hain. Python ke integers ki width tay nahi hoti, isliye 32 bits par mask karo aur ant me wapas badlo.

## Code likho

Input padho, `addFares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-add-without-plus-sign-run]]

Time complexity O(32) per pair hai aur extra space O(1) hai.

Aam galti: Python me mask bhool jana, jahan negative carry hamesha badhta rehta hai.

**Jod XOR hai, carry ek shift kiya hua AND hai.**
