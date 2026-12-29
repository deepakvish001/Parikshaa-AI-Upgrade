Tumhe `n` ki kuch values milti hain. `n` light strings 1 se `n` tak numbered hain, aur **string `i` har `i` second me ek baar blink karti hai**: string 1 har second, string 2 har 2 second, string 3 har 3 second, aise hi. Second 0 par sab saath blink karti hain. **Har `n` ke liye batao ki kitne second baad saari `n` strings phir saath blink karengi?**

Ye wo sabse chhota number hai jise 1, 2, ..., `n` sab divide karte hain. Ise teen functions se likho:

- `gcdOf(a, b)` `a` aur `b` ka greatest common divisor lautata hai;
- `lcmOf(a, b)` `a` aur `b` ka least common multiple lautata hai, `gcdOf` ka use karke;
- `lcmOneTo(n)` 1 se `n` tak ke saare numbers ka lcm lautata hai, `lcmOf` ka use karke.

`n = 1` par sirf ek string hai, aur wo 1 second baad phir blink karti hai. Jawab jaldi bade ho jaate hain: `n = 40` ke liye ye `5342931457063200` seconds hai, isliye 64-bit integer use karo.
