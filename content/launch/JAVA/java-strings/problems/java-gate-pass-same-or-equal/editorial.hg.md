## Samasya

**Ek object aur ek jaise dikhne wale do objects mein farak kaise karein?**

```text
Input           Output
4               SAME
share G12       EQUAL
copy G12        SAME
pool G12 G12    CASE
typed G12 g12
```

Shared pass ek object hai, copy barabar text wala doosra object, pool wala pair phir ek object, aur aakhri pair sirf case mein alag hai.

## Samasya samjho

- `SAME` object ke baare mein hai, baaki teen words text ke baare mein.
- Checks ka order zaroori hai, kyunki ek object khud ke equal bhi hota hai.

> **Note:** program chalte waqt padha gaya text apne aap pool se nahi aata.

## Hal tak pahuncho

### Example 1: ek code, teen tareeke

Code `R5` lo. `copy` mein `a == b` false hai kyunki `new` ne doosra object banaya, aur `equals` true hai, isliye word `EQUAL` hai. `share` mein `==` turant true hai. `typed R5 r5` mein pehle dono checks fail hote hain aur `equalsIgnoreCase` pass hota hai.

**Kyun ye example?** wahi letters alag words dete hain sirf is wajah se ki objects kaise bane.

### Brute force

Pehle `==` poocho, phir dono text character by character milao, pehle exact aur phir har letter chhota karke. Chalta hai, par dono loops wahi dohrate hain jo library ke do methods pehle se karte hain.

### Optimal

String variable mein reference hota hai. `==` references compare karta hai, isliye sirf ek object ke liye true hai. `equals` length aur characters compare karta hai. String literals aur `intern()` ke results String pool mein rehte hain, jahan har text ek hi baar hota hai, isliye pool ke barabar text ek hi object hain. `new` se bani ya input se padhi Strings alag objects hoti hain. Pehle `==`, phir `equals`, phir `equalsIgnoreCase` test karo.

## Code likho

Input padho, `compare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(1) hai.

Aam galti: naam ya password `==` se compare karna; chhote test mein literals ke saath chalta lagta hai aur input ke saath fail hota hai.

**Text `equals` se milao; `==` sirf batata hai ki object wahi hai ya nahi.**
