A class of 31 students votes for a monitor. Did someone get more than half the votes? A hash map of counts needs O(n) memory. The **Boyer-Moore majority vote** needs only a candidate and a counter.

```text
cand = none, cnt = 0
for v in votes:
    if cnt == 0: cand = v, cnt = 1
    elif v == cand: cnt = cnt + 1
    else: cnt = cnt - 1
```

Think of pairing off. Each vote against the candidate cancels 1 vote for it. A value with more than n/2 votes cannot be cancelled fully, since all other votes together are fewer. So it is left standing.

But the loop always ends with some candidate, even with no majority. So you need a **verify pass**: count the candidate again, and accept it only if the count is more than n/2. **Worked example 3** shows both cases. `BABCBBAB` gives B with 5 of 8 votes: a majority. `PQRPQRP` gives P with only 3 of 7: no majority. Without the verify pass, P would be crowned by mistake.

**The n/3 form.** At most 2 values can have more than n/3 votes, since 3 of them would need more than n votes. So keep 2 candidates and 2 counters. A vote that matches neither, while both counters are above 0, cancels 1 vote of each. At the end, count both again. `KKLMNOPQ` ends with candidates P and Q, with 1 real vote each. K has 2 of 8, not more than 8/3. So the answer is none.

In general, k - 1 candidates catch every value with more than n/k votes, in O(n · k) time and O(k) memory.
