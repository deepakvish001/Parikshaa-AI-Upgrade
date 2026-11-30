## Problem

**Given `q` queries, where `1 x` closes a new day with earnings `x` and `2` asks for the best day so far, print the running total after every `1 x`, and the best earnings with their day number after every `2`.**

```
Input:
8
1 300
1 450
2
1 450
1 200
2
1 600
2

Output:
300
750
450 2
1200
1400
450 2
2000
600 5
```

Day 1 earns 300 and day 2 earns 450, so the totals are 300 and 750. The first `2` sees 450 on day 2 as the best. Day 3 also earns 450, a tie, so day 2 stays the best. Day 4 earns 200. Day 5 earns 600, the new best, and the total becomes 2000.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **Every query prints exactly 1 line.** A `1 x` prints 1 number. A `2` prints 2 numbers on the same line, with 1 space between them. So the output has exactly `q` lines.
- **Days and queries are counted differently.** Only a `1 x` query makes a new day. In the sample, the earnings 600 come in query 7, but it is only the 5th day, so the answer is `600 5`, not `600 7`.
- **A tie keeps the earlier day.** If 2 days earn the same best amount, the day with the smaller number wins.
- **The first query is always `1 x`.** So a `2` never arrives before there is at least 1 day, and the best day always exists.
- **Nothing is ever undone.** Days are only added. The total only grows, and the best only grows or stays.

The shape of the solution, before we know it:

```
read q -> for each query: update a few numbers -> print 1 line -> make sure every line really leaves the program
```

That last step looks silly. It is the whole lesson of this problem.

> **Note:** This chapter is about the template you paste at the top of every solution: fast input, fast output, and the 2 or 3 lines that make output actually appear. The logic here is easy on purpose. The tempting wrong solutions fail on output, not on logic.

### Questions about the input

- How many queries? **Up to 10^5.** So up to 10^5 lines to read and 10^5 lines to print.
- How big are the earnings of 1 day? **From 1 to 10^9.** 1 value fits in an `int`, which holds up to 2147483647.
- How big is the total? Up to 10^5 days of 10^9 each, so up to 10^14. That does not fit in an `int`. Even 3 days of 10^9 make 3 · 10^9, already past the limit. The total needs `long long` in C++ and `long` in Java.

### Questions about the output

- How many lines? **Exactly `q`.** The judge compares your output with the expected one line by line.
- What separates the 2 numbers of a `2` answer? **1 space.** What separates the answers? **A line break.** Mixing these 2 up is a wrong answer, even when every number is right.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 8 queries of the sample → `300`, `750`, `450 2`, `1200`, `1400`, `450 2`, `2000`, `600 5`.

**Why this example?** It has a tie (days 2 and 3 both earn 450), and the tie must keep day 2. It has a new best that arrives late (600 on day 5). And it has `2` queries between the days, so the day number and the query number drift apart.

**Example 2:** 3 days of 1000000000 each, then `2` → `1000000000`, `2000000000`, `3000000000`, `1000000000 1`.

**Why this example?** Each day fits in an `int`, but the 3rd total is 3000000000, past 2147483647. All 3 days tie, so the best day must stay day 1.

**Example 3:** `1 5`, then `2`, then `2` again → `5`, `5 1`, `5 1`.

**Why this example?** 2 queries of type `2` in a row. Nothing changes between them, so both print the same line. It also shows the shortest possible output where a line holds 2 numbers.

What did our hands do? After each new day we added it to the running total. We also compared it with the best so far, and we only moved the best when the new day was strictly bigger. We never looked back at old days.

Observations:

- We only need 4 numbers: the current day number, the total, the best earnings and the day of the best.
- A new day changes the best only if it is strictly bigger. "Equal" must not move it, or the later day would win a tie.
- The day number is a separate counter. It moves on `1 x` queries only.

### Brute force

Let's first write something we are sure is correct. It follows the definition word for word.

```
days = empty list
for each query:
    if it is "1 x": append x to days; print the sum of the whole list
    if it is "2":   walk days from day 1; keep the first day with the largest value; print it
```

This is clearly correct. But each query walks the whole list. With 10^5 queries that is about 10^5 · 10^5 / 2 = 5 · 10^9 steps. That is far too slow for a 1 second limit. We keep it in Python as a checker for the small tests only.

### Optimal

The 4 numbers from our observations are enough.

```
day = 0, total = 0, best = 0, best_day = 0
query "1 x": day = day + 1; total = total + x
             if x > best: best = x; best_day = day
             print total
query "2":   print best, a space, best_day
```

Why is this correct? After every `1 x`, `total` is the sum of all days so far, because each day is added exactly once. For the best day, think of the days in order. `best` starts at 0, and every real day earns at least 1, so day 1 always becomes the first best. After that, `best` is replaced only by a strictly bigger value. So `best` is always the maximum, and `best_day` is the first day that reached it: a later day with the same value fails the test `x > best` and changes nothing. Each query is O(1) work.

Now the part this chapter is really about: printing.

Here is the tempting wrong turn. A Java programmer learns that `System.out.println` is slow, so they switch to a `PrintWriter` over a `BufferedWriter`, exactly as their senior showed them:

```
PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
```

They change every `System.out.println(...)` to `out.println(...)`, run the sample in their head, and submit. **But this gives the wrong answer!** On sample 1 the program prints nothing at all. Not a wrong number: 0 bytes.

Why? A `BufferedWriter` is a box in memory. `out.println(total)` puts the text into the box and returns at once. The box is emptied into the real output only when it is full, or when someone calls `flush()` or `close()`. Our sample output is 41 characters, and the box holds 8192 characters by default. So the box never fills, `main` returns, the JVM exits, and the box is thrown away with everything in it. Java does not flush a `PrintWriter` for you on exit.

On a big test the bug looks different, which makes it confusing. On our test with 60000 queries the right output is 886824 bytes. The same program printed 876544 bytes. Every time the box filled up, it was emptied, so most lines came out. Only the last part, still sitting in the box at the end, was lost. The judge says "wrong answer" in both cases, but in the first case your output is empty and in the second it is cut off in the middle of a line.

The fix is 1 line at the end of `main`: `out.flush();` (or `out.close()`, which flushes and then closes). Another safe pattern is try-with-resources, `try (PrintWriter out = new PrintWriter(...)) { ... }`, which closes the writer when the block ends.

> **Note:** If your Java program prints nothing on the judge, or stops in the middle of a line, look for a missing `flush()` first. The same happens if you call `System.exit(0)` before flushing: `System.exit` ends the JVM, and a `PrintWriter` that was never flushed loses its box. We checked it: `out.println(5); System.exit(0);` prints 0 bytes.

The second trap is the separator. Someone builds the output with `cout << total << ' ';` because the numbers "look nicer on 1 line" in the terminal. Every number is right. But the judge expects `q` lines and gets 1 long line, so it is a wrong answer. Inside a `2` answer the space is correct; between answers it must be `'\n'`. The judge here forgives spaces at the end of a line, but never a missing line break.

The third trap is the type. Each day fits in an `int`, so `int total` feels natural. On Example 2 the 3rd total, 3000000000, is past 2147483647. It wraps around by 2^32 = 4294967296 and prints as 3000000000 - 4294967296 = -1294967296. In C++ signed overflow is undefined behaviour, so do not even rely on the wrap; in Java it always wraps. `best` itself never passes 10^9, so only the total needs 64 bits, but making both `long long` costs nothing.

**C++.** The template is 2 lines at the top of `main`:

```
ios::sync_with_stdio(false);
cin.tie(nullptr);
```

The first line lets `cin` and `cout` use their own fast buffers instead of staying in step with C's `scanf` and `printf`. After it, never mix `printf` with `cout` (or `scanf` with `cin`) in the same program: they keep separate buffers, and the output can come out in the wrong order. The second line stops `cin` from flushing `cout` before every read. Then print with `'\n'`, not `endl`. `endl` is `'\n'` plus a flush. A flush is a `write` system call to the operating system. We counted them with `strace` on a test with 10^5 queries: the `endl` version made 100000 `write` calls, the `'\n'` version made 1. It was about 3 times slower on our machine (about 45 ms against 15 ms). That is still far inside 1 second, so `endl` is not wrong here, only wasteful. When `main` returns, `cout` is flushed for you, so the C++ reference needs no explicit flush.

> **Note:** `cin.tie(nullptr)` is safe on a judge like ours, because the whole input is there from the start. In an interactive program, where the judge answers only after it sees your question, keep the tie or flush yourself, so that your question is really sent before you wait for the answer.

**Java.** Read with `BufferedReader` and split lines into tokens with `StringTokenizer`. The reference keeps a small `next()` helper that reads a new line whenever the current one has no more tokens. Print with `PrintWriter` over a `BufferedWriter`, and end `main` with `out.flush()`. `System.out.println` for every line is also correct, because `System.out` is flushed on exit; it was slower on our machine (about 380 ms against 270 ms for the `PrintWriter` version on 10^5 lines), but inside the limit. `long` holds the total.

**Python.** Read everything with `sys.stdin.buffer.read().split()`, collect the lines in a list, and write them once with `sys.stdout.write("\n".join(out) + "\n")`. Python flushes `sys.stdout` at normal exit. Integers never overflow.

**JavaScript.** Read all of stdin with `fs.readFileSync(0, "utf8")`, push the lines into an array, and write them once. The total is at most 10^14, below 2^53, so a plain `number` stays exact and no `BigInt` is needed.

**C.** `scanf` and `printf` with `%lld` for the total. When the output goes to a pipe or a file, `printf` is fully buffered, and returning from `main` flushes it.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does the day counter move only on `1 x` queries?
- Is the test `x > best`, strictly bigger, so a tie keeps the earlier day?
- Is the total `long long` (C++) or `long` (Java)?
- Does every answer end with `'\n'`, and does a `2` answer have exactly 1 space between its 2 numbers?
- Java: is `out.flush()` the last line of `main`? C++: is it `'\n'`, not `endl`, and no `printf` mixed in?

[[code-tabs]]

The C++ code starts with the 2 template lines, keeps the 4 numbers in local variables, and prints each answer with `cout << ... << '\n'`. The buffer is flushed once, when `main` returns. The Java code reads tokens with `BufferedReader` and `StringTokenizer`, prints with `out.println`, and flushes at the end. The Python version collects the lines and writes them in 1 call.

## Testing / Reflection

Let's run the code on sample 1 and watch the 4 numbers change.

[[visual:tiffin-dry-run]]

Query 1 closes day 1 with 300: the total is 300 and the best is 300 on day 1. Query 2 closes day 2 with 450, a strictly bigger value, so the best moves to day 2 and the total is 750. Query 3 is a `2` and prints `450 2`. Query 4 closes day 3 with 450 again. The test `450 > 450` is false, so the best stays on day 2; the total is 1200. Query 5 closes day 4 with 200: total 1400. Query 6 prints `450 2` again. Query 7 closes day 5 with 600, the new best, and the total is 2000. Query 8 prints `600 5`: the day is 5, even though it was query 7.

### How to catch it on your own machine

A missing flush is easy to see before the judge sees it, if you look for it. Save sample 1 as `in1.txt` and count the bytes your program prints:

```
javac Main.java
java Main < in1.txt | wc -c
```

The right program prints `41`. The program without `flush()` prints `0`. Then run it on a big generated input and compare the number of lines with `q`, using `wc -l`. A line count that is a little short, or a last line that stops in the middle of a number, is the cut-off version of the same bug. Make this 1 command part of your routine for every Java solution that uses a `PrintWriter`.

**Time complexity:** O(q). Each query does a constant amount of work: 1 read, at most 3 updates, 1 line of output.

**Space complexity:** O(1) for the 4 numbers. The output itself is O(q) characters; C++ and Java keep a fixed-size buffer of it, and Python and JavaScript keep the whole list of lines.

Interesting observations:

- **A buffer is a promise, not a delivery.** Text you "printed" into a buffer is not output yet. It becomes output only when the buffer is flushed.
- **The bug changes shape with the size.** Small output: nothing at all. Big output: almost everything, cut off near the end. Both are the same missing `flush()`.
- **`endl` is slow but correct; a missing flush is fast but wrong.** Learn which one each language needs: C++ flushes `cout` on return from `main`, Java does not flush your `PrintWriter`.
- **The judge reads lines.** The right numbers with the wrong separators are a wrong answer.

How we tested it:

- The brute force, which keeps every day in a list, checked every small test.
- Samples and edge tests with tiny outputs catch the missing flush, because the whole output stays in the buffer.
- Tests with earnings close to 10^9 push the total past 2147483647 within 3 days, which catches an `int` total. 1 edge test crosses the limit by exactly 1: 2147483647, then 2147483648.
- Tests with only 3 distinct values make many ties, which catches `x >= best`.
- Tests with 9 queries of type `2` for every day make most lines hold 2 numbers.
- The largest tests have 10^5 queries and stay under 1 MiB of input and of output.

Common mistakes:

- No `out.flush()` or `out.close()` at the end of a Java program that uses `PrintWriter`.
- Calling `System.exit(0)` before the flush.
- Printing answers separated by spaces instead of line breaks.
- Counting queries instead of days for the day number.
- Using `>=` so that a tie moves the best to the later day.
- Keeping the total in `int`.

Related problems in this chapter: `names-after-count` (reading whole lines after a number) and `big-table-output` (a much bigger output, where separators and 64-bit cells decide the verdict).

Interview follow-ups:

- **What if the program must answer each query before the next one is given (an interactive judge)?** Then a buffer that waits until the end is a bug of a new kind: the judge waits for your answer, and your answer waits in the buffer. Flush after every answer: `cout << ans << endl;` or `cout.flush()` in C++, `out.flush()` after each `println` in Java, `print(ans, flush=True)` in Python. Here `endl` is exactly right.
- **What if a query `3 k` asks for the total of the last `k` days?** Keep a list of running totals, `pre[d]` = total of days 1 to `d`. The answer is `pre[day] - pre[day - k]`, still O(1) per query, and the list costs O(q) memory.
- **What if a tie should go to the later day instead?** Change the test to `x >= best`. That single character is the whole difference, which is why our tests have so many ties.

**Revision card:** for "1 line per query", keep the state in a few variables, use `long long` / `long` for totals, and print with the template: C++ `sync_with_stdio(false)`, `cin.tie(nullptr)` and `'\n'`; Java `PrintWriter` with `out.flush()` as the last line; Python 1 `sys.stdout.write`. A Java program that prints nothing almost always forgot to flush.

**Every line you print has to leave the program: in Java that means `out.flush()` before `main` ends.**
