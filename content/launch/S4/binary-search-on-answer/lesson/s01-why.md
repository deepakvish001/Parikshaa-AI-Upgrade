Many problems do not ask you to find a value in an array. They ask for the **best number** under a rule:

- the **smallest** battery range that gets a scooter to town with at most 2 charging stops;
- the **smallest** walk so that every house in a lane is near a water tank;
- the **largest** gap you can keep between tea stalls on a highway after you close a few of them.

Trying every plan is hopeless. There are too many ways to choose the stops, the tanks or the stalls. Trying every answer, 1, 2, 3, ..., is often too slow as well: a range can be 10^9 km, and an answer can be 10^18.

This chapter turns such a problem around. Instead of "**what is the best x?**" we ask "**can it be done with x?**". That second question is often easy. Given a range R, a simple greedy drive tells you in 1 pass whether 2 stops are enough. And the yes/no answers line up as no, no, ..., no, yes, yes, ..., yes. You already know how to find where a row like that turns: it is the "first true" of the last chapter, run on the possible answers instead of on array indexes.

So the whole method is 2 pieces you have seen:

- the **binary-search template** from binary-search-boundaries, with closed `lo..hi`, `while (lo <= hi)` and an `ans` variable;
- a **greedy check** in the style of greedy-basics: 1 pass, 1 simple rule, and a short proof that the rule never does worse than any other plan.

Where it comes up:

- **Interviews** love it, because the code is short and the thinking is not. "Why is this monotone?" and "Why is your check correct?" are the usual follow-ups.
- In **contests** from about 1300 to 1800 rating it hides behind words like "minimise the maximum", "maximise the minimum", "the smallest speed", "the largest length".
- The same idea comes back later: on real numbers, on graphs (the largest weight you can still allow on a path) and inside harder searches.

The 23 practice problems after this lesson all use it. Read the sections on monotone checks and on the range before you start them.
