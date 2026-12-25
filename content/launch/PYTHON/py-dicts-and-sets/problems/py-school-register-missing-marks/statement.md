A class teacher keeps the test marks in a dictionary called `register`: the key is a student's name, the value is the marks. A student who missed the test has no entry. Parents ring up and ask for marks one name at a time.

**Write the function `marks_of(register, name)`.** It returns the marks of `name`, or `-1` when `name` is not in the register. Marks of `0` are real marks, so for them return `0`. The function must not add, remove or change anything in the register.

The program around the function is written for you. It builds the register, calls your function once for every question and prints each answer. At the end it prints how many names the register holds.
