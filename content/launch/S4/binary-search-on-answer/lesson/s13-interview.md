In an interview, a search on the answer almost never comes labelled. The question is about speeds, capacities, days or distances, and the words "smallest maximum" or "largest minimum" may not appear at all. 3 signals:

- the answer is **1 number** in a **large range** (up to 10^9 or 10^18);
- checking **"is x enough?"** is easy, often 1 greedy pass;
- a bigger x is always easier (or always harder).

**How to talk through it.** Interviewers want 5 things, in this order: the decision question; why it is monotone, in 1 sentence; the check and why it is correct; `lo` and `hi` with a reason each; and the cost, log(range) × check. Say them before you code. The code is then 15 lines, and the interviewer already trusts it.

**Common follow-ups.** "What if the answer can be a real number?" (search a fixed number of rounds, such as 100, and stop). "What if k is 0?" (the check must still work). "Can you avoid the binary search?" (sometimes a formula exists, as for 2 sorted lists, but the search is the safe first answer). "What is the largest value your sum can reach?" (be ready with a number, such as 10^14).

In **contests**, the same idea hides behind stories: the smallest speed, the largest piece, the shortest time. The check may be a greedy, a count with 2 pointers on a sorted array, or a sum of `x / t[i]`. If the brute force tries every answer and the answers are many, a search on the answer is the first thing to try.
