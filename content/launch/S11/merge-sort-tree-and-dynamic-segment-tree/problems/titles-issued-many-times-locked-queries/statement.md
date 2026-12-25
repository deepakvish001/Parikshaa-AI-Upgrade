The loan register of a university library has `n` entries in the order the books were issued. Entry `i` stores `titles[i]`, the code of the title that was issued.

The library buys extra copies of a title that is in real demand. A title is **in demand** in a stretch of entries if it appears there at least `m` times. The number `m` is fixed for the whole input.

The librarian asks questions about stretches of the register. **For each stretch of entries `l` to `r`, find how many different titles are in demand in it.**

Each question is **locked** with the previous answer. You get two numbers `x` and `y`, and the real ends are `l = x XOR last` and `r = y XOR last`. Here `last` is the previous answer, and `0` for the first question.

Write the function `popularTitles(titles, m, asks)` (in Python and C: `popular_titles`), where each question is `(x, y)`. It returns the answers in order.
