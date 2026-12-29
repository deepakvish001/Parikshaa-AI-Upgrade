Tumhe `t` token numbers milte hain. **Har number `n` me kitne digits hain, print karo.** Numbers 0 se shuru hote hain, aur 0 me ek digit hai, `0`. Numbers me leading zeros nahi hote.

Isse ek recursive function se likho, bina loop ke:

- `digitCount(n)` `n` ke digits ki ginti lautata hai.
- Base case `n < 10` hai: 0 se 9 tak ke number me theek 1 digit hota hai.
- Recursive case me aakhri digit kaat do: `n / 10` me ek digit kam hai, to `digitCount(n)` = `digitCount(n / 10) + 1`.

Numbers `10^18` (jisme 19 digits hain) tak bade ho sakte hain, isliye 64-bit integers lo. Recursion zyada se zyada 19 calls gehri jaati hai.
