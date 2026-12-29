Bring a patient's name, as written in a register, into one common form.

A chain of medicine shops wants one list of patients. The same man is `MR. RAMESH KUMAR`, `ramesh   kumar` and `Shri Ramesh Kumar` in three registers.

**Write `tidy_name(raw)`.** Follow these rules in this order:

1. A dot counts as a space. Spaces separate the words, however many there are.
2. Take away all titles **at the front**: `mr`, `mrs`, `ms`, `miss`, `dr`, `smt`, `shri`, in capital or small letters. A title is a whole word: `Shrikant` is a name.
3. A word of two or three letters, all of them consonants (English letters other than `a`, `e`, `i`, `o`, `u`, `y`), is a set of initials. Make each letter a word: `RK` becomes `R K`. Only `Md`, in capital or small letters, is a name and stays one word.
4. In every word the first letter is capital, and so is the letter right after a `'` or a `-`. All others are small.
5. Put one space between the words.

**Return the name:** `dr.s.k.VERMA` becomes `S K Verma`.
