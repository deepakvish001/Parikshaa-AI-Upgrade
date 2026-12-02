Most problems ask you to find a number: a count, a minimum, YES or NO. A **constructive** problem asks for an object instead: "print an array", "print a string", "print a permutation of 1..n" with some property, or -1 if none exists. Usually the statement adds 1 more sentence: **if there are several answers, print any of them**.

That changes the job. You are not searching a huge space for the best answer. You are building 1 answer that works, and the simpler it is, the better. The best constructions fit in 1 line: "n + 1, n + 2, ..., 2n", "x, d, d", "2, 3, ..., n, 1".

Codeforces loves these problems. Many Div 2 A and B problems, rated 800 to 1400, are constructions, and they decide a lot of ratings. Interviews ask them rarely. An interviewer wants to hear you reason through an algorithm, and a construction is often 1 idea that you either see or do not. Most ICPC sets have 1 or 2. So this chapter is mostly for contests, but the habits it trains help everywhere: try small cases, find what cannot change, and test your own code without a judge.

In S3 (the 800 archetypes) you met the first shape: "print any valid answer, or -1". There you shifted 1..n by 1 so that no number stayed at its place, and you compared a guessed pattern with a brute force. This chapter goes further, in 4 steps that you will use on every construction:

1. **Small n by hand.** Solve n = 1, 2, 3, 4, 5 on paper or with a tiny brute force, and look at the answers.
2. **The invariant.** Find the quantity that says when the answer is -1, and prove it.
3. **The pieces.** Build the answer from a few standard shapes: alternating, reverse, zig-zag, shift, pairing.
4. **The checker.** Write a function that tests an answer, and let a loop test your construction for every small n.

The last 2 sections fight a misconception that costs many learners their first construction: the belief that your output must look like the sample.
