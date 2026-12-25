At the fair a magician thinks of a whole number `x` from `1` to `n`. You may ask him: "Is `x` at most `m`?" But he is slow. **He answers each question only after you have asked `d` more questions.**

So when you ask question number `k`, you hear the answer to question number `k - d`. For your first `d` questions you hear nothing. After your last question you hear nothing more: if you still want an old answer, you must ask further questions, and they count too.

**Find `x` with at most `q` questions.** Here `q` is the smallest limit that is enough for every `x`, if you ask in the best way.

The magician may cheat a little. He need not fix `x` at the start, and he knows your waiting questions. But at every moment there must be a number from `1` to `n` that fits **all** answers he has given. You are right only if your number is the **only** one that fits all answers you heard.

Write the function `findNumber(n, d, q)` (in Python and C: `find_number`) that returns `x`. Inside it call `ask(m)`, which is in the starter:

- `1 ≤ m ≤ n`. It asks "is `x` at most `m`?" and returns the answer to the question asked `d` calls earlier: `1` for yes, `0` for no. In the first `d` calls it returns `-1`.
- If you call it more than `q` times, the program prints `Too many questions` and stops, and the answer is wrong.

The input holds what the magician needs. Your function must not read it.
