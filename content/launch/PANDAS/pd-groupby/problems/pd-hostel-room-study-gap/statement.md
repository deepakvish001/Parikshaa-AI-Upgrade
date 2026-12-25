The warden has a study register of the hostel. Each row holds a student, the room number and the hours that student studied this week.

**Write the function `study_gap(df)`.** `df` has the columns `student` (text), `room` (int) and `hours` (int). Return a DataFrame with **the same rows in the same order** and two more columns:

- `gap`: the largest `hours` in the student's room minus the student's own `hours`;
- `above`: `True` if the student's `hours` is **strictly more** than the average of the room, else `False`.

The program around the function is written for you. For every row of your result it prints `student gap above`, with `above` shown as `YES` or `NO`.
