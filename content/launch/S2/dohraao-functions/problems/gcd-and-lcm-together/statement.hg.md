Kochi ke ek school me Thomas sir har maths club meeting ek tez drill se shuru karte hain. Wo board par do numbers likhte hain, aur bachchon ko ek saath do jawab bolne hote hain: **gcd** (school ki kitabon me ise HCF bhi kehte hain, highest common factor) aur **lcm** (least common multiple).

Jaise, 12 aur 18 ke liye gcd 6 hai aur lcm 36. Thomas sir ek saaf check bhi dikhate hain: **gcd × lcm = a × b**. Yahan 6 × 36 = 216 aur 12 × 18 = 216.

Ab wo answer sheet banane ke liye ek program chahte hain. Tumhe `t` pairs milte hain. **Har pair `a b` ke liye gcd aur lcm ek line me print karo, beech me ek space ke saath.**

Isse do chhote functions se likho:

- `gcdOf(a, b)` Euclid ke niyam se gcd lautata hai;
- `lcmOf(a, b)` `gcdOf` ka use karke lcm lautata hai: pehle gcd se divide karo, phir multiply.

Numbers zyada se zyada 10^9 hain, par lcm 10^18 ke kareeb ho sakta hai, isliye use 64-bit integer me rakho. Sirf poore numbers print karo: 36, 36.0 nahi.
