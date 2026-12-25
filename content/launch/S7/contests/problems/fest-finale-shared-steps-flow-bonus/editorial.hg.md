## Samasya

**Sabse zyada score wala common subsequence nikaalo, jahan dono strings me padosi rehne walon ko bonus milta hai.**

```text
Input      Output
3          9
abcxy
axbycabc
```

d = 3 ke saath block a, b, c, jo b ke ant me hai, 9 score deta hai. Utni hi length ke doosre finales me flows kam hain.

## Samasya samjho

- Step hamesha 1 point deta hai, to zyada steps se kabhi nuksaan nahi.
- Flow ke liye dono steps dono lists me saath saath hone chahiye, sirf ek me nahi.
- `d = 0` ho to ye ordinary longest common subsequence hai.

> **Note:** Sabse lamba finale hamesha best nahi hota, kyunki bade bonus wala chhota block usse jeet sakta hai.

## Hal tak pahuncho

### Example 1: ek lambi chain ke saamne ek block

`abpqr` aur `pxqxrxab` lo, d = 10. Chain p, q, r ka score 3 hai. Block a, b ka score 2 + 10 = 12 hai.

**Kyun ye example?** Isse dikhta hai ki ek longest list nikaal kar baad me flows ginna kaam nahi karta.

### Brute force

Letters ko kram me match karne ka har tareeka try karo aur score nikaalo. Tareeke exponential hain.

### Optimal

Positions i aur j par khatam prefixes ke liye `best` rakho, yaani sirf in prefixes se sabse bada score, aur `tied`, yaani wo sabse bada score jiska aakhri match theek i aur j ka hai. Jab dono letters same hon, to naya match ya to chhote prefixes ke kisi bhi finale ke baad aata hai, `best + 1`, ya theek pichhli positions wale match ke baad, `tied + 1 + d`. Phir `best` upar wali, left wali aur `tied` value me sabse badi hai. Do rows kaafi hain.

## Code likho

Input padho, `bestShow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-finale-shared-steps-flow-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: har cell me ek hi number rakhna, is nishaan ke saath ki wo match par khatam hua ya nahi. Match par khatam hone wala chhota score baad me jeet sakta hai.

**Jab agla fayda is par tika ho ki tum kaise khatam hue, to us ending ka alag best rakho.**
