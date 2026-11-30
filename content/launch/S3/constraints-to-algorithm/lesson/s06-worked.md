2 more programs, each in C++ and Java. They count operations, because a timing changes from run to run.

**Worked example 3: fixing the complexity class.** An array of n = 2000 numbers gets q = 2000 range-sum queries. The slow version walks each range and adds the numbers: 950540 additions here, and n · q = 4 · 10^10 in the worst case for n = q = 2 · 10^5. The fast version builds a prefix-sum array once (n steps) and then answers each query with 1 subtraction: 4000 steps here, 4 · 10^5 in the worst case. Both print the same answer, 47050860. No constant trick could save the slow version.

**Worked example 4: the sum of n over test cases.** Both scenarios have the same sum of n, 2 · 10^5. With t = 1 big test, O(n²) is hopeless (4 · 10^10), but O(n log n) costs only 3600000. With t = 10^4 tests of n = 20, O(n²) is suddenly fine (4000000). But clearing an array of size MAXN = 2 · 10^5 in every test costs 2 · 10^9 and fails. Clearing only the first n cells costs 200000.
