Tumhe kuch sawaal milte hain, har ek me `n`. **Har ek ke liye `1 + 2 + ... + n` print karo.** Jaise `n` un dino ki ginti hai jab piggy bank me paise daale gaye, din `k` par `k` rupees (day 1, day 2, day 3 aise aage).

Isse ek recursive function se likho, bina loop ke:

- `sumTo(n)` `1 + 2 + ... + n` lautata hai.
- Base case `n = 0` hai: 0 din ke baad gullak khaali hai, to sum 0 hai.
- Recursive case me `sumTo(n)` = `sumTo(n - 1) + n`.

Sabse bada jawab `5000 · 5001 / 2 = 12502500` hai, isliye normal 32-bit `int` kaafi hai: yahan 64-bit numbers ki zaroorat nahi. Recursion zyada se zyada 5000 calls gehri jaati hai.
