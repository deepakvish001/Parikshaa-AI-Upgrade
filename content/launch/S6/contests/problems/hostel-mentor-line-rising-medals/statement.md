A hostel has `n` students, numbered `1` to `n`. Student `1` is the hostel captain. Every other student `i` has exactly one **mentor** `p_i`, and the mentor's number is smaller than `i`. Student `i` has won `a_i` medals.

For the annual day photo, the warden wants a **rising line**: students standing one behind another, where each student is **mentored by the one just in front** and has **strictly more** medals than that student. The line may start at any student. One student alone is also a rising line.

**Find the length of the longest rising line, and the number of students who can stand last in a line of that length.**

Write the function `risingLine(n, medals, mentor)` (in Python and C: `rising_line`) that returns the two numbers.
