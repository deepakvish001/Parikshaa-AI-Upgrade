## Samasya

**Vector badhne par kaunsi class copy nahi, move hoti hai?**

```text
Input   Output
5       0 1
1 2 7   0 1
1 3 9   0 2
3       0 1
4 0     3 9 9
6 0     1 9 0
```

Dono push ek temporary ko row mein move karte hain, ek ek move. Zabardasti growth dono garlands move karti hai, aur jagah 0 erase karne par ek garland neeche move hota hai.

## Samasya samjho

- Har operation khud ko ginta hai, isliye chhupi copy print ho jaati hai.
- Zabardasti `reserve` har element ko ek baar shift karta hai.

> **Note:** `noexcept` tumhare function ka kaam nahi badalta; ye badalta hai ki vector kise bulane ko tayyar hai.

## Hal tak pahuncho

### Example 1: ek growth

Row mein teen garlands hain aur table badhni hai. Vector nayi storage banata hai aur teeno garlands wahan banata hai. Agar move constructor `noexcept` hai to use teen baar bulata hai: copies 0, moves 3. Nahi to beech mein throw aadhe garlands khali chhod deta, isliye vector sabko copy karta hai: copies 3, moves 0.

**Kyun ye example?** ek keyword poori line badal deta hai.

### Brute force

Move constructor mein phool copy karo. Ginti sahi dikhti hai, par 2000 phoolon wale 1000 garlands ko 1000 baar shift karna arbon numbers hai.

### Optimal

Paanchon functions likho. Dono moves pointer lete hain, source khali karte hain aur `noexcept` hain. Erase baad wale garlands ko move assignment se neeche khiskata hai, isliye wo bhi chahiye.

## Code likho

Ek `Garland` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n * len) hai.

Aam galti: `noexcept` ke bina move constructor. Sab chalta hai aur push move hote hain, par growth chupchap copy karti hai.

**Apne move operations ko hamesha `noexcept` mark karo.**
