A university library has `n` students with roll numbers `1` to `n`. Student `i` owes a fine of `fines[i]` rupees.

Events happen one by one:

- `1 l r c`: an **amnesty** for roll numbers `l` to `r`. Every one of these students who owes **more than** `c` rupees now owes exactly `c`. Each student whose fine really went down gets one letter. Students who owe `c` or less get nothing.
- `2 i f`: student `i` gets a new total: the fine of student `i` becomes `f`, which may be higher or lower than before. No letter is sent for this.
- `3 l r`: the auditor asks how many letters were sent **so far** to the students with roll numbers `l` to `r`, over all earlier amnesties.

**Answer every event of type `3`.** Letters already sent stay counted, also after a student gets a new total.

Write the function `letterCounts(fines, events)` (in Python and C: `letter_counts`) that returns the answers in order.
