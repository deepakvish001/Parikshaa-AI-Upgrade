**Upsolving** means solving the problems you missed, after the round. The **mistake diary** (galti-diary) turns each miss into a rule. Within 24 hours: try alone for 20 minutes, then hint 1, then the editorial; code it yourself in an empty file; write 1 row.

| Date | Problem | Verdict | Clue I missed | Trap | Fix | Rule for next time |
|---|---|---|---|---|---|---|
| 3 Dec | same-colour badges | WA on test 9 | "count the pairs" | answer in `int` | `long long` | pair counts need 64 bits |
| 4 Dec | homework before the bell | TLE | "the most within T" | tried every subset | sort, shortest first | "within a budget": sort and greedy |

Every Sunday, read the last column. A trap that shows up 3 times goes into your pre-submit check.

**Hands-on: steady steps.** Print YES if no step between neighbouring heights exceeds d. The starter returns NO at the first bad step, before reading the rest of the test; the samples pass because the NO test comes last. Fix it and write its diary row.
