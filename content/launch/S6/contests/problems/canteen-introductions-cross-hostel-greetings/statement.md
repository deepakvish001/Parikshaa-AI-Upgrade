**After each introduction, find the total number of greetings owed in the whole canteen.**

- There are `n` students. Student `i` lives in hostel `h_i`. At the start nobody knows anybody.
- Then `m` introductions happen one by one: students `a` and `b` are introduced.
- Two students are in the same **circle** if you can go from one to the other through introductions made so far.
- Every student owes one greeting to each student who is in the same circle **and** lives in a different hostel. So two such students owe two greetings.
- Introducing two students already in one circle changes nothing.

Write `greetingCounts(n, hostel, a, b)` (in Python and C: `greeting_counts`) that returns the `m` totals in order. Introduction `j` is between `a[j]` and `b[j]`.
