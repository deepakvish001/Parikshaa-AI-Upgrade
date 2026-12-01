2 short mock rounds. Watch the clarify answers change the code.

**Worked example 1: the second largest value.**

**Interviewer:** Given a list of numbers, return the second largest.

**Candidate:** Can values repeat? For 4, 9, 2, 9, 7, is it 9 or 7? And if there is no second value, like 5, 5, 5?

**Interviewer:** Distinct values, so 7. With no second value, print NONE. n is from 1 to 10^5, values from -10^9 to 10^9.

**Candidate:** Values can be negative, so -1 cannot mean "no answer". I will keep a flag next to each value. Sorting works in O(n log n), but I only need 2 numbers: 1 pass keeping `first` and `second`, O(n) time and O(1) memory. A value above `first` pushes `first` down to `second`; a value strictly between them replaces `second`; a copy of `first` changes nothing.

**Candidate (testing):** 4, 9, 2, 9, 7: `first` goes 4, then 9 with `second` = 4; the 2nd 9 is a copy; 7 beats 4. Answer 7. Then 5, 5, 5 and a single -8 give NONE, and only negatives work too.

**Worked example 2: the first free ticket ID.**

**Interviewer:** Ticket IDs are positive integers. Given the IDs in use, return the smallest free one.

**Candidate:** Can the list be empty? Can it hold 0, negatives or repeats?

**Interviewer:** Yes to all. n up to 10^5, values from -10^9 to 10^9.

**Candidate:** An empty list gives 1. Brute force: try 1, 2, 3 and so on, scanning the list each time: O(n²), about 10^10 steps, too slow. Better: n numbers can cover at most the IDs 1 to n, so the answer is at most n + 1. I mark `seen[x]` only for 1 ≤ x ≤ n, then walk up from 1: O(n). A value like 10^9 is skipped.

**Candidate (testing):** 3, 1, -2, 1 gives 2. The empty list gives 1. 1 to 5 gives 6, which is n + 1.

Each program runs these edge cases as test cases, 1 answer per line.
