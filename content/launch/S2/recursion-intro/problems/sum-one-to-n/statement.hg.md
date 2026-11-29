Riya ke paas naya gullak hai. Din 1 par wo 1 rupaya daalti hai, din 2 par 2 rupaye, din 3 par 3 rupaye, aur aise hi: din `k` par wo `k` rupaye daalti hai.

Uske dost sawaal poochhte hain jaise "`n` din ke baad gullak me kitne paise hain?" **Har sawaal ke liye `1 + 2 + ... + n` print karo.**

Isse ek recursive function se likho, bina loop ke:

- `sumTo(n)` `1 + 2 + ... + n` lautata hai.
- Base case `n = 0` hai: 0 din ke baad gullak khaali hai, to sum 0 hai.
- Recursive case me `sumTo(n)` = `sumTo(n - 1) + n`.

Sabse bada jawab `5000 · 5001 / 2 = 12502500` hai, isliye normal 32-bit `int` kaafi hai: yahan 64-bit numbers ki zaroorat nahi. Recursion zyada se zyada 5000 calls gehri jaati hai.
