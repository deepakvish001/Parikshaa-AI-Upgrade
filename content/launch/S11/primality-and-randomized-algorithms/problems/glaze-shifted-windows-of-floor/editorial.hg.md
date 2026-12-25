## Samasya

**Row ki wo windows gino jinme ek common shift ke baad pattern ka multiset ho.**

```text
Input           Output
3 7             2
3 5 3
5 7 5 1 3 1 2
```

5 7 5 me do 5 aur ek 7 hain, jo 3 3 5 ko 2 khiskaane se banta hai. 1 3 1 wahi -2 se khiska hai. Baaki windows ka sum 11 se aisa alag hai jo 3 ka multiple nahi, ya counts galat hain.

## Samasya samjho

- Window ke andar order free hai; counts nahi.
- Poori window ke liye ek `d`, par har window apna chunti hai.
- `d` negative ho sakta hai.

> **Note:** 60000 tak windows hain aur har ek 30000 lambi ho sakti hai, isliye window constant time me check honi chahiye.

## Hal tak pahuncho

### Example 1: ek chhupa hua shift

Pattern 2 2 9 ka sum 13 hai. Window 6 13 6 ka sum 25 hai, to d = 4. Pattern me 4 jodne par 6 6 13 milta hai, jo window hai. Hash me B^6 + B^13 + B^6, B^4 guna (B^2 + B^2 + B^9) ke barabar hai.

**Kyun ye example?** Window doosre order me hai phir bhi match karti hai, aur d sirf sums se aata hai.

### Brute force

Har window ko sort karke sorted pattern se compare karo. Ye karib 30000 windows guna 30000 tiles hai.

### Optimal

Matching window ka sum pattern ke sum plus m guna d hota hai, to sirf ek d chal sakta hai, aur wo poora number hona chahiye. Multisets compare karne ke liye fingerprint lo: glazes par B^c ka sum, bade prime modulo, random B ke saath. Har glaze me d jodne se fingerprint B^d se multiply hota hai. To window ke fingerprint ko pattern ke B^d guna se compare karo. Negative d ke liye B^(-d) doosri taraf le jao, inverse ki zaroorat nahi. Sum aur fingerprint constant time me slide hote hain. Do primes se jhootha match bahut mushkil hai.

## Code likho

Input padho, `countShifted` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:glaze-shifted-windows-of-floor-run]]

Time complexity O(n + m + C), C is the largest glaze number hai aur extra space O(C) hai.

Aam galti: har glaze ko alag, bina relation wala random weight dena. Tab khiski hui window ka fingerprint predict nahi ho sakta.

**Aisa hash chuno jo us badlaav ke saath commute kare jise ignore karna hai.**
