## Samasya

**n-va sabse chhota number lautao jiske saare prime factors di gayi list se hon.**

```text
Input   Output
8 3     9
2 3 7
```

Primes 2, 3 aur 7 ke saath list 1, 2, 3, 4, 6, 7, 8, 9 se shuru hoti hai. Aathvi entry 9 hai.

## Samasya samjho

- `1` ka koi prime factor hi nahi, isliye wo pehla lucky number hai.
- Har number ek hi baar gina jaata hai, chahe wo kai tareeko se ban sake.
- Primes ki list me 2 ka hona zaroori nahi.

> **Note:** Jawab 31 bits me aa jaata hai, par jo product abhi liya nahi gaya wo bada ho sakta hai.

## Hal tak pahuncho

### Example 1: do primes aur ek repeat

Primes 2 aur 5 lo. 1 se shuru karo. Intezaar me 2 aur 5 hain, to 2 lo. Ab 4 aur 5 hain, to 4 lo. Phir 5, phir 8, phir 10. 10, 2 guna 5 se bhi aur 5 guna 2 se bhi aata hai, aur use ek hi baar likhna hai.

**Kyun ye example?** Isse dikhta hai ki do primes ek hi waqt par ek hi number de sakte hain.

### Brute force

Har integer ko primes se divide karke test karo. Jawab karodon me ho sakta hai, to zyada mehnat un numbers par jaati hai jo lucky hain hi nahi.

### Optimal

1 se bada har lucky number ek prime guna pehle wala lucky number hai. To har prime products ki ek sorted stream banata hai. Har prime ki ek position rakho aur har baar sabse chhota product lo. Us product ko dene wale saare primes aage badhao. Heap sabse chhota jaldi dhoondta hai. Interviewer phir pooch sakta hai ki bina compare kiye duplicates kaise rokoge.

## Code likho

Input padho, `nthJersey` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-lucky-jersey-numbers-n-run]]

Time complexity O(n · k) hai aur extra space O(n + k) hai.

Aam galti: barabari par sirf ek prime aage badhana, jisse ek number do baar likha jaata hai, ya products ko 32 bits me rakhna.

**Sorted streams merge karo aur har value ek baar likho.**
