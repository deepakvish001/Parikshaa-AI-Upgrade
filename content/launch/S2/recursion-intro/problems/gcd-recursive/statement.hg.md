Tumhe `t` pairs milte hain. **Har pair `a b` ke liye `gcd(a, b)` print karo**, yaani **greatest common divisor**: wo sabse bada number jo `a` aur `b` dono ko divide kare. `b = 0` ho to `gcd(a, 0) = a`. Dono numbers kabhi ek saath 0 nahi hote.

Isse ek recursive function se likho, naam `gcdOf`, bina loop ke, **Euclid ke niyam** se:

- Base case: `gcdOf(a, 0) = a`.
- Recursive case: `gcdOf(a, b) = gcdOf(b, a % b)`. Doosra number `a % b` `b` se chhota hai, isliye calls hamesha 0 tak pahunchti hain.

Numbers `10^18` tak bade ho sakte hain, isliye 64-bit integers lo. Tab bhi recursion 100 calls se kam gehri hoti hai.
