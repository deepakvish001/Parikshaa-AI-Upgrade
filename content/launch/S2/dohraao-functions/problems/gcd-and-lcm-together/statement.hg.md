**`t` pairs `a b` me har ek ka gcd aur lcm ek line me, ek space ke saath print karo.**

**gcd** ko HCF bhi kehte hain; **lcm** least common multiple hai. 12 aur 18 ke liye 6 aur 36, aur **gcd × lcm = a × b** (6 × 36 = 216 = 12 × 18).

Do functions likho:

- `gcdOf(a, b)` Euclid ke rule se gcd return karta hai;
- `lcmOf(a, b)` `gcdOf` se lcm return karta hai: pehle gcd se divide, phir multiply.

Numbers 10^9 tak hain, par lcm 10^18 ke kareeb ho sakta hai, to 64-bit integer lo. Poore numbers hi print karo: 36, 36.0 nahi.
