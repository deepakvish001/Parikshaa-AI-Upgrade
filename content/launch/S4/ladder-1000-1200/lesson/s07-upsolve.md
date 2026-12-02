Upsolving means solving, after the round, every problem you did not finish. The chapter "Upsolving and the mistake diary" taught the full method. Here is the short form for the ladder.

Follow the **24-hour rule**: upsolve each missed problem within 24 hours, while you still remember where you got stuck. Write the code yourself in an empty file. Copying the editorial code teaches your fingers nothing.

Then add 1 row to your diary. For the ladder, add 1 more field: **the clue I missed**. It turns every miss into a new row of your own map.

| Date | Problem | Verdict | Category | The clue I missed | My rule for next time |
|---|---|---|---|---|---|
| 3 Dec | profit stretches | WA | algorithm | "a loss is negative" | negative values: no sum window |
| 4 Dec | temple bells | WA | overflow | "a, b, c up to 10^9" | lcm as `a / g * b`, stop past n |
| 5 Dec | 3rd problem of round 2 | TLE | io-lang | "n up to 2 · 10^5" in Java | shuffle before `Arrays.sort(int[])` |

Use the same 5 categories as before: misread, edge, overflow, algorithm, io-lang. Each problem gets reviews on days 1, 3, 7 and 21 after the entry: solve it again, do not just read it. After each round, count the categories. If 1 of the 10 mistakes of this stage shows up twice, it goes into your pre-submit checklist as 1 question, such as "Is every sum a `long long`?".
