Thinking aloud means saying your steps while you work. It feels odd at first, so practise alone: solve a problem and talk, as if a friend were listening. Here is a short sample on the running example.

**Candidate:** So I count the pairs i < j with an even sum. Can the numbers be negative?

**Interviewer:** Yes.

**Candidate:** n is up to 2 · 10^5, so the answer can reach about 2 · 10^10. I will keep the count in 64 bits. A small case: 3, 8, 5, 2. The even pairs are (3, 5) and (8, 2), so 2.

**Candidate:** The simple way checks every pair: O(n²), too slow here, but correct, so I will keep it for testing.

**Candidate:** In my example the even pairs were odd + odd and even + even. So I only need how many numbers are even and how many are odd. The answer is E(E - 1)/2 + O(O - 1)/2: O(n) time, O(1) extra memory.

**Interviewer:** Sounds good. Go ahead.

**Candidate:** For parity I will test `x % 2 == 0`, because a negative odd number gives -1, not 1.

What made it good: the candidate restated the problem, asked 1 question that can change the answer, chose the type from the limits, gave the brute force with its cost, showed where the idea came from, and named a trap before coding.

**Drill:** pick an easy problem, set a 15-minute timer, and record yourself on your phone while you solve it. Listen back once for long silences and skipped steps.
