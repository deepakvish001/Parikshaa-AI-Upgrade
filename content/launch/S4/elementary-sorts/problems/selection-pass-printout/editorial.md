## Problem

**A shelf has `n` jars with weights `w_1 … w_n`. Run selection sort on it: in pass `i`, find the lightest jar among places `i` to `n` (the leftmost one on a tie) and swap it with the jar at place `i`. Print the whole shelf after each of the `n − 1` passes.**

```
Input:
6
300 150 500 150 250 100

Output:
100 150 500 150 250 300
100 150 500 150 250 300
100 150 150 500 250 300
100 150 150 250 500 300
100 150 150 250 300 500
```

This is the first problem of the chapter, and the file you start from is empty. You write the reading, the loops and the printing yourself. The task is not to sort fast. The task is to show **every step** of one exact algorithm, so every line has to match what selection sort really does.

## Understand The Problem

> **Note:** When a problem asks you to print the state after every step, the rules of each step matter as much as the final answer. Two programs can end with the same sorted shelf and still print different lines in between.

Break the statement into parts:

- **Pass `i` looks only at places `i` to `n`.** Places `1` to `i − 1` already hold the lightest jars, in order, and are never touched again.
- **One swap per pass.** The lightest jar of the rest trades places with the jar at place `i`. Nothing else moves.
- **Ties go to the leftmost.** If places 2 and 4 both hold the lightest weight, the jar from place 2 is chosen.
- **A pass can move nothing.** If the lightest jar is already at place `i`, the swap is a swap with itself. The line is still printed.
- **Exactly `n − 1` lines.** After pass `n − 1` only 1 jar is left, and it is the heaviest, so there is no pass `n`.

The shape of the solution:

```
weights -> n - 1 lines, the shelf after each pass
```

### Questions about the input

- How many jars? **2 to 200.** There is always at least 1 pass.
- How heavy? **1 to 10^6 grams**, so an `int` is plenty.
- Can 2 jars weigh the same? **Yes.** That is where the tie rule matters.

### Questions about the output

- How much do we print? Up to 199 lines of 200 numbers, about 40,000 numbers. Build the output in one string and print it once.

## Coming Up With The Solution

Let's do a few shelves by hand. We use 0-based places in code, so "place 1" is index 0.

**Example 1:** the sample above. Hand run from index 0:

- Pass 1, `i = 0`: the scan starts with `m = 0` (300). Index 1 (150) is lighter, so `m = 1`. Index 3 is 150 again, not strictly lighter, so `m` stays 1. Index 5 (100) is lighter, so `m = 5`. Swap index 0 and 5: `100 150 500 150 250 300`.
- Pass 2, `i = 1`: `m` starts at 1 (150). Nothing later is lighter than 150, so `m = 1` and the swap changes nothing. The line is the same as before.
- Pass 3, `i = 2`: `m` starts at 2 (500), moves to 3 (150). Swap: `100 150 150 500 250 300`.
- Pass 4 brings 250 forward, pass 5 brings 300 forward.

**Why this example?** It has a jar that crosses the whole shelf, a pass where nothing moves, and two equal jars, so it tests all 3 rules at once.

**Example 2:** `40 30 20 10` → `10 30 20 40`, `10 20 30 40`, `10 20 30 40`.

**Why this example?** One swap fixes both ends at once. The last pass finds the shelf already sorted, and the line must still be printed.

**Example 3:** `5 2 2` → `2 5 2`, then `2 2 5`.

**Why this example?** Picking the leftmost 2 gives `2 5 2`. Picking the rightmost 2 would give `2 2 5` already after pass 1. Same final shelf, different first line. This is the test that tells the two rules apart.

Observations:

- After pass `i`, places 1 to `i` hold the `i` lightest jars, sorted. That is the **invariant** of selection sort.
- The number of swaps is at most `n − 1`, which is why selection sort is used when a swap is costly.
- Selection sort is **not stable**: the long swap can jump a jar over another jar of equal weight. In sample 1, the 300 from place 1 jumps to place 6. With only numbers printed we cannot see which 150 is which, but the tie rule still decides the lines.

### Brute force

Let the language do the search. For each pass, `min(a[i:])` gives the lightest weight of the rest, and `a.index(value, i)` gives its first place from `i` on, which is exactly the leftmost one. Swap and print.

```
for i in 0 .. n - 2:
    m = a.index(min(a[i:]), i)
    swap a[i], a[m]
    print a
```

This is correct and easy to trust. It reads the rest of the shelf twice per pass (once for `min`, once for `index`), about `n²` steps in all: 40,000 for `n = 200`, nothing at all.

### Optimal

The clean version is the selection sort from the lesson, written as two loops. Keep `m`, the place of the lightest jar seen so far in this pass. Move it only when a jar is **strictly** lighter. Swap once when the scan ends.

There is no faster way here, and that is worth saying honestly: we must print `n − 1` lines of `n` numbers, which is already about `n²` numbers. So the brute force and the optimal have the same O(n²) time complexity. The two loops are simply the program you would write in C++ or Java, where there is no `min` plus `index` in one line.

Now the tempting wrong turns.

**Wrong turn 1: `a[j] <= a[m]`.** It feels harmless, the weight is the same. **But this gives the wrong answer!** With `<=`, `m` keeps moving to later jars of the same weight, so the rightmost lightest wins. On `5 2 2` the first line becomes `2 2 5` instead of `2 5 2`.

**Wrong turn 2: swap during the scan.** Some people write `if (a[j] < a[i]) swap(a[i], a[j]);` inside the inner loop. The shelf still ends sorted, but jars move many times in one pass. On sample 1, pass 1 prints `100 300 500 150 250 150`, not `100 150 500 150 250 300`.

> **Note:** Selection sort makes **one** swap per pass. If your inner loop swaps, you have written a different algorithm, even if the final answer is the same.

**Wrong turn 3: `n` passes.** A loop `for i in 0 .. n − 1` prints one extra line at the end. The last pass has only 1 jar, so stop at `n − 2`.

## Writing The Solution

Sanity checks first:

- Does the outer loop run exactly `n − 1` times?
- Does `m` start at `i` and move only on `a[j] < a[m]`?
- Is there exactly one swap per pass, after the inner loop?
- Is the shelf printed after every pass, even when `m == i`?
- Are numbers separated by single spaces, with no space at the end of a line?

The C++ program. `swap(a[i], a[m])` swaps two elements of the vector:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    string out;
    for (int i = 0; i < n - 1; i++) {
        int m = i;
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[m]) m = j;
        swap(a[i], a[m]);
        for (int k = 0; k < n; k++) {
            if (k > 0) out += ' ';
            out += to_string(a[k]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
```

The same program in Java. Java has no swap for two `int` values, so we use a temporary variable `t`:

```java
for (int i = 0; i < n - 1; i++) {
    int m = i;
    for (int j = i + 1; j < n; j++)
        if (a[j] < a[m]) m = j;
    int t = a[i]; a[i] = a[m]; a[m] = t;
    for (int k = 0; k < n; k++) {
        if (k > 0) out.append(' ');
        out.append(a[k]);
    }
    out.append('\n');
}
System.out.print(out);
```

[[code-tabs]]

In Python, `a[i], a[m] = a[m], a[i]` swaps in one line, and `" ".join(map(str, a))` builds a line. C uses a temporary variable like Java, and JavaScript prints `a.join(" ")`.

## Testing / Reflection

Let's run the code on sample 1 and watch `m` and the shelf after each pass. Notice pass 2, where `m` stays at `i`.

[[visual:jar-pass-dry-run]]

**Time complexity:** O(n²). Each pass scans the rest of the shelf, `n − 1 + n − 2 + … + 1` comparisons, and printing is `n` numbers per line for `n − 1` lines.

**Space complexity:** O(n) for the shelf, plus the output string.

Edge cases the tests cover:

- 2 jars, in order and out of order.
- Every jar equal: every line is the same.
- An already sorted shelf: nothing ever moves.
- Ties like `2 1 1` and `5 1 4 1`, where the leftmost rule decides the first line.
- The lightest jar at the very end, so pass 1 swaps across the whole shelf.

Common mistakes:

- `<=` instead of `<`, so the rightmost lightest wins.
- Swapping inside the inner loop.
- Printing `n` lines, or skipping the line of a pass that moved nothing.
- A space at the end of each line.

Related problems in this chapter: `selection-swap-log` prints the swaps themselves, and `bubble-swap-tally` counts the swaps of a different sort.

Interview follow-ups:

- **How many swaps does selection sort make at most?** `n − 1`, one per pass. Bubble sort can make about `n²/2`.
- **Can you make selection sort stable?** Instead of swapping, take the lightest jar out and shift the jars between `i` and `m` one place right. The order of equal jars is then kept, but each pass may move many jars.

**Revision card:** strict `<` for the leftmost minimum; one swap per pass after the scan; `n − 1` lines, even for passes that move nothing.

**When you print every step, the exact rules of each step are the answer, not just the sorted result.**
