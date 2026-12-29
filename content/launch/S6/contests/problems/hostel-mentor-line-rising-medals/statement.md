**Find the length of the longest rising line, and the number of students who can stand last in a line of that length.**

- There are `n` students, numbered `1` to `n`. Every student `i` except student `1` has exactly one **mentor** `p_i`, with a smaller number than `i`.
- Student `i` has won `a_i` medals.
- In a **rising line**, students stand one behind another. Each is **mentored by the one just in front** and has **strictly more** medals than that student.
- The line may start at any student. One student alone is also a rising line.

Write `risingLine(n, medals, mentor)` (in Python and C: `rising_line`) that returns the two numbers.
