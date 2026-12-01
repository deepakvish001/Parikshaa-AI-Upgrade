## Problem

**Given `n` daily entries of a credit notebook, print the balance after each day, and then the highest balance together with the first day it was reached.**

```
Input:
6
300 -120 450 -630 630 -200

Output:
300
180
630
0
630
430
630 3
```

The balance starts at 0. After day 1 it is 300, then 300 - 120 = 180, then 180 + 450 = 630, then 630 - 630 = 0, then 0 + 630 = 630, and finally 630 - 200 = 430. The highest balance is 630. It happens on day 3 and again on day 5, and the first of those is day 3. So the last line is `630 3`.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The balance starts at 0, but 0 is not a day.** The answer talks only about the balances after day 1, day 2, and so on up to day `n`.
- **An entry can be positive, negative or 0.** So the balance can go up, go down, or stay the same. It can also go below 0, when Pinky pays in advance.
- **The best is the highest of the `n` balances.** If every balance is negative, the best is a negative number.
- **Ties go to the first day.** The same highest balance can appear on many days. We must print the earliest one.
- **The output is exactly `n + 1` lines.** First the `n` balances, 1 per line, then 1 line with 2 numbers. Nothing else may appear on standard output.

The shape of the solution, before we know it:

```
read n and the entries -> walk the days once -> print n balances and 1 answer line
```

> **Note:** This chapter is about the template you paste at the top of every solution: fast input, fast output, and a safe place for debug lines. The task here is small on purpose. Its real trap is not the maths. It is a line you print while checking your own code and forget to remove.

### Questions about the input

- How many days? **Up to 10^4.** That is small. Speed is not the problem here.
- How big is 1 entry? **From -10^9 to 10^9.** One entry fits in an `int`, which holds up to 2147483647.
- How big can a balance get? 10^4 days of 10^9 each make 10^13. Even 3 days of 10^9 make 3 · 10^9, which is already past the `int` limit. So the balance needs `long long` in C++ and `long` in Java.

### Questions about the output

- How many lines? **`n + 1`.** Not `n`, not `n + 2`.
- What is on the last line? **2 integers**: the best balance and its first day, with 1 space between them.
- Does the judge read anything besides standard output? **No.** It compares standard output with the expected answer, line by line. What you write to standard error is not compared. We will use this fact a lot.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 6 entries `300 -120 450 -630 630 -200` → balances `300 180 630 0 630 430`, last line `630 3`.

**Why this example?** The best balance 630 appears twice, on day 3 and on day 5. A program that keeps the last day instead of the first one prints `630 5`. The balance also comes back to exactly 0 on day 4, which reminds us that 0 is a normal balance and not a special value.

**Example 2:** the 3 entries `-50 -20 30` → balances `-50 -70 -40`, last line `-40 3`.

**Why this example?** Every balance is below 0. A program that starts its best at 0, the opening balance, never finds a bigger balance and prints `0 0`. But 0 is not one of the 3 balances, and there is no day 0. The correct best is -40, on day 3.

**Example 3:** the 4 entries `1000000000 1000000000 1000000000 -1000000000` → balances `1000000000 2000000000 3000000000 2000000000`, last line `3000000000 3`.

**Why this example?** Each entry fits in an `int`, but the balance after day 3 does not. A program that keeps the balance in `int` prints a negative number on day 3.

What did we do by hand? We kept 1 number, the balance, and changed it once per day. We wrote it down after each day. On the side we remembered the best balance so far and its day. When a new balance was bigger, we crossed out the old best. When it was only equal, we kept the old one, because the old day came first.

Observations:

- 1 pass over the days is enough. Each day needs O(1) work.
- The best must start from a real balance, the one after day 1, and never from the opening 0.
- Only a strictly bigger balance may replace the best. An equal one must not.

### Brute force

Let's first write something we are sure is correct. It follows the definition word for word.

```
balances = []
bal = 0
for each entry x: bal += x, append bal to balances
best = max(balances)
day = (position of the first best in balances) + 1
print every balance, then best and day
```

This is clearly correct. `max` looks at every balance, and a search from the left finds the first position of the best, so ties are handled for free. It needs 2 passes and a list of `n` numbers. For 10^4 days that is nothing. We keep it in Python as the checker for the small tests.

> **Note:** For this problem the brute force is fast enough to submit. That is fine. The point of the chapter is somewhere else: how you print. A fast, correct idea still fails if the printing is wrong.

### Optimal

Here is the 1-pass plan.

```
bal = 0, best = 0, bestDay = 0
for i = 1 to n:
    read x
    bal += x
    append bal to the output
    if bestDay == 0 or bal > best: best = bal, bestDay = i
append "best bestDay" to the output
print the output once
```

Why is this correct? After day `i`, `best` is the highest balance among days 1 to `i`, and `bestDay` is the first day with that balance. On day 1, `bestDay == 0` is true, so day 1 becomes the best, whatever its balance is. On a later day, a strictly bigger balance becomes the new best with the new day. An equal balance does not change anything, so the earlier day stays. A smaller one changes nothing either. So after the last day, `best` and `bestDay` are exactly the answer.

Here is the tempting wrong turn. Many people write `long long best = 0;` and then `if (bal > best)`. It looks natural: the balance starts at 0, so the best starts at 0. They test with Example 1, where the best is 630, and it works. **But this gives the wrong answer!** On Example 2 no balance is above 0, so the `if` never fires. The program prints `0 0`. That line claims a balance that never happened on a day that does not exist. The fix is the `bestDay == 0` check, or starting `best` from the balance after day 1.

The second wrong turn is `>=` instead of `>`. With `>=`, day 5 in Example 1 has 630, which is equal to the best, so the day moves to 5. The output becomes `630 5`. The statement asks for the first day, so `>` is the right comparison.

The third wrong turn is a loop that runs 1 time too few. Someone writes `for (int i = 1; i < n; i++)`, mixing a 1-based start with a 0-based end. On Example 1 it reads only 5 entries and prints 5 balances and `630 3`. The answer has 6 lines instead of 7, so it is wrong. With `n = 1` the loop does not run at all.

Now the trap the chapter is really about. While you write this code, you want to see what happens on each day. So you add a line like this inside the loop:

```
cout << "day " << i << ": x=" << x << " bal=" << bal << " best=" << best << "\n";
```

On your machine this is very useful. You see every step and you find the bug with `>=` in a minute. Then you submit, and the program prints this on Example 1:

```
day 1: x=300 bal=300 best=300
day 2: x=-120 bal=180 best=300
day 3: x=450 bal=630 best=630
day 4: x=-630 bal=0 best=630
day 5: x=630 bal=630 best=630
day 6: x=-200 bal=430 best=630
300
180
630
0
630
430
630 3
```

The last 7 lines are perfect. But the judge does not know which lines are "real". It compares the whole standard output with the expected 7 lines. The first line it sees is `day 1: x=300 bal=300 best=300`, and the expected first line is `300`. Wrong answer, on every test, even the samples. The debug lines come first here because they are printed at once, while the answers wait in a string until the end.

The fix is not "remember to delete the debug line". People forget. The fix is to print debug to the other output stream, **standard error**. Every program has 2 output streams. Standard output is `cout` in C++, `System.out` in Java and `print` in Python. Standard error is `cerr` (or its buffered twin `clog`) in C++, `System.err` in Java and `print(..., file=sys.stderr)` in Python. In a terminal both show up on your screen, so while you develop nothing changes. But the judge reads only standard output.

We checked this on our judge, not just in theory. Our C++ and Java references print 1 debug line per day to standard error, exactly the line above, and they still pass every test. On the largest test that is about 600 KB of debug text, and the verdict is still accepted.

> **Note:** Standard error is not compared, but it is not free. It still takes time to write, and on our judge standard output and standard error together may not pass 1 MiB. We measured it: the same reference printing its debug line 4 times per day writes about 2.4 MB to standard error and gets "output limit exceeded" on the largest test. So keep debug short, or switch it off.

How do you switch it off without deleting it? The usual template line is a macro that exists only on your machine:

```
#ifdef LOCAL
#define dbg(x) cerr << #x << " = " << (x) << '\n'
#else
#define dbg(x)
#endif
```

You compile at home with `g++ -DLOCAL main.cpp`, and `dbg(bal);` prints `bal = 630` to standard error. The judge compiles without `-DLOCAL`, so `dbg(bal);` turns into nothing at all. Our C++ starter has exactly these lines.

**C++.** The reference keeps `bal` and `best` in `long long` and `bestDay` in `int`. It reads with `cin` after `ios::sync_with_stdio(false); cin.tie(nullptr);`, builds every answer line in 1 `string` with `'\n'`, and prints it once with `cout`. The debug function writes 1 whole line per day to `clog`. `clog` is standard error too, the same stream as `cerr`, but with a buffer. `cerr` is unbuffered: every `<<` is written at once, which is what you want just before a crash, but for 10^4 lines it was clearly slower on our busy judge. `clog` collects the text and writes it in big blocks.

**Java.** The same plan with `long bal` and `long best`. The input is 2 lines, so `BufferedReader.readLine()` reads `n`, and a `StringTokenizer` splits the second line. The answers go into a `StringBuilder`, printed once through a `PrintWriter` with `flush()` at the end. The debug lines go to a second `PrintWriter` around `System.err`, the Java twin of `clog`, flushed at the end too. A plain `System.err.println(...)` is also correct, only slower, because it writes every line at once. The tempting Java mistake is `System.out.println(...)` for debug: those lines go to standard output before the `StringBuilder`, and every test fails.

**Python.** Integers never overflow. The reference reads all tokens with `sys.stdin.buffer.read().split()`, keeps the lines in a list and writes them once with `"\n".join`. Debug, if you need it, is `print(..., file=sys.stderr)`.

**JavaScript.** The largest balance is 10^13 in size, below 2^53, so plain numbers are exact and no `BigInt` is needed. Debug goes to `console.error`, never `console.log`.

**C.** The same plan with `long long`, `scanf`, a `sprintf` buffer and 1 `fwrite`. Debug goes to `fprintf(stderr, ...)`.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the balance `long long` (C++) or `long` (Java)?
- Does the best start from day 1 (`bestDay == 0`), not from the opening 0?
- Is the comparison `>`, so a tie keeps the first day?
- Does the loop run for `i = 1` to `n`, both included?
- Does every debug line go to `cerr`, `clog` or `System.err`, and nothing but the answer go to `cout` or `System.out`?

[[code-tabs]]

The C++ code reads each entry, updates the balance, appends it to the output string and updates the best with the strict comparison. Its debug line goes to `clog`, which is standard error, and stays in the code on purpose. The Java code does the same with a `StringBuilder` and `System.err`. The Python version is the same plan with a list.

## Testing / Reflection

Let's run the code on sample 1 and watch the balance, the best and the printed lines.

[[visual:notebook-dry-run]]

Day 1 has entry 300, so the balance is 300 and it becomes the best, because no day was seen yet. Day 2 brings it down to 180. Day 3 lifts it to 630, a new best on day 3. Day 4 drops it to 0. Day 5 brings it back to 630, but 630 is not greater than 630, so the best stays on day 3. Day 6 ends at 430. The last line is `630 3`, and standard output has exactly 7 lines. The debug lines went to standard error, so they are not in this list at all.

### Checking it at home

You can see the 2 streams apart on your own machine, the same way the judge sees them. Save sample 1 as `in1.txt` and its expected output as `exp1.txt`, then run:

```
g++ -std=c++17 -O2 main.cpp -o main
./main < in1.txt > out1.txt
diff out1.txt exp1.txt
```

The `>` sends only standard output into `out1.txt`. Standard error still comes to your screen, so you see the 6 debug lines there while the file gets only the answer. If `diff` prints nothing, the files are equal, and that is what the judge will see too. If a debug line slipped onto `cout`, `diff` shows it at once as an extra line at the top.

To keep the debug text as well, add `2> err1.txt`. The `2` is the number of the standard error stream, and standard output is stream `1`. In Java the same commands work with `java Main < in1.txt > out1.txt`. This small habit, a `diff` against the sample before every submit, catches debug lines, missing lines and extra spaces in the middle of a line.

**Time complexity:** O(n). Each day is 1 addition, 1 comparison and 1 append.

**Space complexity:** O(n) for the output string. The algorithm itself needs only 3 numbers.

Interesting observations:

- **Standard output is the answer, standard error is your notebook.** The judge reads only the first one.
- **Debug on standard error can stay, if it is small.** Our references keep 1 line per day and pass. A flood of debug text still costs time and can hit the output limit.
- **A "start from 0" best is a hidden assumption.** It is true only when some balance is positive.
- **Ties decide `>` against `>=`.** "First day" means `>`, "last day" would mean `>=`.

How we tested it:

- The brute force, with `max` and a search from the left, checked every small test.
- Tests with many ties, including a peak that comes back on the last day, catch `>=`.
- Months of only payments catch the best that starts at 0. The test with 5 days of 0 also catches it: the answer is `0 1`, not `0 0`.
- Entries close to 10^9 push the balance past 2^31 and up to 10^13.
- Every test checks the exact line count, which catches the loop that runs 1 time too few and any debug line on standard output.

Common mistakes:

- Debug printed with `cout`, `System.out`, `print` or `console.log`.
- `best = 0` before the loop.
- `>=` instead of `>`.
- `for (int i = 1; i < n; i++)`, which skips the last day.
- `int` for the balance.
- Printing the opening balance 0 as an extra first line.

Related problems in this chapter: `flush-before-exit` (output that never reaches the judge because it was not flushed) and `many-cases-template` (the same template used for many test cases in 1 input).

Interview follow-ups:

- **What if Gupta ji also wants the lowest balance and its first day?** Keep a second pair, `worst` and `worstDay`, with `<` in place of `>`. Still 1 pass.
- **What if he wants the last day of the best instead of the first?** Change `>` to `>=`. That is the only change, which is why tests with ties matter so much.
- **What if your debug must show the whole array at a breakpoint?** Write a small `dbg` for vectors in your template, inside `#ifdef LOCAL`, so it never reaches the judge.

**Revision card:** the answer goes to standard output, built once and printed once. Debug goes to `cerr`, `System.err` or `sys.stderr`, or behind `#ifdef LOCAL`. Start the best from day 1, compare with `>` to keep the first day, and keep the balance in 64 bits.

**Print the answer on standard output and nothing else; let every debug line go to standard error, and keep it small.**
