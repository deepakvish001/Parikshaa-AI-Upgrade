Verma sir teaches maths at a school in Lucknow. The unit test was out of 100, and the pass mark is 40. The paper had one confusing question, so the school decides: **every student with marks below 40 gets 5 grace marks**. Students with 40 or more keep their marks.

Verma sir wants two things: the **new marks list**, and **how many marks changed**.

Write the function `addBonus(marks)`. It gets the array `marks` and must **change the caller's array in place**: every mark below 40 gets 5 more. It **returns** the number of marks it changed. The program around it reads the input, calls `addBonus(marks)` once, prints the array on one line with single spaces, and prints the returned count on the next line.

Decide with the **old** mark. A mark of 38 is below 40, so it becomes 43 and it is counted, even though 43 is not below 40. A mark of exactly 40 is not below 40, so it does not change. If no mark changes, print the marks as they are and 0.
