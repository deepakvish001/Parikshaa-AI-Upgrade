For each typed text `t`, count the village names that fit it with at most one wrong letter.

- There is a list of `n` village names. Two villages may have the same name, and both count.
- A village **fits** `t` if its name has at least as many letters as `t`, and its first letters differ from `t` in **at most one position**.
- There are `q` texts.

**Return the number of fitting villages for each text.**

Write the function `countSmudged(names, texts)` (in Python and C: `count_smudged`).
