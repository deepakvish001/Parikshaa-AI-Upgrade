Iyer ji ki ration shop har customer ke liye ek token print karti hai. Token number print karne se pehle printer ko pata hona chahiye ki number me **kitne digits** hain, taaki wo slip par sahi chaudai chhode. Token numbers 0 se shuru hote hain, aur number 0 ek digit, `0`, ki tarah print hota hai.

Tumhe `t` token numbers milte hain. **Har number `n` ke liye print karo ki usme kitne digits hain.** Numbers me aage zero nahi hote.

Isse ek recursive function se likho, bina loop ke:

- `digitCount(n)` `n` ke digits ki ginti lautata hai.
- Base case `n < 10` hai: 0 se 9 tak ke number me theek 1 digit hota hai.
- Recursive case me aakhri digit kaat do: `n / 10` me ek digit kam hai, to `digitCount(n)` = `digitCount(n / 10) + 1`.

Numbers `10^18` (jisme 19 digits hain) tak bade ho sakte hain, isliye 64-bit integers lo. Recursion zyada se zyada 19 calls gehri jaati hai.
