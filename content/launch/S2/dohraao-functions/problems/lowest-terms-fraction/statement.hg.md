Neha ka chhota bhai Golu Lucknow me Class 6 me padhta hai. Uski maths worksheet me bahut saare fractions hain, aur teacher har jawab **lowest terms** me chahti hain. Neha har raat uska kaam check karti hai, isliye use ek chhota program chahiye jo har fraction ka sahi jawab de.

Fraction `p/q` lowest terms me tab hai jab 1 se bada koi bhi poora number `p` aur `q` dono ko na baante. Jaise, 84/36 ban jaata hai 7/3, kyunki 12 dono taraf ko baant deta hai: 84 / 12 = 7 aur 36 / 12 = 3.

Worksheet ke kuch jawab **zero** hain, jaise 0/9. Lowest terms me zero hamesha **0/1** likha jaata hai.

Tumhe `t` fractions milte hain. **Har fraction `p/q` ko lowest terms me `a/b` ki tarah print karo.**

Isse do chhote functions se likho:

- `gcdOf(a, b)` Euclid ke niyam se `a` aur `b` ka greatest common divisor lautata hai;
- `printLowest(p, q)` `p` aur `q` **dono** ko `gcdOf(p, q)` se bhaag deta hai aur nateeja print karta hai.

Fraction 1 se bada bhi ho sakta hai, jaise 20/7: upar aur neeche wale number ko unki jagah par hi rakho. Agar `p` aur `q` barabar hon, to jawab 1/1 hai. Numbers 10^12 tak bade ho sakte hain, isliye 64-bit integers use karo.
