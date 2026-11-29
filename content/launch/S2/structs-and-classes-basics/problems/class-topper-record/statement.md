Class 8B has just got its maths test back. The class teacher, Mrs. Pillai, writes each student in her register as a **name** and **marks**, in roll-call order. Tomorrow she will name the topper in the morning assembly.

You get `n` students. Each student is one record with two fields: a name and marks.

**Print the name and the marks of the student with the highest marks.**

If two or more students share the highest marks, print the one who comes **first** in the register.

Keep each student as a record: `struct Student` in C++, `static class Student` in Java. Then write one function:

- `topperIndex(cls)` takes the list of students and returns the **index** of the topper.

The starter code already reads the input into the list and prints the name and the marks of the student at the index you return.
