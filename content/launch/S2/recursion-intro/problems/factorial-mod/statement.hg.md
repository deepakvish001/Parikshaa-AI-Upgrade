Tumhe `t` sawaal milte hain, har ek me `n`. Recursion se **`n!` modulo `1000000007`** (`1000000007` se bhaag ka remainder) print karo. Yahan `n! = n · (n - 1) · ... · 2 · 1`, aur `0! = 1`.

Tumhe `t` sawaal milte hain. Isse ek recursive function se likho, bina loop ke:

- `factMod(n)` `n! % 1000000007` lautata hai.
- Base case `n ≤ 1` hai: `0! = 1! = 1`.
- Recursive case me `factMod(n)` = `n · factMod(n - 1)`, aur **har multiply ke baad** `% 1000000007` lo, 64-bit numbers ke saath (C++ me `long long`, Java me `long`).

Recursion zyada se zyada 5000 calls gehri jaati hai.
