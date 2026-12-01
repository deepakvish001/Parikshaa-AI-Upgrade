In interviews, greedy questions test reasoning more than code. The code is often 10 lines; the follow-up is "why is that correct?" or "what if the rule were different?". Typical questions: the most meetings in 1 room, the most items for a budget, the least total waiting, pairing for the best or the least sum, jumping to the end of an array, giving change, and the coin system where greedy fails.

What interviewers listen for:

- **The rule, said out loud, with the sort key.** "I sort by end time and take every meeting that starts at or after the last end."
- **A counter-example to the obvious wrong rule.** "Sorting by start fails on `[0,10] [1,2] [3,4]`." Saying this before you are asked shows you test your own ideas.
- **A proof sketch.** "Exchange: in any best schedule, swap the first meeting for the one that ends first; nothing clashes, and the count stays the same."
- **Complexity and overflow.** "O(n log n) for the sort, O(n) for the pass, and the total is a 64-bit number."
- **Knowing when to stop.** If the interviewer gives a case your greedy fails, do not patch it. Say the greedy choice property fails here, and move to DP or a search.

In contests, greedy hides behind stories, and limits like n ≤ 2 · 10^5 rule out anything slower than O(n log n). The usual plan is: find the key to sort by, try to break it on 3 or 4 tiny cases, then write the sort and 1 pass. If you are unsure, write a brute force for n ≤ 8 and compare on random inputs before you submit. 5 minutes of stress testing is cheaper than a wrong answer penalty.
