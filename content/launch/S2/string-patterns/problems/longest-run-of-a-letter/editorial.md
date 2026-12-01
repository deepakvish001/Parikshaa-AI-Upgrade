## Problem

**For each word, find the longest group of the same letter next to each other. Print its letter and its length, and on a tie use the run that comes first. Write the function `longestRun(w)`.**

```text
Input        Output
2            f 2
coffee       a 3
baaa
```

`coffee` has the runs `c`, `o`, `ff` and `ee`. Two runs have the longest length, 2, and `ff` comes first, so `f 2`. In `baaa` the run `aaa` has length 3.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two small rules decide the answer: what happens on a tie, and whether the same letter far apart counts together.

Let's break the statement into its **key parts**:

- We get `t` **words** of small letters, one per line.
- A **run** is the same letter in boxes **next to each other**, as long as it goes.
- We want the **longest** run: its **letter** and its **length**.
- On a **tie** in length, the run that comes **first** wins.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string longestRun(const string& w) {
    // cut the word into runs,
    // keep the longest one, the first on a tie
}
```

We don't know the body yet. But we know what goes in (one word), what comes out (a letter and a number, like `f 2`), and that this is the run loop from the lesson with a running best on top.

### Questions about the word

- Can a word be empty? **No**. It has at least 1 letter.
- Can the whole word be one run? **Yes**, like `zzzz`.
- Can every run have length 1? **Yes**, like `abc`.
- Is `aabaa` one run of `a` or two? **Two**. The `b` breaks them.

### Questions about the output

- Smallest length? **1**. Biggest? **The length of the word.**
- Is there always an answer? **Yes**.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
coffee   ->  f 2
```

**Why this example?** Four runs, and a tie between `ff` and `ee`. It tests the tie rule.

```text
baaa     ->  a 3
```

**Why this example?** The longest run is the **last** one. A loop that only compares a run when a new letter arrives never compares it.

```text
abc      ->  a 1
```

**Why this example?** Every run has length 1. All three runs tie, so the first one, `a`, must win.

We will hand run `coffee`. It has four runs and the tie, and it is short enough to hold in our head.

Some observations:

- Every letter belongs to **exactly one** run, so if we walk the runs once, we see every letter once.
- The lesson's compression loop already cuts a word into runs and gives each run's length, `j − i`. We only need to remember the best one.
- A later run must be **strictly** longer to take over. That is the whole tie rule.

### Brute force

The first idea: try every index as the start of a run. From there, walk forward while the letter stays the same, and measure. Keep the longest with a strict `>`.

```python
for start in range(len(w)):
    end = start
    while end + 1 < len(w) and w[end + 1] == w[start]:
        end += 1
    if end - start + 1 > best_len:
        best_len, best_ch = end - start + 1, w[start]
```

This is correct. But on a word of `10^5` equal letters, start `0` walks almost `10^5` steps, start `1` almost as many, and so on: about `n × n / 2` steps. It measures the same run again from every letter inside it.

### Optimal

Measure each run **once**. Use the compression loop: `i` is where the run starts, `j` moves while `w[j] == w[i]`. When `j` stops, the run has length `j − i`. Compare it with the best right there, then set `i = j`.

```python
def longest_run(w):
    n = len(w)
    best_ch = w[0]
    best_len = 0
    i = 0
    while i < n:
        j = i
        while j < n and w[j] == w[i]:
            j += 1
        length = j - i
        if length > best_len:
            best_len = length
            best_ch = w[i]
        i = j
    return best_ch + " " + str(best_len)
```

Let's run it by hand on `coffee`, starting from index 0:

- `i = 0`: `j` moves over `c` and stops at 1. Length `1 − 0 = 1`. `1 > 0`, so the best is `c 1`. `i = 1`.
- `i = 1`: one `o`, `j` stops at 2. Length 1. `1 > 1`? No. `i = 2`.
- `i = 2`: `f`, `f`, `j` stops at 4. Length 2. `2 > 1`, so the best is `f 2`. `i = 4`.
- `i = 4`: `e`, `e`, `j` reaches 6 = n. Length 2. `2 > 2`? No. The tie keeps `f`. `i = 6`.
- `i = 6 = n`: the loop ends. Return `f 2`.

> **Note:** The last run is compared **inside** the loop, right after `j` stops at the end of the word. There is nothing left to do after the loop. That is why this shape is safer than a counter that is only checked when a new letter comes.

A wrong turn worth seeing: keep a counter `cur`, add 1 when `w[i] == w[i − 1]`, and compare with the best only in the `else`, when the letter changes. On `baaa` the change happens once, at the first `a`, and the run `b` is compared. The run `aaa` never meets a change, so it is never compared, and the code prints `b 1`. **Lesson: when you act "at the end of a group", the last group needs its own check after the loop. Or act where every group is finished, as the run loop does.**

Another slip: `>=` instead of `>`. On `coffee` the run `ee` then takes over and the code prints `e 2`. **Strict `>` keeps the first; `>=` keeps the last.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the inner loop check `j < n` before it reads `w[j]`?
- Is the length `j − i`, with no `+ 1`? (`j` is already one past the run.)
- Is the comparison a strict `>`?
- Do the letter and the length change together, in the same `if`?

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, run by run: where each run starts and ends, its length, and the best so far.

[[visual:longest-run-dry-run]]

### What is the time complexity?

`j` passes each letter once, and `i` only jumps to where `j` stopped. So one word costs `O(n)`, and the time complexity over all words is `O(total letters)`. The brute force was `O(n^2)` on a word of one letter.

### What is the space complexity?

`O(1)` extra: `i`, `j`, the best letter and the best length.

### Interesting observations

- The same run loop compresses a word, counts its runs, and finds its longest run. Only what we do with `j − i` changes.
- Two nested `while` loops do not mean `O(n^2)` here, because `j` never goes back.
- Comparing where each run is finished removes the special case for the last run.

### Common mistakes

- Comparing only when a new letter arrives, and losing the last run.
- `>=` instead of `>`, which prints the last of the tied runs.
- Resetting a counter to `0` on a new run; the new letter already makes a run of 1.
- Adding the counts of a letter from different places, which is a counting problem, not this one.

### Edge cases our tests check

Words of one letter, two equal and two different letters, a whole word of one letter with `10^5` letters, words where no two neighbours are equal, the longest run at the end and in the middle, ties between two and three runs, and the same letter in separate runs.

### Interview follow-ups

- "Print where the longest run starts." Save `i` together with the length.
- "Print the number of runs." Add 1 each time `j` stops.

**Reflection links a new idea to an old one: the longest run is the max pattern from arrays, applied to the lengths that the compression loop gives us.**
