**In a contest.** Stress test when 1 of these is true:

- you got WA, and 2 minutes of reading the code found nothing;
- your solution is a greedy idea or a formula you have not proved;
- the problem has many small cases (n = 1, ties, repeats) that are easy to miss.

The cost is about 5 minutes: 2 for the brute, 2 for the generator, 1 for the loop. Keep a ready file with the generator and the loop, so that only the 2 functions are new. Skip it when the bug is clearly about speed; then you need 1 large test and a timer, not a brute.

**In ICPC.** 3 people share 1 computer, so thinking time is cheap and typing time is not. A good split: 1 person writes the brute and the generator on paper while another types the fast solution; then the stress loop runs while the team reads the next problem.

**In an interview.** You usually cannot run code, but you can describe the check. After you give the fast solution, say: "To test it, I would write the O(n^2) brute force, run both on a few thousand random arrays with n up to 6, and compare." Then do it by hand on 2 or 3 small cases, including n = 1 and all values equal. That shows you know where solutions break.
