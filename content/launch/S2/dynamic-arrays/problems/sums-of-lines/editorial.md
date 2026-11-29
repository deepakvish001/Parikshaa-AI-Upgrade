## Problem

**The input has `t` lines, one per day. Each line holds an unknown number of integers, maybe none. For every day print how many numbers it has and their sum, then print the day with the largest sum (the first one on a tie). Write `parseLine`, `sumOf` and `bestLine`.**

```text
Input                                Output
4                                    3 13
5 -2 10                              0 0
                                     1 -7
-7                                   3 3000000000
1000000000 1000000000 1000000000     4
```

Day 1 has three numbers with sum `13`. Day 2 is an empty line: zero numbers, sum `0`. Day 3 has only `-7`. Day 4 has three numbers of 10^9, so its sum is `3000000000`, the largest. The last line of the output is `4`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. In this problem the most important question is not about the numbers at all. It is about the **shape of the input**: "How do I know where one day ends?"

Let's break the statement into its **key parts**:

- The first line has `t`, the number of days. That count we do know.
- Each of the next `t` lines is **one day**. The line does **not** start with a count. We only know where a day ends because the line ends.
- A line can be **empty**. That is a day with 0 numbers and sum 0. This is important: an empty line is still a day, and it still prints `0 0`.
- For each day we print **two numbers**: the count and the sum.
- At the end we print **one more line**: the number of the day with the largest sum, counted from 1. On a tie, the **first** such day.

Before any logic, let's write the shape of the code. There are three small jobs, so there are three functions:

```cpp
vector<long long> parseLine(const string& line) {
    // the numbers written on one line, in a new list
}

long long sumOf(const vector<long long>& nums) {
    // the sum of a list
}

int bestLine(const vector<long long>& sums) {
    // the day (from 1) with the largest sum; the first one on a tie
}
```

We don't know the bodies yet. But we know what goes in and what comes out of each one, and we know who calls them: `main` reads a line, gives it to `parseLine`, gives the list to `sumOf`, keeps the sum in a list `sums`, and at the end gives `sums` to `bestLine`.

### Questions about the lines

- Does a line tell us how many numbers it has? **No.** This is the whole difficulty.
- Can a line be empty? **Yes.**
- How many numbers can one line have? **Up to 10^4.**
- How are the numbers separated? **By single spaces**, with no space at the start or the end.
- How many days? **Up to 10^4**, and at most 6·10^4 numbers in all.

> **Note:** "How many values?" has two different answers here. The number of days is given (`t`). The number of values on a day is **not** given, so each day's numbers must go into a list that starts empty and grows: a dynamic array.

### Questions about the numbers

- Can a number be negative? **Yes.** Money going out is negative.
- Can it be zero? **Yes.**
- How big? **Between -10^9 and 10^9.** One number fits in an `int`.
- How big can a **sum** be? **10^4 numbers of 10^9 make 10^13.** That does **not** fit in an `int`, whose largest value is 2,147,483,647, about 2.1·10^9. Even three numbers of 10^9 already pass it.

### Questions about the best day

- Can every sum be negative? **Yes.** Then the best day is the one closest to zero, and it is still a real day number.
- Can an empty line be the best day? **Yes.** Its sum `0` beats every negative sum.
- What if two days tie? **Print the first.**

### Questions about the output

- `t` lines of "count sum", then one line with the best day. That is `t + 1` lines.

Now we understand the input and the output. The hard part is clear: reading. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4
5 -2 10
            (an empty line)
-7
1000000000 1000000000 1000000000
->  3 13 / 0 0 / 1 -7 / 3 3000000000 / best day 4
```

**Why this example?** It has a normal day, an empty day, a day with one number, and a day whose sum does not fit in an `int`. Four days, four different traps.

```text
3
-5 -1
-6
-3 -3
->  2 -6 / 1 -6 / 2 -6 / best day 1
```

**Why this example?** Every sum is the same negative number. It checks the tie rule (the first day wins) and that the best day is found even when no sum is above 0.

```text
3
-1

-2 -3
->  1 -1 / 0 0 / 2 -5 / best day 2
```

**Why this example?** The empty day wins with sum `0`. A program that skips empty lines, or starts its "best" in a strange place, fails here.

```text
2
7 7 7
7
->  3 21 / 1 7 / best day 1
```

**Why this example?** Day 2 has the same number as day 1 but fewer of them. It reminds us that the count is about how many numbers, not about different numbers.

We will use the first example for our hand run. It has every kind of day, and it is small enough to keep in your head.

Some observations:

- The count of a day is simply the **size of its list** after reading.
- The sum and the count of one day do not depend on any other day.
- The best day needs all the sums, but only **one pass** over them.
- The only thing that links the days is the order of the lines.

### Brute force

The most direct idea in Python: read the whole input, split it at every newline, and use the language's own tools for each line.

```python
lines = sys.stdin.read().split("\n")
t = int(lines[0])
sums = []
for k in range(1, t + 1):
    nums = [int(w) for w in lines[k].split()]
    sums.append(sum(nums))
    print(len(nums), sums[-1])
print(sums.index(max(sums)) + 1)
```

This is correct. Python's integers never overflow, `split()` gives an empty list for an empty line, and `index` returns the first position of the maximum, which is exactly the tie rule. But it hides the three ideas the problem is really about, and those ideas are exactly where C++ and Java code goes wrong: **how to read one line**, **how to fill a list whose size you don't know**, and **how big a sum can get**. So let's build each piece ourselves.

### Optimal

**Piece 1: reading one whole line.** In C++, `cin >> x` reads one number and **skips every space and newline** before it. That is great when the input says "n, then n numbers". Here it is a disaster. `cin >> x` cannot see where a line ends. On our example it would read `5 -2 10 -7 1000000000 ...` as one long stream, and the empty day would disappear without a trace.

The tool that respects lines is `getline(cin, line)`. It reads every character up to the next `'\n'`, puts them in the string `line`, and throws the `'\n'` away. An empty line gives an empty string. In Java the same tool is `br.readLine()` (our `In` class wraps it as `in.line()`).

> **Note:** The two kinds of reading are both fine. The question is what the input format promises. "A count, then that many numbers" means read numbers. "A line ends the group" means read lines.

**Piece 2: the leftover newline.** We still read `t` with `cin >> t`, because it is one number. Let's trace what happens on the first characters of the input, `4\n5 -2 10\n`:

- `cin >> t` reads the `4` and stops **just before** the `'\n'`.
- If we now call `getline(cin, line)`, it reads up to that `'\n'`: nothing. So `line` is `""`.

That empty string is not day 1. It is the rest of line 1. So we call `getline` **once more, before the loop**, to eat it. After that, each `getline` reads exactly one day. In Java, `in.nextInt()` reads the whole first line through `readLine`, so the first `in.line()` already starts at day 1, and there is nothing to eat.

**Piece 3: from a line to a list.** Now we have a string like `"5 -2 10"`. We need its numbers in a list, and we do not know how many there are. C++ has `stringstream`: it turns a string into a little input stream, and then `>>` works on it just like on `cin`, but it **ends at the end of the string**.

```python
def parse_line(line):
    nums = []
    for word in line.split():
        nums.append(int(word))
    return nums
```

In C++ the loop is `stringstream ss(line); while (ss >> x) nums.push_back(x);`. When the line is empty, the first `ss >> x` fails at once, the loop never runs, and `nums` stays empty. In Java, `StringTokenizer st = new StringTokenizer(line);` and `while (st.hasMoreTokens()) nums.add(Long.parseLong(st.nextToken()));`. The count of the day is then `nums.size()`.

**Piece 4: the sum.** The sum of 10^4 numbers of 10^9 is 10^13. So the sum lives in a `long long` (C++) or `long` (Java), starting at 0.

```python
def sum_of(nums):
    total = 0
    for x in nums:
        total += x
    return total
```

**Piece 5: the best day.** We keep the **index** of the best day so far. We start at index 0, which is day 1, a real day. Then we move to day `k` only when its sum is **strictly bigger**. A tie does not move us, so the first day wins.

```python
def best_line(sums):
    best = 0
    for k in range(1, len(sums)):
        if sums[k] > sums[best]:
            best = k
    return best + 1
```

Let's run the whole thing by hand on the first example, starting from index 0:

- Read `t = 4`. Eat the rest of line 1.
- Day 1: `line = "5 -2 10"`. `nums = 5 -2 10`, size 3. `total = 5 - 2 + 10 = 13`. Print `3 13`. `sums = 13`.
- Day 2: `line = ""`. `nums` is empty, size 0. `total = 0`. Print `0 0`. `sums = 13 0`.
- Day 3: `line = "-7"`. Size 1, `total = -7`. Print `1 -7`. `sums = 13 0 -7`.
- Day 4: three numbers of 10^9. Size 3, `total = 3000000000`. Print `3 3000000000`. `sums = 13 0 -7 3000000000`.
- `bestLine`: start `best = 0` (sum 13). `k = 1`: `0 > 13`? No. `k = 2`: `-7 > 13`? No. `k = 3`: `3000000000 > 13`? Yes, `best = 3`. Return `3 + 1 = 4`.

The output matches.

Now let's look at the wrong turns, because each one is a real program that people write.

**Wrong turn 1: reading word by word.** "I'll just do `cin >> word` for each of the `t` days." On our example, the first `cin >> word` gives `"5"`, the second gives `"-2"`, the third gives `"10"`, the fourth gives `"-7"`. Every day looks like one number, the empty day vanishes, and the counts are all wrong. **Lesson: `>>` treats a newline like a space. When lines carry meaning, read lines.**

**Wrong turn 2: forgetting to eat the rest of line 1.** The loop calls `getline` right after `cin >> t`. Day 1 comes out as `""`, so the program prints `0 0` for it. Day 2 gets the text of day 1, day 3 gets the empty day, and so on, each one line late. The real last day is never read at all. **Lesson: after `cin >>`, the newline is still waiting. Eat it once before switching to `getline`.**

**Wrong turn 3: an `int` sum.** In Java, `int total = 0;` then adding three numbers of 10^9. The sum 3,000,000,000 is bigger than 2,147,483,647, so it wraps around to `-1294967296`. The program prints a negative sum for day 4, and then day 1 looks like the best day. **Lesson: before you choose a type, multiply the largest value by the largest count.**

**Wrong turn 4: the best sum starts at 0.** "Start `bestSum = 0` and `best = 0`, and update when a sum is bigger." On the second example every sum is `-6`, nothing beats 0, and the program prints `0`, which is not a day. **Lesson: start a running maximum at a real element, here day 1.**

> **Note:** Notice how each wrong turn passes some tests. Wrong turn 3 passes every day with small numbers. Wrong turn 4 passes whenever some sum is positive. That is why our hidden tests include days near 10^13 and inputs where every sum is negative.

Let's recap the insights:

1. A line with no count is read with `getline` / `readLine`, never word by word.
2. After `cin >> t`, eat the newline once.
3. A string becomes a growing list with `stringstream` / `StringTokenizer` and `push_back` / `add`.
4. The sum needs 64 bits.
5. The best index starts at day 1 and moves only on a strictly bigger sum.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is there exactly **one** `getline` before the loop, and one per day inside it? Yes.
- Does an empty line give an empty list, so the program prints `0 0`? Yes, the `while (ss >> x)` loop never runs.
- Is the sum a `long long` / `long`, and does it start at 0? Yes.
- Does `bestLine` start at index 0 and use strict `>`? Yes.
- Do we print `best + 1`, a day number, not an index? Yes.
- If the input ends early, does the code still work? Yes: a failed `getline` is treated as an empty line, and Java's `in.line()` returns `""`.

In Java, `sums.get(k) > sums.get(best)` compares two `Long` objects with `>`. That is safe: `>` unboxes both and compares the numbers. With `==` it would compare the objects, not the numbers, so never test equality of two `Long`s with `==`; use `.equals` or unbox to `long` first.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each day is read, split into `nums`, summed, and kept in `sums`, and at the end `bestLine` picks the day.

[[visual:sums-of-lines-dry-run]]

### What is the time complexity?

Every character of the input is read once, every number is pushed once and added once, and `bestLine` looks at each of the `t` sums once. So the time complexity is `O(total + t)`, where `total` is the number of numbers in all lines.

### What is the space complexity?

`O(t)` for `sums`, plus one day's list at a time, at most 10^4 numbers. The output text is also `O(t)` lines.

### Interesting observations

- `stringstream` is `cin` in miniature. Everything you know about `>>` works on it, but it stops at the end of one string. That is exactly what gives a line its boundary.
- The count of a day costs nothing extra: it is the size of the list we built anyway.
- The tie rule "first one wins" came for free from the strict `>`. With `>=`, the **last** tied day would win.
- An empty line is the one case where `cin >>` and `getline` disagree most: one skips it silently, the other sees it as a real, empty day.

### Common mistakes

- Reading each day with `cin >> word` or `cin >> x`.
- Forgetting the `getline` that eats the rest of line 1.
- Summing in an `int`.
- Starting the best sum at 0.
- Skipping empty lines, so the day numbers shift.
- Printing the best index from 0 instead of the day number from 1.

### Edge cases our tests check

Empty lines at the start, in the middle and between numbers, one number per line, one line with 10^4 numbers of 10^9 (sum 10^13), lines whose sums are below -2^31, every sum negative, an empty day that wins with 0, ties for the largest sum with the first one not on day 1, 10^4 days, and 6·10^4 numbers in all.

### Interview follow-ups

- "What if the lines could have extra spaces, or tabs?" `stringstream` and `StringTokenizer` already skip any whitespace, so the same code works.
- "What if there were no `t` at all, and the input just ended?" Loop `while (getline(cin, line))` in C++, or until `readLine` returns `null` in Java.
- "Can you print the best day's numbers too?" Keep the list of the best day, or read the input once more; with up to 10^4 numbers a day, keeping one list is cheap.
- "What if one line could be 10^7 numbers long?" Then even one line is big. Read and add the numbers one by one with a fast reader, counting them, without storing the line's list.

**Reflection links a new idea to an old one: a line is just a list whose end is marked by a newline, the same way a sentinel 0 marked the end in "read until zero".**
