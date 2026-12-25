## Samasya

**Har wo code dhoondho jiski prime p ke modulo me dono powers dono stamps ke barabar hon.**

```text
Input         Output
13 4 6 3 12   2
              2 11
```

13 ke modulo me chauthi power 3 wale codes 2, 3, 10 aur 11 hain, aur unme 2 aur 11 ki chhathi power 12 bhi hai.

## Samasya samjho

- Code 0 se `p - 1` tak hai.
- Ek hi code par dono stamps milne chahiye.
- Akela ek stamp lagbhag `p` codes de sakta hai, par dono milkar zyada se zyada 50000.

> **Note:** Ek stamp ke saare roots banakar doosre se chhaantna bahut slow ho sakta hai.

## Hal tak pahuncho

### Example 1: modulus 11 par do stamps

p = 11, k = 2, m = 5, a = 9, b = 1 lo. Primitive root 2 se log 9, 6 hai aur log 1, 0. To 2y = 6 modulo 10 se y = 3 modulo 5 milta hai, aur 5y = 0 se y = 0 modulo 2. Dono se y = 8 modulo 10, aur 11 ke modulo me 2^8, 3 hai.

**Kyun ye example?** Har stamp akela ek se zyada codes deta hai, aur sirf jodne par ek milta hai.

### Brute force

Saare p codes do fast powers se try karo. p 10^9 ke paas ho to ye arbon operations hain.

### Optimal

Zero ki har power zero hai, to wo tabhi chalta hai jab a = b = 0, aur koi doosra code zero stamp nahi deta. Baaki har code primitive root g ke liye g^y hai; g ko p - 1 ke har prime q ke liye g^((p-1)/q) jaanch kar dhoondhte hain. a aur b ke log baby step giant step se lo. Har equation c·y = u modulo n tabhi suljhti hai jab d = gcd(c, n), u ko divide kare, aur ek class modulo n/d deti hai. Moduli ke gcd par dono mel khaayein to unhe Chinese remainder theorem se jodo. Nateeje me gcd(k, m, n) codes hain; g^modulus se guna karke unpar chalo aur sort karo.

## Code likho

Input padho, `secretCodes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-post-office-two-stamp-co-run]]

Time complexity O(sqrt(p) + d log d), d is the number of codes hai aur extra space O(sqrt(p) + d) hai.

Aam galti: dono classes ko aise jodna jaise moduli coprime hon.

**Logarithm ki duniya me roots sirf linear equations hain.**
