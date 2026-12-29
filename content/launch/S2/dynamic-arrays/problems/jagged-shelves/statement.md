You get `n` shelves, each a row of medicine codes. Shelves have different lengths, and some are **empty**. Then you get questions like "**shelf 3, box 2**": give the `p`-th box from the left on shelf `s`.

**For each question, say which medicine code it is, or that there is no such box.**

Write the function `itemAt(shelves, s, p)`. It gets all the shelves (a list of lists, each shelf with its own length), a shelf number `s` and a position `p`, both counted from 1. It returns the code of that box, or -1 if shelf `s` has fewer than `p` boxes. The program prints `OUT` for -1.

- Shelves can have **different lengths**, and a shelf can be empty.
- `p` can be bigger than the number of shelves; only the length of shelf `s` matters.
