A chain of medicine shops wants one list of patients. The same man is `MR. RAMESH KUMAR` in one register, `ramesh   kumar` in the next and `Shri Ramesh Kumar` in the third. Before anyone can compare the names, they need one form.

**Write `tidy_name(raw)`.** It returns the name by these rules, in this order:

1. A dot counts as a space. Spaces separate the words, however many there are.
2. Take away the titles **at the front**, all of them if there are several: `mr`, `mrs`, `ms`, `miss`, `dr`, `smt`, `shri`. Capital letters do not matter. A title is a whole word: `Shrikant` is a name.
3. A word of two or three letters, all of them consonants (English letters other than `a`, `e`, `i`, `o`, `u`, `y`), is a set of initials written together. Make each letter a word: `RK` becomes `R K`. The only exception is `Md`, which is a name.
4. In every word the first letter is capital, and so is the letter right after a `'` or a `-`. All other letters are small.
5. Put one space between the words.

So `dr.s.k.VERMA` becomes `S K Verma`.
