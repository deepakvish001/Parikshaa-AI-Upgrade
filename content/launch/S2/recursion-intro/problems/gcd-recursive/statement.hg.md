Gupta ji ki mithai ki dukaan hai. Diwali se pehle unke paas `a` laddoo aur `b` barfi hain, aur wo unhe **ek jaise gift boxes** me pack karna chahte hain: har box me utne hi laddoo aur utni hi barfi hon, aur koi mithai na bache. Sabse zyada jitne box ban sakte hain wo **greatest common divisor** `gcd(a, b)` hai: sabse bada number jo `a` aur `b` dono ko divide kare. Agar unke paas ek bhi barfi nahi (`b = 0`), to har box me sirf laddoo hain, aur `gcd(a, 0) = a`.

Tumhe `t` pairs milte hain. **Har pair `a b` ke liye `gcd(a, b)` print karo.** Dono numbers kabhi ek saath 0 nahi hote.

Isse ek recursive function se likho, naam `gcdOf`, bina loop ke, **Euclid ke niyam** se:

- Base case: `gcdOf(a, 0) = a`.
- Recursive case: `gcdOf(a, b) = gcdOf(b, a % b)`. Doosra number `a % b` `b` se chhota hai, isliye calls hamesha 0 tak pahunchti hain.

Numbers `10^18` tak bade ho sakte hain, isliye 64-bit integers lo. Tab bhi recursion 100 calls se kam gehri hoti hai.
