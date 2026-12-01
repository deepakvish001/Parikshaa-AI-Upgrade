## Problem

**Given `q` lists of closing balances, some empty and some with only 1 value, print for each list the largest jump `|a[i+1] - a[i]|` between 2 neighbouring days, or 0 when the list has fewer than 2 values.**

```
Input:
5
4 10 -5 20 18
0
1 7
2 -3 -3
3 1 100 50

Output:
25
0
0
0
99
```

The 1st account goes 10, -5, 20, 18. Its jumps are 15, 25 and 2, so the answer is 25. The 2nd account has no days and the 3rd has 1 day: no 2 neighbours, so 0. The 4th stays at -3: a jump of 0. The 5th jumps 99 and then 50, so 99.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **Each list is on its own.** We answer every account separately. Nothing carries over from 1 list to the next.
- **Only neighbours count.** A jump is between day `i` and day `i + 1`, never between days far apart. In the 1st sample list, the smallest and the largest values are -5 and 20, 25 apart, and that happens to be a neighbour pair too; in general it is not.
- **The jump is a size.** We take `|a[i+1] - a[i]|`, so a fall of 25 and a rise of 25 are both 25.
- **Short lists are normal.** A list with `k = 0` (the line is just `0`) or `k = 1` has no pair of neighbours, and its answer is 0.

The shape of the solution, before we know it:

```
read q -> for each list: read k and k values -> walk the k - 1 neighbour pairs, keep the largest jump -> print it
```

> **Note:** This chapter is about traps of C++ and Java. The walk over neighbours is the first loop anyone learns. The tempting wrong solutions here have the right loop idea and still fail: 1 crashes on an empty list, and 2 print a wrong number for a jump that is too big.

### Questions about the input

- How many lists? **Up to 20000.** And the total number of values over all lists is **at most 60000**. So the whole input is small; reading it once is enough.
- How big is 1 balance? **From -2·10^9 to 2·10^9** (in paise, negative for an overdraft). The `int` range is -2147483648 to 2147483647, so 1 balance fits in an `int`.
- How big is 1 jump? A balance of 2·10^9 next to a balance of -2·10^9 is a jump of 4·10^9. That does not fit in an `int`. Even a jump of 2147483648 does not. A jump needs 64 bits: `long long` in C++, `long` in Java.
- How short can a list be? **`k = 0` is allowed.** Then the line is `0` and nothing else.

### Questions about the output

- How many lines? **Exactly `q`,** 1 per list, also for the empty ones.
- What is printed for a list without neighbours? **0.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 5 lists of the sample → `25`, `0`, `0`, `0`, `99`.

**Why this example?** It has every length that matters: 4 values, 0 values, 1 value, 2 equal values and 3 values. It has a negative balance, a jump that is a fall (10 to -5) and a jump that is a rise (-5 to 20). An empty list sits in the middle, so a program that crashes on it never prints the last answers.

**Example 2:** the lists `2000000000 -2000000000`, `-2000000000 0 2000000000` and `1500000000 -1500000000 1000000000 -1000000000` → `4000000000`, `2000000000`, `3000000000`.

**Why this example?** Every balance fits in an `int`, but the jumps 4000000000, 3000000000 and 2500000000 do not. Only 2000000000 does. A program that subtracts in `int` gets the 1st and the 3rd answers wrong and still gets the 2nd one right, which makes the bug look random.

**Example 3:** an empty list, the list `-2000000000` and the list `3 3 3 3 4 4` → `0`, `0`, `1`.

**Why this example?** The empty list comes first, so a program that crashes on it prints nothing at all. The 1-value list holds the smallest balance allowed, which no subtraction ever touches. The last list has a single small jump hidden among 0 jumps.

What did our hands do? For each list we looked at day 1 and day 2, then day 2 and day 3, and so on, up to the last 2 days. A list of `k` values has `k - 1` such pairs. For `k = 1` that is 0 pairs; for `k = 0` there are also no pairs. For each pair we wrote down the size of the jump and kept the largest. If we wrote down nothing, the answer was 0.

Observations:

- A list of `k` values has `max(0, k - 1)` neighbour pairs, never a negative number of them.
- The answer starts at 0 and only grows, so a list with no pairs prints 0 without any special case.
- 1 balance fits in 32 bits, but a jump needs 33 bits plus a sign. The subtraction must happen in 64 bits.

### Brute force

Let's first write something we are sure is correct. It follows the definition word for word: look at every pair of positions `(i, j)` in the list and keep `|a[j] - a[i]|` only when `j = i + 1`.

```
for each list a of length k:
    gaps = [ |a[j] - a[i]|  for every i, j with j = i + 1 ]
    print max(gaps), or 0 if gaps is empty
```

This is clearly correct, and in Python it cannot overflow and cannot read past the end. It looks at `k · k` pairs per list, which is slow for a list of 20000 values, so we keep it as a checker for the small tests only.

### Optimal

Walk the neighbours once:

```
best = 0
for i from 0 while i + 1 < k:
    best = max(best, |a[i+1] - a[i]|)      (in 64 bits)
print best
```

Why is this correct? The loop visits exactly the pairs `(0, 1)`, `(1, 2)`, ..., `(k - 2, k - 1)`: it runs while `i + 1 < k`, so the last `i` is `k - 2`. That is every neighbour pair once, and `best` ends as the largest jump. When `k` is 0 or 1, the test `0 + 1 < k` is false at once, the loop does not run, and `best` stays 0, which is the right answer. Each list costs O(k), and all lists together cost O(total values).

The code is 3 lines. Each of its 3 parts has a trap.

**Trap 1: `a.size() - 1` on an empty list.** In C++ many people write the loop bound as the size minus 1:

```
for (int i = 0; i < a.size() - 1; i++)
    best = max(best, llabs(a[i + 1] - a[i]));
```

It works on the 1st list of the sample. **But this gives the wrong answer!** On the 2nd list, the empty one, the program crashes, and the judge never sees the answers after it. Why? `a.size()` is not an `int`. It is a `size_t`, an unsigned type of 64 bits on our machine. Unsigned numbers cannot be negative: they wrap around. So for an empty list, `a.size() - 1` is not -1. It is 0 - 1 wrapped, which is 18446744073709551615. The loop test `0 < 18446744073709551615` is true, and the program reads `a[1]` and `a[0]` of a list that has no elements. An empty `vector` owns no memory at all, so the very first read touches an address near 0 and the operating system stops the program with a segmentation fault (exit code 139). Our judge reports a crash on a signal as a wrong answer.

The comparison `i < a.size() - 1` has a second, quieter problem: `i` is a signed `int` and `a.size() - 1` is unsigned, so C++ turns `i` into an unsigned number before comparing. With `-Wall -Wextra`, GCC warned on the loop line: `comparison of integer expressions of different signedness: 'int' and 'std::vector<long long int>::size_type'`. That warning is exactly the hint you need. Do not silence it with a cast; fix the bound.

The safe forms, from best to worst:

- `for (int i = 0; i + 1 < k; i++)` with a signed `int k`. Nothing is subtracted, so nothing can wrap.
- `for (size_t i = 1; i < a.size(); i++)` and use `a[i] - a[i - 1]`. Again no subtraction from the size.
- `int n = (int) a.size();` first, then `i < n - 1`. Now `n - 1` is a signed -1 for an empty list.

> **Note:** In Java this trap does not exist: `list.size()` and `arr.length` are `int`, so `list.size() - 1` is -1 for an empty list and the loop simply does not run. The trap is a C++ one, because C++ sizes are unsigned. Any time you write `.size() - something` in C++, ask what happens when the container is empty.

**Trap 2: the jump is computed in `int`.** A Java programmer notices that every balance fits in an `int`, stores the list as `int[]`, and writes `int d = Math.abs(a[i + 1] - a[i]);`. **But this gives the wrong answer!** On Example 2 it prints `294967296`, `2000000000`, `2000000000` instead of `4000000000`, `2000000000`, `3000000000`. Let's do the 1st list by hand. `a[1] - a[0] = -2000000000 - 2000000000 = -4000000000`. That is not an `int`, so Java wraps it by adding 2^32 = 4294967296: the result is 294967296. `Math.abs` of that is 294967296, a jump about 14 times too small. In the 3rd list the 3 jumps 3000000000, 2500000000 and 2000000000 become 1294967296, 1794967296 and 2000000000, so the largest is now the last one, 2000000000.

There is an even nastier corner. Take the list `2000000000 -147483648`. The real jump is 2147483648, exactly 1 more than the largest `int`. In `int`, `-147483648 - 2000000000` wraps to -2147483648, the smallest `int`. And `Math.abs(-2147483648)` is still -2147483648: its positive partner 2147483648 does not exist in `int`, so `abs` has nothing to return. Then `Math.max(0, -2147483648)` keeps 0, and the program prints 0 for a jump of over 2 billion. Our edge tests contain this list.

**Trap 3: widening too late.** A C++ programmer knows the answer needs 64 bits, keeps the list as `vector<int>`, and writes `long long d = llabs(a[i + 1] - a[i]);`. `d` is `long long`, and `llabs` takes a `long long`, so it feels safe. **But this gives the wrong answer!** It prints the same wrong numbers as the Java version. The subtraction `a[i + 1] - a[i]` has 2 `int` operands, so it runs in `int` and overflows first. Only the broken result is then widened for `llabs`. In C++ that overflow is undefined behaviour, so the compiler is even free to do something stranger.

The fix for traps 2 and 3 is the same: make the values 64-bit before the subtraction. Store the list as `vector<long long>` or `long[]`. Or widen 1 operand: `(long long) a[i + 1] - a[i]` in C++, `(long) a[i + 1] - a[i]` in Java. Writing the cast around the whole difference, `(long long) (a[i + 1] - a[i])`, is too late again.

> **Note:** An `int` can hold every value of this problem, and still an `int` difference of 2 of them can overflow. The difference of 2 numbers in `[-2·10^9, 2·10^9]` lies in `[-4·10^9, 4·10^9]`. Before you choose a type, write down the range of every expression, not just of the input.

**C++.** Read each list into a fresh `vector<long long> a(k)`. Loop with `for (int i = 0; i + 1 < k; i++)`, take `llabs(a[i + 1] - a[i])` (or `abs`, which has a `long long` version in C++), and keep the maximum in a `long long best = 0`. Collect the answers in 1 string and print once.

**Java.** Read with `BufferedReader` and `StringTokenizer`, parse with `Long.parseLong` into a `long[]`, and use `Math.abs` on a `long` difference. `Math.abs(long)` has the same corner at `Long.MIN_VALUE`, but our differences stay within 4·10^9, very far from it.

**Python.** `range(k - 1)` is empty when `k` is 0 or 1, because Python's `k - 1` is a normal negative number. Integers never overflow. Neither trap exists, which is exactly why the Python version is a good model of what the C++ and Java code must do.

**JavaScript.** A difference of at most 4·10^9 is far below 2^53, so a plain `number` is exact here; no `BigInt` is needed. A loop with `i + 1 < k` handles empty lists.

**C.** `long long` values with `%lld`, and the same signed loop. C has no `size()`, but the same trap appears if you keep a length in `size_t` and write `len - 1`.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the loop bound written without subtracting from an unsigned size, for example `i + 1 < k`?
- Is a new list created for every account, so an old list cannot leak into the next one?
- Are the values (or at least 1 operand of each subtraction) 64-bit before subtracting?
- Does `best` start at 0, so that short lists print 0?
- Does every list, also an empty one, print exactly 1 line?

[[code-tabs]]

The C++ code reads each list into a new `vector<long long>`, walks it with `i + 1 < k`, and keeps the largest `llabs` of a 64-bit difference. The Java code does the same with a `long[]` and `Math.abs`. The Python code needs neither care: its range is empty for short lists, and its integers have no size limit.

## Testing / Reflection

Let's run the code on sample 1 and watch every neighbour pair.

[[visual:gap-dry-run]]

List 1 has 4 values. Its 3 pairs give the jumps |-5 - 10| = 15, |20 - (-5)| = 25 and |18 - 20| = 2, so `best` becomes 15, then 25, and stays 25. List 2 is empty: the loop does not run and 0 is printed. List 3 has 1 value: again no pair, 0. List 4 has 2 equal values: 1 pair with a jump of 0, so 0. List 5 has the jumps 99 and 50, so 99. 5 lists, 5 lines.

### How to catch it on your own machine

Both traps hide on friendly tests. A sample without an empty list never runs `a.size() - 1` on an empty vector, and small balances never overflow. So build 2 tiny inputs on purpose. The 1st is `1` and `0`: 1 empty list. The C++ program with `a.size() - 1` dies on it with exit code 139. Built with `-D_GLIBCXX_DEBUG`, it stopped with the clear message `attempt to subscript container with out-of-bounds index 1, but container only holds 0 elements`. Built with `-fsanitize=address`, it said `AddressSanitizer: SEGV on unknown address` and named the line of the loop. The 2nd input is the list `2000000000 -147483648`, which must print 2147483648; the Java `int` version prints 0. And keep `-Wall -Wextra` on: the signedness warning points straight at trap 1.

**Time complexity:** O(total values). Each value is read once, and each neighbour pair is looked at once.

**Space complexity:** O(k) for the largest list, plus the output.

Interesting observations:

- **Unsigned numbers do not go below 0; they wrap to the top.** 0 - 1 is 18446744073709551615 for a 64-bit `size_t`. That 1 fact explains the crash.
- **A crash is not guaranteed.** Here an empty `vector` has no memory, so the first read faults at once. If the vector had been reused with `clear()`, its old memory would still be there, and the program would read stale values and print a wrong number instead. Undefined behaviour can look like anything.
- **`abs` is not always positive.** The smallest `int` has no positive partner, so `Math.abs(Integer.MIN_VALUE)` and `abs(INT_MIN)` cannot give a positive answer.

How we tested it:

- The pair-by-pair brute force checked every small test.
- Samples 1 and 3 and many hidden tests contain empty lists, in the first, middle and last positions.
- Tests with balances within 10^8 of 2·10^9 and random signs make most jumps pass 2147483647.
- 1 edge test has a jump of exactly 2147483647 (fits) and 1 of exactly 2147483648 (the `Math.abs` corner).
- The largest tests have 20000 lists, or 60000 values in a few long lists, under 1 MiB.

Common mistakes:

- `i < v.size() - 1` (or `i <= v.size() - 1`) without checking for an empty `v` first.
- Storing the balances as `int` and subtracting in `int`.
- Casting the difference after the subtraction: `(long long) (a - b)`.
- Starting `best` at the first jump instead of at 0, which breaks for lists with no jumps.
- Forgetting to print a line for an empty list.

Related problems in this chapter: `abs-of-minimum` (the value whose `abs` does not fit) and `safe-midpoint-search` (another sum, `lo + hi`, that leaves the 64-bit range while every input fits).

Interview follow-ups:

- **What if we want the largest jump between any 2 days, not only neighbours?** That is the largest value minus the smallest value of the list, 1 pass with a running minimum and maximum, still in 64 bits.
- **What if we want the day of the largest jump as well?** Keep the index `i` whenever `best` grows strictly; a tie keeps the earlier day.
- **What if the lists are given as `std::list` or another container without `[]`?** Walk with 2 iterators, `prev` and `cur`, and stop when `cur == end()`. Check `empty()` before taking `begin()` as `prev`, for the same reason as trap 1.

**Revision card:** walk neighbours with `i + 1 < k` (signed), never with `i < v.size() - 1`: for an empty `v` that bound is 18446744073709551615. Keep the values in `long long` / `long` before subtracting: 2 values in `[-2·10^9, 2·10^9]` can be 4·10^9 apart. Start `best` at 0 so short lists need no special case.

**An empty list is a normal input: write every loop bound so that 0 values means 0 rounds, and subtract in 64 bits.**
