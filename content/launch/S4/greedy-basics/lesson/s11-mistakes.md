**"It passed the samples, so the greedy is right."** Samples are chosen to explain the problem, not to break your idea. Many wrong greedy rules pass every sample. Write 1 counter-example attempt of your own, and if you can, a brute force to compare on small random inputs.

**Sorting by the wrong key.** Start time instead of end time is the classic one. A quick test: ask what the key protects. Earliest end protects the future, because it frees the hall soonest. Earliest start protects nothing.

**Fixing a wrong greedy with special cases.** When a counter-example breaks your rule, the urge is to add "unless ..." and try again. Each patch fails on the next case. If the exchange argument does not go through, the rule is wrong; look for a different key or a different method.

**Thinking a greedy that fails once is always useless.** The coin greedy is wrong for `1 3 4` and right for `1 2 5 10 20 50`. Greedy correctness belongs to the problem **and** its data. Say which data your proof needs.

**Touching ends.** Whether `[8,10]` and `[10,13]` clash is a rule of the problem. Read it, and use `>=` or `>` to match. Test an input where 2 talks touch.

**Checking against the wrong thing.** In activity selection, compare a talk's start with `lastEnd`, the end of the last talk **taken**, not the end of the last talk **seen**. Updating `lastEnd` on a skipped talk is a common slip.

**Forgetting ties.** With equal keys, the order inside a tie can change which items the greedy picks. If the output lists the chosen items, the statement usually fixes a tie rule; put it in the comparator. If only a count is printed, check that ties cannot change the count.

**Overflow in the total.** A greedy often adds up many values: total waiting, total weight, the sum of pair minimums. 10^5 values of 10^9 already pass `int`. Use `long long` in C++ and `long` in Java for every sum, and for the comparator's difference if you compute one.

**A non-strict comparator in C++.** `return a[1] <= b[1];` is not "less than". It can crash `sort`. Always use `<`.
