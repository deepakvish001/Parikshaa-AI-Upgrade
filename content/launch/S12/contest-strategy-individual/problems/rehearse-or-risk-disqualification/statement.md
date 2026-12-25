A boat festival has `n` events, and your crew enters all of them. For event `i` you can go **unrehearsed** and aim for `bold[i]` points, or **rehearse** it and get `sure[i]` points for certain, where `sure[i] ≤ bold[i]`. You have time to rehearse **at most `m` events**.

Afterwards the judges may disqualify **at most `k` of your unrehearsed events**, which then give 0 points. They know your choice and take away as much as they can.

**Choose the events to rehearse so that the score you are certain of is as large as possible.** Print that score.

Write the function `safeScore(m, k, bold, sure)` (in Python and C: `safe_score`).
