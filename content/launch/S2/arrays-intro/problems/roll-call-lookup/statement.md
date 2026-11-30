Mrs. Kavita teaches class 7 at a school in Nashik. Her class has `n` students with roll numbers `1, 2, ..., n`. For each student she keeps an **attendance mark**: the number of days that student came to school this term.

On parents' day, parents come to her desk one by one and tell her a roll number. She must quickly answer: **how many days was roll number `r` present?**

You get the `n` marks in roll number order, then `q` questions. Each question is one roll number `r`. For each question, print the mark of that student.

Store the marks in an array and write one function:

- `markOf(a, r)` returns the attendance mark of roll number `r`, where `a` holds the marks.

Remember that roll numbers start at 1, but the boxes of an array start at 0. A roll number can be asked more than once; answer it every time. A mark can be 0 if the student was absent every day.
