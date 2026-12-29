`n` students have roll numbers `1` to `n`, and student `i` owes a fine of `fines[i]` rupees. Events happen one by one, and you must **answer every event of type `3`**:

- `1 l r c`: an **amnesty** for roll numbers `l` to `r`. Every one of these students who owes **more than** `c` rupees now owes exactly `c`. Each student whose fine really went down gets one letter. Students who owe `c` or less get nothing.
- `2 i f`: the fine of student `i` becomes `f`, which may be higher or lower than before. No letter is sent for this.
- `3 l r`: how many letters were sent **so far** to the students with roll numbers `l` to `r`, over all earlier amnesties.

Letters already sent stay counted, also after a student gets a new total.

Write the function `letterCounts(fines, events)` (in Python and C: `letter_counts`) that returns the answers in order.
