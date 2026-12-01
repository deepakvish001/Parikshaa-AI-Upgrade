## Problem

**`t` trucks arrive, and truck `i` carries `n` crates with weights from 1 to 100 kg. Print the total weight of every truck, in arrival order, all on 1 line, separated by single spaces.**

```
Input:
1
6
12 40 7 25 60 3

Output:
147
```

There is 1 truck with 6 crates: 12 + 40 + 7 + 25 + 60 + 3 = 147. With more trucks, the answer line would hold more numbers, like `147 299 51`.

## Understand The Problem

In our own words: the weighbridge at Azadpur mandi weighs every crate as it comes off a truck. At the end of the morning, the LED ticker above the gate shows 1 line of text: the load of each truck, in the order the trucks came. We compute these sums and print them as that 1 line.

The phrases that matter:

- **"the total weight of every truck".** For each truck we add its `n` weights. That is the whole computation. There is no trick in the maths.
- **"all on 1 line, separated by single spaces".** This is the part that decides the verdict. 3 trucks with the totals 147, 299 and 51 must give exactly `147 299 51`, and not 3 separate lines. The checker compares lines exactly; it forgives only spaces at the very end of a line and the final newline.
- **"in arrival order".** The totals are printed in the order of the input, not sorted.
- **The limits.** `t` is up to 10^4, `n` up to 2 · 10^5, and the sum of `n` over all trucks is at most 2 · 10^5. A weight is at most 100, so a total is at most 2 · 10^7, which fits in an `int` easily. The input file can reach about 0.8 MB: that is a lot of numbers to read.

This layout is less strange than it looks. Many problems print an array as 1 line of numbers separated by spaces, for example "print the sorted array". Here the "array" is the list of totals, 1 per truck. What is unusual is only that the items of that line come from different test cases, so the habit of 1 line per test case is wrong.

**The clue in the statement.** 2 things stand out. First, the size of the input: up to 2 · 10^5 numbers, close to 1 MB of text. That says: read fast, and do 1 pass. Second, the output format is not the usual "1 line per test case". Most multi-test problems want 1 answer per line, so your fingers type `"\n"` without thinking. Here the statement says the opposite, in 1 short sentence. The algorithm is a loop with a sum; the problem is really about reading the input fast and the output sentence carefully.

> **Note:** Read the output format as carefully as the input format. "1 line per test" and "all on 1 line" are different answers to the checker, even when every number is right.

## Coming Up With The Solution

**The first question to ask:** what exactly must the output look like for 2 or 3 trucks, since the samples show only 1?

Both samples have `t = 1`. With 1 truck, "1 line per truck" and "all on 1 line" give the same text. So the samples cannot tell the 2 layouts apart, and we must build a bigger example ourselves from the output format.

**Example 1:** the sample, 1 truck with `12 40 7 25 60 3`.

**Why this example?** It checks the sum. 12 + 40 = 52, + 7 = 59, + 25 = 84, + 60 = 144, + 3 = 147. The output is the single line `147`.

**Example 2:** 3 trucks: `12 40 7 25 60 3`, then `100 100 99`, then `51`.

**Why this example?** This is the example the samples do not give. The totals are 147, 299 and 51. The output must be the 1 line `147 299 51`. A program that prints each total on its own line prints 3 lines, `147`, `299` and `51`, and that is a wrong answer even though every number is right.

**Example 3:** 2 trucks, each with 1 crate of 5 kg.

**Why this example?** It checks that the sum starts again for every truck. The answer is `5 5`. A program that keeps adding into the same variable prints `5 10`: the 2nd truck seems to carry the first truck's crate too. With `t = 1` in both samples, this bug also stays hidden.

**Example 4:** 1 truck with 2 · 10^5 crates of 100 kg.

**Why this example?** It is the biggest input and the biggest total: 2 · 10^7. It tests the speed of reading and that the total fits. 2 · 10^7 is far below the `int` limit of about 2.1 · 10^9, so here overflow is not a danger; speed is the only question.

**Example 5:** 3 trucks, printed as `147 299 51 ` with 1 extra space at the end, or as ` 147 299 51` with 1 space at the start, or as `147  299 51` with 2 spaces in the middle.

**Why this example?** It shows what the checker forgives. A space at the very end of a line is forgiven, so the 1st form is accepted. A space at the start, or 2 spaces between numbers, changes the line, so the 2nd and 3rd forms are wrong answers. "Separated by single spaces" means exactly 1 space between 2 neighbours and nothing in front.

**The tempting wrong turn.** Almost every multi-test problem you have solved prints 1 answer per line, so the natural code is "for each truck: compute the total, print it, newline". Run it on both samples: each has 1 truck, so it prints 1 line, `147` or `299`, and both samples pass. **But this gives the wrong answer!** On Example 2 it prints 3 lines instead of the 1 line `147 299 51`. The hidden tests have up to 10^4 trucks, and every one of them gets WA on the 1st line already, because the 1st line of the output is only `147` where the checker expects `147 299 51`.

### Brute force

Follow the input layout line by line: read the line with `n`, read the line of weights, add them with a library sum, and collect the totals. At the end, join them with spaces.

```
lines = all lines of the input
t = int(lines[0])
for k in 0..t-1:
    weights = numbers on line 2 + 2k
    totals.append(sum(weights))
print " ".join(totals)
```

It is plainly correct, and it is even fast enough. We use it as a 2nd opinion in the stress test, because it reads the input in a different way from the solution: by lines, not by tokens.

### Optimal

The same idea, written to be fast in every language:

```
read t
for each truck:
    read n
    total = 0
    repeat n times: read w; total += w
    append total to the output, with 1 space before it if it is not the first
print the output line, then 1 newline
```

Why is it correct? Each total is the sum of exactly the `n` weights of its truck, because `total` starts at 0 inside the loop over trucks and we read exactly `n` numbers. The totals are appended in the input order. The separator rule, "a space before every total except the first", puts exactly 1 space between 2 neighbouring totals and none at the start, and the single newline at the end closes the line.

The cost is 1 read and 1 addition per crate: `O(sum of n)`, at most 2 · 10^5 steps.

**How the checker sees the 2 layouts.** For Example 2, the expected output and the 1-line-per-truck output are these 2 texts:

```
expected:          printed:
147 299 51         147
                   299
                   51
```

The checker cuts both texts into lines and compares line 1 with line 1, line 2 with line 2, and so on. Line 1 is already different: `147 299 51` against `147`. The verdict is WA on the very first line, even though all 3 numbers appear in the output. The checker does not look for the numbers somewhere in the text; it compares the exact layout.

**Printing with a separator in each language.** There are 2 safe patterns, and each language has a short way to write them:

- C++: keep a `string out`; before adding a total, `if (!out.empty()) out += ' ';`, or use a counter as our code does.
- Java: the same with a `StringBuilder`, or collect the totals as strings and call `String.join(" ", list)`.
- Python: collect strings in a list and print `" ".join(list)`. `print(*totals)` also prints them with single spaces.
- JavaScript: collect strings in an array and print `arr.join(" ")`.

Both patterns put the spaces only between items. A loop that prints `total + " "` for every truck also works here, because the 1 extra space at the end is forgiven, but it is a habit that breaks on checkers that are stricter.

**Is slow I/O a danger here?** This problem was planned around slow input and output, so we measured it honestly on our largest tests, about 0.8 MB of input:

- Java with `Scanner`: about 0.4 to 0.8 seconds. The limit for Java is 2 seconds, so it passes, but it uses a third of the time just to read.
- C++ with `cin` without `ios::sync_with_stdio(false)`, and a flush after every truck: about 0.07 seconds. The limit is 1 second.
- Python with `input()` line by line: about 0.1 seconds.

So with this input size, none of the slow versions gets TLE, and we do not pretend they do. The output is only 1 line, so `endl` flushes only a few times anyway. But the numbers show the direction: `Scanner` is several times slower than a byte reader, and on an input 10 times bigger it would take about 5 seconds. Our solutions use fast I/O anyway, because the habit costs nothing.

Why are these readers slow at all? `Scanner` checks every token against patterns, so each number costs much more than the few steps needed to turn digits into a number. C++ `cin` without `ios::sync_with_stdio(false)` keeps itself in step with C's `scanf` after every read, which also costs time per number. A byte reader avoids both: it reads a big block of bytes at once and builds each number digit by digit.

> **Note:** Fast I/O is a habit for every problem: `ios::sync_with_stdio(false)` and `cin.tie(nullptr)` in C++, a byte reader or `StreamTokenizer` in Java, `sys.stdin.buffer.read()` in Python. Build the output in 1 string and print it once.

**C++ details.** Read with `cin` after the 2 fast-I/O lines. Keep the output in a `string`: add `' '` before every total except the first, add `'\n'` once at the end, and print the string with 1 `cout`. A `long long` total is not needed for these limits, but it does no harm.

**Java details.** Use a byte reader or `StreamTokenizer`, not `Scanner`. Build the line in a `StringBuilder`, adding `' '` before every total except the first, and print it once with a `PrintWriter`. Declare `total` inside the loop over trucks, so that it starts at 0 for every truck.

## Writing The Solution

A checklist from the statement, before typing:

- Does `total` start at 0 for every truck?
- Do we read exactly `n` weights for every truck?
- Is the output exactly 1 line, with 1 space between 2 totals and a newline at the end?
- Do we read and write fast?

[[code-tabs]]

The Python and JavaScript versions collect the totals in a list and print `" ".join(...)`, which puts spaces only between the totals. The C++, Java and C versions add a space before every total except the first. All 5 versions print 1 line.

## Testing / Reflection

Let us watch the code on sample 1.

[[visual:heavy-input-dry-run]]

The loop adds the 6 weights 1 by 1: 12, 52, 59, 84, 144 and 147. Then the total 147 goes into the output, and the line `147` is printed.

First run the 2 samples. Both pass even for the wrong layout, so they prove little. Then run tests with several trucks:

- Example 2: expected `147 299 51` on 1 line. The 1-line-per-truck version prints 3 lines.
- Example 3: expected `5 5`. The version that never resets `total` prints `5 10`.
- 10^4 trucks with 1 crate each: the answer line has 10^4 numbers. It checks the separator on a long line.
- 1 truck with 2 · 10^5 crates: checks the speed of reading.

To see the layout of your own output, not only its numbers, print it through `cat -A` on Linux: every line end shows up as a `$`. 3 lines with 1 number each show 3 `$` signs; the right answer shows 1. Comparing your output file with an expected file with `diff` also shows at once which line differs.

Then the stress test: the brute force against the solution on many small random inputs with up to 100 trucks, so that the separator and the reset are tested again and again.

```
for i in $(seq 1 300); do
  echo "$i 100 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 solution.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

All 300 rounds matched. With the 1-line-per-truck version in place of the solution, the loop stopped in round 1, because every random input with 2 or more trucks shows the difference.

For time: the largest input takes about 0.05 seconds in Python and about 0.01 seconds in C++ with fast I/O.

**Time complexity:** O(n) per truck, O(sum of `n`) in total.

**Space complexity:** O(t) for the output line; the C++, Java and C versions never store the weights. The Python and JavaScript versions keep the input tokens, which is fine at this size.

Interesting observations:

- **The samples have only 1 truck.** That is exactly why 2 different bugs, the layout and the missing reset, pass them. A sample with `t = 1` cannot test anything that happens between 2 tests.
- **We measured the slow I/O instead of guessing.** At this size `Scanner` and `endl` survive. They would not survive an input 10 times bigger, which is why fast I/O stays the default.
- **The weights need not be stored.** In C++ and Java each weight is added and forgotten, so the memory does not grow with the input. Only the list of totals is kept, because it must be printed at the end.
- **The joining rule.** "A separator before every item except the first" and `" ".join(list)` give the same line. Pick 1 and use it everywhere.

Common mistakes:

- Not resetting `total` for every truck.
- Taking the weights with a slice that is 1 short, like `data[pos + 1:pos + n]` in Python, which leaves out the last crate.
- Using `Scanner` in Java by habit. Here it still passes, but it eats a third of the time limit.
- **The trap this problem trains: the wrong output format.** The statement asks for all totals on 1 line with single spaces. Printing 1 total per line is the habit from other problems, and it gives WA even when every number is right, because the checker compares the text line by line. The samples here have only 1 truck, so both layouts print the same text and the bug stays hidden until the hidden tests. Before every submit, read the output format sentence once more, then build 1 test with 2 or 3 test cases and compare your output with the format character by character: how many lines, which separator, YES or Yes, a space or no space.

Related problems: `early-exit-reader` in this chapter (multi-test input where the reading must stay exact) and `yes-in-any-case` in the chapter on reading statements (an output sentence that decides the verdict).

Interview follow-ups:

- **What if the ticker needs the totals separated by commas, like `147,299,51`?** Change the separator from `' '` to `','`. The rule "a separator before every item except the first" does not change.
- **What if we also need the grand total of all trucks at the end of the line?** Keep a 2nd sum across all trucks, and never reset it. Now it can reach 2 · 10^7 as well; with weights up to 10^9 it would need 64 bits.
- **What if the statement asked for 1 total per line, with 10^5 trucks?** Then `'\n'` after every total is right, and `endl` after every total would flush 10^5 times. On our machine even that stays well under 1 second, but `'\n'` and 1 print at the end is still the safe habit.
- **What if the input were 50 MB?** Then fast input is not optional: in C++ read with `fread` into a buffer, in Java with a `DataInputStream` byte reader, in Python with `sys.stdin.buffer.read()`. `Scanner` would need many seconds.

**Read the output format as carefully as the input: the samples with 1 test cannot show whether the answers go on 1 line or on many.**
