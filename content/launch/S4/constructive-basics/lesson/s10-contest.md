Signs that a problem is a construction:

- The output is an object: "print an array", "print a string", "output any permutation".
- The statement says **"if there are several answers, print any of them"**, or **"print -1 if it is impossible"**.
- n is large, 10^5 or more, so a search is hopeless, but the property is simple to test.
- The sample answers look odd or hand-made, not like the output of a formula.

A plan for the first 10 minutes:

1. Solve n = 1 to 5 on paper, or write a 10-line brute force.
2. Find the invariant for -1: parity, a sum bound or a count. Test it on the small cases.
3. Pick the pieces: shift, reverse, zig-zag, alternating, pairing, a sorted prefix with a reversed tail.
4. Write the builder and a checker, and stress every n up to a few hundred under `#ifdef LOCAL` or `java -ea`.
5. Submit only when the stress loop prints "all ok".

If no pattern shows up, build the answer for n from the answer for n − 1 or n − 2. Many constructions add 1 or 2 numbers at a time and keep the property: that is induction, and its proof is the step.

Interviews rarely ask a pure construction, but when they do, they want to hear the same 3 things: the small cases, the reason for -1, and how you would test it.
