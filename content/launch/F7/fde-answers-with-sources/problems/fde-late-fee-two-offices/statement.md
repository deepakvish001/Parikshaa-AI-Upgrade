**Write `settle(claims, student)`: decide which late fee holds when the sources disagree, or name the one fact the helper must ask for.**

A university's search brings passages that say Rs 200, Rs 500 and Rs 0: some for other students, some from an office with less say.

- `claims` is a list of dicts, one for each passage:
  - `source`: its number, all different;
  - `office`: `"senate"`, `"exam office"` or `"college"`. The given `RANK` goes from the strongest (0) to the weakest (2);
  - `only`: for whom it holds, such as `{"level": "phd", "campus": "north"}`; `{}` means everybody;
  - `fee`: rupees.
- `student` is a dict with the keys `campus`, `course` and `level`. An unknown value is `None`.

**If all facts are known:**

1. A claim **fits** if everything in its `only` is equal to the student's facts.
2. Of the fitting claims keep those of the **strongest office** among them.
3. Of these keep the **most exact**: those with the most entries in `only`.
4. What is left **decides**. It may name several fees.

**If facts are unknown**, think of every student it could be. An unknown fact may have any value that some claim names for it, or a value that no claim names.

- If all these students get the same fees, **return `{"fees": fees, "sources": sources}`**: the different fees, perhaps none, and the numbers of all claims that decide for at least one of these students. Both go from the smallest up.
- Otherwise **return `{"ask": fact}`**: the alphabetically first unknown fact that matters. A fact matters if two of these students differ in this fact alone and get different fees.
