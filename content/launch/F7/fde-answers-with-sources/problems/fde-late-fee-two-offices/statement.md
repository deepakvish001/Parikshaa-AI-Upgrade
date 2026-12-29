"What is the late fee for the exam form?" The search brings five passages of Sarvodaya University, and they say Rs 200, Rs 500 and Rs 0. Some are for other students. Some come from an office that has no say. And sometimes two offices really disagree, and then the helper must not pick one in silence.

An earlier step has read each passage into a **claim**, a dict:

- `source`: its number, all different;
- `office`: `"senate"`, `"exam office"` or `"college"`. The program gives `RANK`, from the strongest (0) to the weakest (2);
- `only`: for whom it holds, such as `{"level": "phd", "campus": "north"}`; `{}` means for everybody;
- `fee`: rupees.

`student` is a dict with the keys `campus`, `course` and `level`. A value is `None` when the student has not told it.

**For a student whose facts are all known**, the fee is settled like this:

1. A claim **fits** if everything in its `only` is equal to the student's facts.
2. Of the fitting claims only those of the **strongest office** among them stay.
3. Of these only the **most exact** stay: those with the most entries in `only`.
4. What stays **decides**. If it names more than one fee, the sources disagree.

**With unknown facts**, think of every student it could be: an unknown fact may have any value that some claim names for it, or a value that no claim names.

**Write `settle(claims, student)`.**

- If all these students would get the same fees, return `{"fees": fees, "sources": sources}`. `fees` are the different fees, smallest first: one is an answer, several must all be shown, and none means that no passage helps. `sources` are the numbers of all claims that decide for at least one of these students, smallest first.
- Otherwise the helper must ask one thing: return `{"ask": fact}`. It is the first unknown fact, in alphabetical order, that matters: two of these students differ in this fact alone and get different fees.
