Watch two stages over `n` minutes and collect the most fun.

- Minute `i` gives `a[i]` points at the **music stage** and `b[i]` points at the **comedy stage**.
- You may start at either stage.
- Each minute, either **stay** and get that stage's fun, or **walk** to the other stage.
- A walk takes the whole minute, so you get nothing. You are at the other stage from the next minute.

**Return the largest total fun.**

Write the function `mostFun(a, b)` (in Python and C: `most_fun`) that returns it.
