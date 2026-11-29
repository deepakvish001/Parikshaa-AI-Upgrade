At Narmada Engineering College, every student has a **roll number** like `23CS045`. It is made of three parts:

- the first **2 characters** are **digits**: the year of joining (`23`);
- the next **2 characters** are **capital letters**: the branch (`CS`);
- the last **3 characters** are **digits**: the serial number (`045`).

So a valid roll number has **exactly 7 characters**. During the exams, students type their roll numbers into the hall app, and many typing slips get in: `23cs045`, `23CS45`, `2`, `23CS0451`.

You get `t` typed strings. **For each string, print `VALID` if it is a valid roll number, and `INVALID` otherwise.**

Write the function `isValidRoll(s)`. It returns true if `s` follows all the rules, and false otherwise. The program around it reads the strings and prints `VALID` or `INVALID`.

A typed string can be shorter or longer than 7 characters, and it can hold any printable character. Small letters in the branch are not allowed.
