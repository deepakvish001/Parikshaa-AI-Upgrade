A post office has a list of `n` village names. Postcards arrive wet, and the clerk can read only the first few letters of a village name, typed as a text `t`. **One letter of `t` may have been read wrongly**, or none.

A village **fits** `t` if its name has at least as many letters as `t`, and its first letters differ from `t` in **at most one position**.

**For each of `q` texts, find how many villages of the list fit it.** Two villages may have the same name, and both count.

Write the function `countSmudged(names, texts)` (in Python and C: `count_smudged`).
