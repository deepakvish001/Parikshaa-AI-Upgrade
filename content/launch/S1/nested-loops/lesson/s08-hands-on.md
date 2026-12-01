A club has n members with the numbers 1 to n. Any two different members can form a team. A team is **strong** when the product of its two numbers is a multiple of k. Count the strong teams.

The starter has the right outer loop and the right test, but its inner loop has the wrong range.

1. Trace the starter by hand for `4 2`. Which pairs does it visit? Does it visit (2, 2)? Does it visit both (1, 2) and (2, 1)?
2. The right answer for `4 2` is 5: the teams (1, 2), (1, 4), (2, 3), (2, 4) and (3, 4). The starter prints 12. Why so many?
3. Fix the start of the inner loop, so that each team of two different members is counted once, and run both samples again.
