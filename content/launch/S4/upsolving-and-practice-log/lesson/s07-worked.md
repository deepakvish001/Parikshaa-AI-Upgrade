Both programs below use a small log written into the code, so you can run them with no input. Change the log and run them again.

**Worked example 1: the review calendar.** A learner logged 6 mistakes in 1 week, on days 1, 1, 2, 4, 4 and 6. The program puts each one on days d + 1, d + 3, d + 7 and d + 21, and prints every day that has a review, as `problem#r` for review r.

Read the output: 24 reviews on 13 days. The busiest day is day 5, with 3 reviews: `bus-queue#2`, `coin-split#1` and `long-lines#1`. Day 6 has none, and after day 13 nothing is due until day 22. The load is small and spread out, which is why the habit can last.

The days come out sorted because C++ uses `map<int, vector<string>>` and Java uses `TreeMap<Integer, List<String>>`. Inside a day, the items keep the order of the log.

**Guess first:** a 7th mistake comes on day 7. Which days get 1 more review? Days 8, 10, 14 and 28. Day 8 then has 3 reviews and ties with day 5, but the program still reports day 5: it keeps the first busiest day, because it uses `>` and not `>=`.

**Worked example 2: read the log like a coach.** After 2 weeks the same learner's log has 11 rows. The program counts each category, lists the categories seen 3 or more times, and lists the problems that were logged a 2nd time.

The output says edge 4 times and overflow 3 times, so 2 questions go into the checklist: "Did I try n = 1, equal values and the last element?" and "Can any sum or product pass 2^31 - 1?". `lamp-grid` and `bus-queue` were logged again: the review did not stick, so their review days start again from the new entry.

Notice what the count does not say. 1 algorithm row does not prove that your algorithms are fine. It says that only 1 algorithm mistake reached the log. A problem you never tried leaves no row.
