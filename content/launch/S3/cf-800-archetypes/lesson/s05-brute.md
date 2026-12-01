Read the limits first. If n ≤ 10, or the answer is one of at most 10^6 values, trying everything may be the intended solution, and it is the safest code. 2 shapes:

1. **A tiny input.** n ≤ 8 allows all 8! = 40320 orders; n ≤ 20 allows all 2^20, about 10^6, subsets.
2. **A tiny answer space.** The input may be large, but the answer is a time of day (1440 options), a digit, or a small x up to 100.

The budget is about 10^8 simple steps per second: candidates × the cost of checking 1, times t for many test cases.

**Worked example 4 (brute force): the matching clock.** A clock shows HH:MM. Wait the fewest minutes (maybe 0) until the digit sum of the hours equals the digit sum of the minutes. By hand: 13:40 has 4 and 4, so wait 0. 23:59 has 5 and 14, and 00:00 matches 1 minute later. 19:01 needs minutes with digit sum 10; the first is 19, so wait 18. The guess: try every minute from now on. The proof that it ends: 00:00 always matches and comes within 1440 minutes, so each query checks at most 1440 times.

**The first question to ask yourself:** "How many candidates are there, and can I check each one fast?"
