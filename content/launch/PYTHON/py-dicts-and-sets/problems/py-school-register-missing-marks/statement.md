Look up a student's test marks, giving `-1` for a student with no entry.

**Write the function `marks_of(register, name)`.** `register` is a dictionary from name to marks. It returns the marks of `name`, or `-1` when `name` is not in the register. Marks of `0` are real marks, so for them return `0`. The function must not add, remove or change anything in the register.

The program builds the register, calls your function once for every question and prints each answer. At the end it prints how many names the register holds.
