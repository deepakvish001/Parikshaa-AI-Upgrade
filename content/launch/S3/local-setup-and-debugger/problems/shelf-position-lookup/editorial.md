## Problem

**Given the prices of `n` jars on a shelf and `q` questions, print the price of jar `p` for every question `1 p`, and the total price of jars `l` to `r` for every question `2 l r`.**

```
Input:
5 5
40 15 70 25 50
2 1 5
1 5
2 2 4
1 1
2 3 3

Output:
200
50
110
40
70
```

All 5 jars together cost 40 + 15 + 70 + 25 + 50 = 200. Jar 5 costs 50. Jars 2, 3 and 4 cost 15 + 70 + 25 = 110. Jar 1 costs 40. The range from jar 3 to jar 3 is just jar 3, which costs 70.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The jars are numbered from 1.** The first price in the input is jar 1, the last is jar `n`. Arrays in C++, Java and Python start at index 0. This difference is the heart of the problem.
- **There are 2 kinds of questions.** `1 p` asks for 1 price. `2 l r` asks for the total of a stretch of jars, both ends included.
- **A range can be just 1 jar.** When `l = r`, the answer is the price of that jar.
- **A range can touch both ends of the shelf.** `l = 1` and `r = n` are allowed, and they are exactly where off-by-one bugs live.
- **The shelf never changes.** No question adds, removes or changes a jar. So any work we do once at the start stays valid for every question.

The shape of the solution, before we know it:

```
read the prices -> do some work once -> answer each question fast
```

> **Note:** This chapter is about working on your own machine: compiling, running with `< in.txt`, and using tools that catch bugs before the judge does. This problem is simple on purpose. Its tempting wrong solutions have exactly the bugs those tools are built for.

### Questions about the input

- How many jars and questions? **Up to 2 · 10^5 of each.**
- How big is 1 price? **From 1 to 10^9.** One price fits in an `int`, which holds up to 2147483647.
- How big is a total? This is the first trap. 2 · 10^5 jars of 10^9 each make 2 · 10^14. Even 3 jars of 10^9 make 3 · 10^9, already past the `int` limit. So totals need `long long` in C++ and `long` in Java.

### Questions about the output

- How many lines? **`q`.** 1 line per question, in the order of the questions.
- What is printed? **1 whole number per line**: a price, or a total.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 5 jars `40 15 70 25 50` and the 5 questions above → `200 50 110 40 70`.

**Why this example?** It has both kinds of questions. It has a range over the whole shelf, `2 1 5`, which touches jar 1 and jar `n` at the same time. It has a range of length 1, `2 3 3`, and point questions at both ends, `1 1` and `1 5`.

**Example 2:** 3 jars of 1000000000 each, questions `2 1 3`, `2 2 3`, `1 2` → `3000000000 2000000000 1000000000`.

**Why this example?** Each price fits in an `int`, but the total of all 3 does not. A program that adds in `int` gets garbage here, and you will see below that it is a strange kind of garbage: one answer is wrong and another one is right by luck.

**Example 3:** 4 jars `9 9 9 9`, questions `2 4 4`, `2 1 4`, `1 4`, `2 1 1` → `9 36 9 9`.

**Why this example?** Every question touches an end of the shelf. `2 4 4` and `1 4` use the last jar. `2 1 4` and `2 1 1` start at the first jar. If an index is off by 1 anywhere, at least 1 of these 4 answers breaks.

What did we do by hand for Example 1? For `2 2 4` we added 15, 70 and 25. But for `2 1 5` we had already added 40, 15, 70 and 25 on the way. A shopkeeper would soon write the running total under each jar: 40, 55, 125, 150, 200. Then "jars 2 to 4" is "the total up to jar 4, minus the total up to jar 1": 150 - 40 = 110. No adding at all.

Observations:

- The total of jars 1 to `i` can be computed for every `i` in 1 pass.
- The total of jars `l` to `r` is (total of 1 to `r`) minus (total of 1 to `l - 1`).
- When `l = 1`, we need "the total of 0 jars", which is 0. Keeping that 0 in the array saves an `if`.

### Brute force

Let's first write something we are sure is correct. It follows the definition word for word.

```
for each question:
    if it is "1 p": print a[p]
    if it is "2 l r":
        total = 0
        for jar = l to r: total += a[jar]
        print total
```

This is clearly correct. But a range question can cover all `n` jars. Our anti tests have 2 · 10^5 jars and 5 · 10^4 questions that each cover almost the whole shelf. That is about 10^10 additions. We timed this version in C++ at about 4 seconds, against a limit of 1 second. We keep it in Python as a checker for small tests.

> **Note:** The brute force adds the same jars again for every question. Jars 1 to 4 are added for `2 1 5`, and again for `2 2 4`, and again for the next question. Adding them once and keeping the running totals is the whole idea of a prefix sum.

### Optimal

Here is the plan.

```
pre[0] = 0
for i = 1 to n: pre[i] = pre[i - 1] + a[i]
question "1 p":   print a[p]
question "2 l r": print pre[r] - pre[l - 1]
```

Why is this correct? By the loop, `pre[i]` is `a[1] + a[2] + ... + a[i]`. Write out `pre[r]` and `pre[l - 1]` one above the other:

```
pre[r]     = a[1] + ... + a[l - 1] + a[l] + ... + a[r]
pre[l - 1] = a[1] + ... + a[l - 1]
```

Every jar before `l` appears in both, so it cancels in the subtraction. What stays is `a[l] + ... + a[r]`, exactly the answer. When `l = 1`, `pre[l - 1]` is `pre[0] = 0`, so the formula still works.

Now let's count slots, because this is where most people slip. `pre` has an entry for `i = 0, 1, 2, ..., n`. That is **`n + 1` entries**, not `n`. The same goes for a 1-based array of prices: `a[1]` to `a[n]` need indexes up to `n`, so the array needs `n + 1` slots, and slot 0 stays unused.

Here is the tempting wrong turn. Someone writes `vector<long long> a(n), pre(n);` out of habit, because "there are `n` jars". They read the prices into `a[0..n-1]`, build `pre[i] = pre[i - 1] + a[i - 1]` for `i` from 1 to `n - 1`, and answer `pre[r] - pre[l - 1]`. They test with sample 1 in their head, see that `2 2 4` gives `pre[4] - pre[1] = 150 - 40 = 110`, and submit. **But this gives the wrong answer!** The question `2 1 5` reads `pre[5]`, and `pre` has only the slots 0 to 4. `pre[5]` is 1 slot past the end of the vector.

What happens then? In C++, `operator[]` on a `vector` does not check the index. It simply reads the 8 bytes that come after the last element in memory. Those bytes belong to something else: the heap's own bookkeeping, or another vector. On our machine that program printed `101537` for `2 1 5`. It did not crash and it did not warn. On a different machine, or with a different `n`, it prints a different garbage number. That is the worst kind of bug: the program looks like it works, and the answer is only wrong for questions that end at jar `n`.

> **Note:** Reading past the end of a C++ array or `vector` with `[]` is undefined behaviour. Usually it reads a neighbour's bytes and goes on quietly. A crash happens only if the address is far enough to leave the memory your program owns. "It did not crash" proves nothing.

The second trap is the type. Each price fits in `int`, so it feels natural to write `vector<int> pre(n + 1)`. On Example 2 the totals should be 1000000000, 2000000000 and 3000000000. The third one is past 2147483647. In practice it wraps around by 2^32 = 4294967296 and becomes 3000000000 - 4294967296 = -1294967296. So `2 1 3` prints `-1294967296`.

Now the strange part. The question `2 2 3` computes `pre[3] - pre[1]` = -1294967296 - 1000000000 in `int`. That also overflows, and wraps around by 2^32 in the other direction: -2294967296 + 4294967296 = 2000000000. That is the right answer! When the true answer fits in an `int`, the 2 wrap-arounds cancel. When it does not, nothing can save it. So an `int` prefix passes many small tests and fails only when a single answer passes 2147483647. That is why our tests have long ranges of large prices. In C++ signed overflow is also undefined behaviour, so the compiler may do something stranger than wrapping; never rely on the wrap.

**C++.** The reference uses `vector<long long> a(n + 1, 0), pre(n + 1, 0);`, reads the prices into `a[1..n]` and builds `pre` in the same loop. A range is `pre[r] - pre[l - 1]`, computed in `long long`. The output goes into 1 `string` and is printed once.

**Java.** The same plan with `long[] a = new long[n + 1]` and `long[] pre = new long[n + 1]`. Java arrays start full of zeros, so `pre[0] = 0` is free. Java does check indexes: reading `pre[n]` from an array of length `n` throws `ArrayIndexOutOfBoundsException` at once, so in Java the size bug is a runtime error, not a silent garbage number. Java `int` overflow is not undefined: it always wraps, which makes the `int` total silently wrong in exactly the same cases as in C++. The reference reads numbers with a small reader on a `DataInputStream` and builds the output in a `StringBuilder`.

**Python.** Integers never overflow, and a list index past the end raises `IndexError`. The reference still uses 1-based lists of length `n + 1`, so the code matches the C++ and Java code line by line.

**JavaScript.** The largest total is 2 · 10^14, below 2^53, the limit for exact whole numbers in a JavaScript `number`. So plain numbers are enough and no `BigInt` is needed.

**C.** The same plan with 2 arrays of `n + 1` `long long` from `calloc`, which fills them with zeros.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Do `a` and `pre` both have `n + 1` slots, indexes 0 to `n`?
- Is `pre[0]` equal to 0 before the loop?
- Are the totals `long long` (C++) or `long` (Java), and is the subtraction done in that type?
- Does `2 1 r` use `pre[0]`, and does `2 l n` use `pre[n]`?
- Is the question type read before deciding how many numbers follow it?

[[code-tabs]]

The C++ code reads the prices into a 1-based `vector<long long>` with `n + 1` slots and builds the running total in the same loop. Each question is 1 line of work: `a[p]`, or `pre[r] - pre[l - 1]`. The Java code does the same with 2 `long[]` arrays and a `StringBuilder`. The Python version is the same plan with lists.

## Testing / Reflection

Let's run the code on sample 1 and watch the running totals grow and the questions read them.

[[visual:shelf-dry-run]]

The loop fills `pre` as 0, 40, 55, 125, 150, 200. Question `2 1 5` reads `pre[5] - pre[0]` = 200 - 0 = 200: the last slot and the first slot together, the 2 places a wrong size breaks. Question `1 5` reads `a[5]` = 50. Question `2 2 4` reads `pre[4] - pre[1]` = 150 - 40 = 110. Question `1 1` reads `a[1]` = 40. Question `2 3 3` reads `pre[3] - pre[2]` = 125 - 55 = 70, which is just jar 3.

### How the tools catch it

Both wrong programs above pass a quick look, and both fail silently on a plain run. Here is how your own machine finds them, before the judge does. Save the input of sample 1 as `in1.txt`, and sample 2 as `in2.txt`.

First, warnings. `g++ -Wall -Wextra main.cpp` prints nothing for either bug. A warning flag reads the code; it cannot know that `r` will be 5 at run time. So warnings are necessary, but not enough.

Second, AddressSanitizer. Compile the wrong-size program with `-g -fsanitize=address,undefined` and run it on sample 1:

```
g++ -std=c++17 -g -Wall -Wextra -fsanitize=address,undefined main.cpp -o main
./main < in1.txt
```

It stops at the first bad read and prints (trimmed):

```
ERROR: AddressSanitizer: heap-buffer-overflow on address 0x504000000078
READ of size 8 at 0x504000000078 thread T0
    #0 in main main.cpp:26
0x504000000078 is located 0 bytes after 40-byte region
```

Read it slowly. "READ of size 8" is 1 `long long`. "0 bytes after 40-byte region" means right after a block of 40 bytes, which is 5 `long long`: the `pre` vector with its 5 slots. Line 26 is `out += to_string(pre[r] - pre[l - 1]);`. That is the whole bug report.

Third, the debug mode of the C++ library. Compile with `-D_GLIBCXX_DEBUG` instead, and `operator[]` checks every index:

```
Error: attempt to subscript container with out-of-bounds index 5, but
container only holds 5 elements.
```

This one even names the index and the size.

Fourth, the same sanitizer flags on the `int` program and sample 2 report the overflow at the line where it happens:

```
main.cpp:14:29: runtime error: signed integer overflow: 2000000000 + 1000000000 cannot be represented in type 'int'
```

That is the line `pre[i] = pre[i - 1] + a[i];`, at the moment the 3rd total is built.

Finally, the debugger. Compile with `-g`, start `gdb ./main`, type `break 26` and `run < in1.txt`. When it stops at the first range question, `print r` shows `5`, `print pre.size()` shows `5`, and `print pre` shows `{0, 40, 55, 125, 150}`. Seeing that `r` equals the size is the bug, found in 3 commands.

> **Note:** The sanitizers make the program slower and use more memory, so they are for your machine, not for submitting. A good habit for this whole module: run every sample once with `-fsanitize=address,undefined` before you submit.

**Time complexity:** O(n + q). Building the running totals is 1 pass over the `n` jars. Each question is 1 array read or 1 subtraction, O(1).

**Space complexity:** O(n) for the 2 arrays of `n + 1` numbers.

Interesting observations:

- **A prefix array over `n` items has `n + 1` entries.** The extra slot is `pre[0] = 0`, the total of no jars.
- **The 2 ends are the danger.** `l = 1` uses slot 0, and `r = n` uses the last slot. Test them both, every time.
- **An `int` total can be right by luck.** Wrapped totals still give the right difference when the answer itself fits in an `int`. A test with 1 huge answer is what exposes it.
- **C++ does not check `[]`; Java and Python do.** The same size bug is garbage in C++, an exception in Java and Python.

How we tested it:

- The brute force, which adds every range jar by jar, checked every small test.
- Every generated test has at least 1 range question that ends at jar `n`, which catches the `n`-slot vector.
- Prices close to 10^9 with long ranges push the totals past 2147483647 and past 2^32.
- 2 · 10^5 small prices with 5 · 10^4 long ranges catch the loop per question.
- A shelf of 90000 jars of 10^9 each gives the biggest totals that fit in a 1 MiB input.

Common mistakes:

- `vector<long long> pre(n)` instead of `pre(n + 1)`.
- Mixing 0-based storage with the 1-based formula `pre[r] - pre[l - 1]`.
- Keeping the totals in `int`, or computing the difference in `int`.
- Forgetting that `l = r` is allowed.
- Adding the range again for every question.

Related problems in this chapter: `reset-per-case-tally` (an array that must be cleaned between test cases) and `overflowing-area-total` (more totals that pass the `int` limit).

Interview follow-ups:

- **What if a question can also change the price of 1 jar?** Then every `pre[i]` from that jar onwards changes, so rebuilding is O(n) per change. A Fenwick tree or a segment tree does both a change and a range total in O(log n).
- **What if the shelf is a grid of `n × m` boxes and a question asks for a rectangle?** Use a 2D prefix with an extra row 0 and column 0, so `(n + 1) × (m + 1)` slots. The rectangle is 4 lookups: `P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]`.
- **What if you want to avoid slot 0?** You can, with a 0-based `pre` of size `n` and `if (l == 1)` branches. The extra slot is simpler and leaves fewer places for an off-by-one.

**Revision card:** for "the price at `p`" and "the total of `l..r`", build `pre[0..n]` once, with `n + 1` slots and `pre[0] = 0`, in `long long` or `long`. A range is `pre[r] - pre[l - 1]`. Before you submit, run the samples with `-fsanitize=address,undefined` or `-D_GLIBCXX_DEBUG`, and test `l = 1` and `r = n`.

**Give the prefix array `n + 1` slots, keep the totals in 64 bits, and let the sanitizer test both ends of the shelf for you.**
