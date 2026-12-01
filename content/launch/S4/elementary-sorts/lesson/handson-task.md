A school in Nashik puts up a merit list after the half-yearly exams. Students with higher marks come first. Students with **equal marks keep the order in which they appear in the input**, the roll order. The clerk sorts the list with insertion sort and also wants to know how much work that took. **Print the merit list, then the number of single shifts insertion sort made.**

The input is 1 line with n, then n lines, each with a name and the marks, separated by 1 space. 1 ≤ n ≤ 2000, marks are integers from 0 to 100, and a name is 1 to 12 lowercase letters or digits; 2 students can have the same name. Print n lines, each with a name and the marks, in merit order, and then 1 line with the number of shifts.

A shift moves 1 student 1 place to the right, past the key. Sort with insertion sort, highest marks first: the key shifts left past every student with **fewer** marks, and stops at a student with equal or more marks.

For the 5 students `asha 72`, `bilal 85`, `chitra 72`, `dev 91`, `esha 85`, print `dev 91`, `bilal 85`, `esha 85`, `asha 72`, `chitra 72` on 5 lines, then `6`: bilal shifts past asha (1), chitra shifts past nobody (0), dev shifts past 3, and esha shifts past chitra and asha (2).

Keep each student's name and marks together when you shift. Use `<`, not `<=`, or students with equal marks will swap places. For n = 2000 the shifts can reach 1999000, which still fits in an `int`, but the starter uses `long long` anyway. The starter reads the input; replace the line that prints only the shifts.
