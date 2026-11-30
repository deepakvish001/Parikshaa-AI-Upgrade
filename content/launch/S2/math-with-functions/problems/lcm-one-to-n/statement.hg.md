Diwali par Meera ki housing society har balcony ko lights ki strings se sajaati hai. Har balcony par `n` strings hain, 1 se `n` tak numbered. **String `i` har `i` seconds me ek baar blink karti hai**: string 1 har second, string 2 har 2 seconds, string 3 har 3 seconds, aur aise hi aage.

Second 0 par saari strings ek saath blink karti hain. Meera agli baar aisa hone par photo lena chahti hai.

**Har balcony ke liye, kitne seconds baad saari `n` strings phir ek saath blink karti hain?**

Ye wo sabse chhota number hai jise 1, 2, ..., `n` me se har ek divide kare. Isse teen functions se likho:

- `gcdOf(a, b)` `a` aur `b` ka greatest common divisor lautata hai;
- `lcmOf(a, b)` `a` aur `b` ka least common multiple lautata hai, `gcdOf` ka use karke;
- `lcmOneTo(n)` 1 se `n` tak ke saare numbers ka lcm lautata hai, `lcmOf` ka use karke.

`n = 1` par sirf ek string hai, aur wo 1 second baad phir blink karti hai. Jawab jaldi bade ho jaate hain: `n = 40` ke liye ye `5342931457063200` seconds hai, isliye 64-bit integer use karo.
