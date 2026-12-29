**Bills ke har pair `i < j` ko binary me jodne par kul kitne carries bante hain, batao.**

- `n` bills hain, values `a[1], ..., a[n]`.
- Jodna sabse neeche ke bit se upar chalta hai, column addition jaise: har column me dono bits aur pichhle column ka carry judta hai.
- **Jab bhi koi column carry banata hai, ghanti ek baar bajti hai.** Jaise 7 aur 1 jodne par wo 3 baar bajti hai.
- Har pair ek baar jodta hai, har baar nayi shuruaat se. Barabar value wale bills bhi alag bills hain.

Function `bellRings(n, a)` likho (Python aur C me: `bell_rings`) jo ye total lautaye. Ye 32 bits se bada ho sakta hai.
