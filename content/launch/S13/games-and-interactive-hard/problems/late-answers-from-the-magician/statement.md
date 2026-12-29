**Find a hidden whole number `x` from `1` to `n` with at most `q` questions, when every answer comes late.** You may ask: "Is `x` at most `m`?" But **each answer arrives only after you have asked `d` more questions.**

So with question number `k` you hear the answer to question `k - d`. The first `d` questions give nothing. After your last question you hear nothing more: to get an old answer you must ask further questions, and they count too.

Here `q` is the smallest limit that is enough for every `x` if you ask in the best way.

The judge need not fix `x` at the start, and it knows your waiting questions. But some number from `1` to `n` always fits **all** answers given. You are right only if your number is the **only** one that fits all answers you heard.

Write `findNumber(n, d, q)` (in Python and C: `find_number`) that returns `x`. Call `ask(m)` from the starter:

- `1 ≤ m ≤ n`. It returns the answer to the question asked `d` calls earlier: `1` yes, `0` no. In the first `d` calls it returns `-1`.
- After more than `q` calls the program prints `Too many questions`, stops, and the answer is wrong.

The input holds the judge's data. Your function must not read it.
