## Problem

**Sort a rope of `R`, `W` and `B` kites into all `R`, then all `W`, then all `B`, using the exact one-pass rules of the statement, in place. Print the sorted rope and the number of swaps the rules make. A swap of a place with itself is skipped and not counted.**

```text
Input        Output
8            RRRWWWBB
BWRRWBRW     5
```

The rules make 8 steps (one per kite) and 5 of them are swaps. The rope ends with 3 `R`, 3 `W` and 2 `B`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most important question is "what exactly counts as a swap?" The statement answers it with exact rules, so our job is to follow them, not to invent a different count.

Let's break the statement into its **key parts**:

- We get one string of `n` letters, only `R`, `W`, `B`.
- The final order is **`R`, then `W`, then `B`**. That part alone is easy.
- The sorting must follow **three exact rules** with three markers `lo`, `mid`, `hi`.
- We count a swap only when it moves **two different places**. When the two places are the same, there is no swap and no count, but the markers still move.
- We print the string and the count.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int flagSort(string& s) {
    // lo = 0, mid = 0, hi = n - 1, swaps = 0
    // while mid <= hi: look at s[mid] and apply its rule (skip a swap of a place with itself)
    // return swaps
}
```

We don't know every line yet. But we know it changes `s` in place and returns one count.

### Questions about the input

- Can a colour be missing? **Yes.** The rope can be all one colour.
- Can `n` be 1? **Yes.**
- How long is the rope? **Up to `2 · 10^5` kites.**
- Are there other letters? **No**, only `R`, `W`, `B`.

### Questions about the output

- Is the sorted string unique? **Yes.** It is `R` repeated as many times as there are red kites, and so on.
- Is the count unique? **Yes**, because the rules decide every step. Two different correct sorting methods can make different numbers of swaps, so the rules are part of the question.
- How big can the count be? Each step makes at most one swap, and there are `n` steps, so **at most `n`**. An `int` is enough.

> **Note:** "The answer is the sorted string" is only half of this problem. The second line checks that you run **this** algorithm. A counting sort or a library sort prints the right first line and has no honest answer for the second line.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
BWRRWBRW   ->  RRRWWWBB   5 swaps
```

**Why this example?** It is the first sample. It has all three colours mixed, a `B` at the very front (so the first rule used is the blue one), and an `R` that arrives at `mid` from the right end. We will run it by hand.

```text
RRWBB   ->  RRWBB   1 swap
```

**Why this example?** It is the second sample. The rope is already sorted. The two `R` meet `lo == mid`, and the last `B` meets `mid == hi`: no swap, no count. But the first `B` is swapped with the other `B` at the right end. Those are two different places, so it counts, even though the rope does not change. It pins down what a swap is.

```text
WBR   ->  RWB   2 swaps
```

**Why this example?** The `B` at `mid` is swapped with the `R` at `hi`. Now an `R` sits at `mid`. If we moved `mid` forward after the blue swap, we would never look at that `R`. This tiny rope catches the most common bug.

We will use the first sample for the hand run.

Some observations:

- The markers split the rope into four parts. **Invariant**, true before every step:

```text
s[0 .. lo-1]     all R        (done)
s[lo .. mid-1]   all W        (done)
s[mid .. hi]     not seen yet
s[hi+1 .. n-1]   all B        (done)
```

- At the start `lo = mid = 0` and `hi = n - 1`, so the first three parts are empty and everything is "not seen yet". The invariant holds.
- Each rule keeps the invariant true (we check this below), and each step makes the unseen part one shorter. When it is empty (`mid > hi`), the rope is R part, W part, B part: sorted.

### Brute force

The simplest correct program follows the rules exactly as written, on a plain string, and rebuilds the string for each swap:

```python
def swapped(t, i, j):
    i, j = min(i, j), max(i, j)
    return t[:i] + t[j] + t[i + 1:j] + t[i] + t[j + 1:]
```

(It is called only when `i != j`, like the statement says.) Each swap builds a new string of length `n`, so it costs `O(n)`, and up to `n` swaps make it `O(n^2)`: about `4 · 10^10` character copies for `2 · 10^5` kites. Far too slow, but it is a fine checker for short ropes, because it is the statement word for word.

Why not just "count the letters and write them back"? That is counting sort. It sorts in `O(n)` and prints the right string. But it makes no swaps at all, so it cannot answer the second line. The statement asks for the swaps of **one particular** algorithm, the one the lesson calls the Dutch national flag pass.

### Optimal

Do the rules in place on an array of characters, with `O(1)` work per step.

- **`s[mid]` is `R`:** if `lo != mid`, swap `s[lo]` and `s[mid]` and count it. Then `lo++` and `mid++`.
- **`s[mid]` is `W`:** just `mid++`.
- **`s[mid]` is `B`:** if `mid != hi`, swap `s[mid]` and `s[hi]` and count it. Then `hi--`. **`mid` stays.**

```python
def flag_sort(s):
    lo, mid, hi = 0, 0, len(s) - 1
    swaps = 0
    while mid <= hi:
        if s[mid] == "R":
            if lo != mid:
                s[lo], s[mid] = s[mid], s[lo]
                swaps += 1
            lo += 1
            mid += 1
        elif s[mid] == "W":
            mid += 1
        else:
            if mid != hi:
                s[mid], s[hi] = s[hi], s[mid]
                swaps += 1
            hi -= 1
    return swaps
```

Why does each rule keep the invariant?

- **R rule.** `s[lo]` is the first letter of the W part, or, if the W part is empty, `lo == mid` and `s[lo]` is the `R` itself. After the swap, `s[lo]` is `R` (the red part grows by one), and `s[mid]` is the `W` that was at `lo` (the white part shifts right by one). Both markers move, and the parts are right again. When `lo == mid`, the `R` is already at `lo`: a swap would change nothing, so the rule skips it and does not count it.
- **W rule.** `s[mid]` is `W`, so it simply joins the white part.
- **B rule.** The `B` goes to place `hi`, which becomes the first place of the blue part. The letter that came from `hi` lands at `mid`, and it is **not seen yet**: it could be anything. So `mid` must not move; the next step looks at it. When `mid == hi`, the `B` is already at `hi`, so there is nothing to swap.

Why exactly `n` steps? Every step either moves `mid` up by one or moves `hi` down by one. The gap `hi - mid + 1`, the size of the unseen part, starts at `n` and drops by one each step. The loop ends when it is 0. So there are exactly `n` steps, and at most `n` swaps.

Let's run it by hand on the first sample, from index 0. `s = BWRRWBRW`, `lo = 0`, `mid = 0`, `hi = 7`.

```text
step  lo mid hi  s[mid]  action           rope after   swaps
1     0  0   7   B       swap 0,7; hi=6   WWRRWBRB     1
2     0  0   6   W       mid=1            WWRRWBRB     1
3     0  1   6   W       mid=2            WWRRWBRB     1
4     0  2   6   R       swap 0,2         RWWRWBRB     2
5     1  3   6   R       swap 1,3         RRWWWBRB     3
6     2  4   6   W       mid=5            RRWWWBRB     3
7     2  5   6   B       swap 5,6; hi=5   RRWWWRBB     4
8     2  5   5   R       swap 2,5         RRRWWWBB     5
```

After step 8, `lo = 3`, `mid = 6`, `hi = 5`, so `mid > hi` and the loop stops. The rope is `RRRWWWBB` and the count is 5, exactly the expected output. Eight kites, eight steps.

In this sample no step is skipped. The first `R` arrives at step 4, when two `W` kites have already been seen, so `lo` (0) and `mid` (2) are different. The two `B` steps happen while at least two letters are still unseen, so `mid` and `hi` are different too. Every `R` and every `B` here makes a real swap, which is why the count equals 3 + 2.

Look at step 1. The `B` at place 0 is swapped with the `W` at place 7, and `mid` stays at 0. Step 2 then looks at that `W`. Look at step 7: the `B` at place 5 is swapped with the `R` at place 6, and step 8 catches that `R` and sends it to the red part. Without "`mid` stays", that `R` would be left in the white part.

Now the second sample, `RRWBB`:

```text
step  lo mid hi  s[mid]  action           rope after   swaps
1     0  0   4   R       lo == mid, skip  RRWBB        0
2     1  1   4   R       lo == mid, skip  RRWBB        0
3     2  2   4   W       mid=3            RRWBB        0
4     2  3   4   B       swap 3,4; hi=3   RRWBB        1
5     2  3   3   B       mid == hi, skip  RRWBB        1
```

The rope never changes, and the count is 1. Steps 1, 2 and 5 would swap a place with itself, so they are skipped. Step 4 swaps two different places that hold the same letter: the rope looks the same, but the rule did swap, so it counts.

Now the wrong turns. Each one is a real bug that passes some tests.

**Wrong turn 1: moving `mid` after the blue swap.** It looks tidy: "every branch moves `mid`, except we also move `hi`". On `WBR`: step 1 sees `W`, `mid = 1`. Step 2 sees `B`, swaps places 1 and 2 to get `WRB`, sets `hi = 1` and wrongly `mid = 2`. Now `mid > hi`, the loop ends, and the rope `WRB` is **not sorted**: the `R` that came from the right end was never looked at. **Lesson: after a swap, ask "has the letter that just arrived been checked?" From `lo` it has (it is a `W`); from `hi` it has not.**

**Wrong turn 2: counting self-swaps.** The lesson's code swaps on every `R` and every `B` without checking the places, and a learner adds `swaps++` next to each swap. The rope comes out right, but on `RRWBB` this prints 4 instead of 1, and on a rope of only `R` it prints `n` instead of 0. It would be a fine definition in another problem, but this statement skips a swap of a place with itself. **Lesson: when a problem defines a count by exact rules, count what the rules say, not what your favourite version of the code happens to do.**

**Wrong turn 3: counting sort.** Count the letters (3 R, 3 W, 2 B), write `RRRWWWBB`. The first line is right. For the second line, a learner might print "how many places changed": on the first sample that is 6, not 5. On the second sample it is 0, not 1. **Lesson: two correct sorting methods can do different amounts of work. If the output is a property of one algorithm, you must run that algorithm.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the loop condition `mid <= hi`, with `<=`? Yes: when `mid == hi` one letter is still unseen.
- Does the `R` rule move both `lo` and `mid`? Yes.
- Does the `B` rule move only `hi`? Yes.
- Is a swap made and counted only when the two places differ? Yes: `lo != mid` in the `R` branch, `mid != hi` in the `B` branch. The markers move either way.
- Is the string changed in place, not copied? Yes: a `char[]` in Java, a `string&` in C++, a list in Python.

In Python, strings cannot change, so we turn the string into a list with `list(data[1])` and join it back for printing. In Java we use `toCharArray()`. In C++ we call `std::swap` with the `std::` prefix written out, so it is clear which swap we mean.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the three markers move, the parts grow, and the counter goes up on every real swap.

[[visual:flag-dry-run]]

### What is the time complexity?

Exactly `n` steps, each `O(1)`. The time complexity is `O(n)`: `2 · 10^5` steps for the longest rope. The brute force that rebuilds the string is `O(n^2)`.

### What is the space complexity?

Three markers and a counter: `O(1)` extra space. The rope itself is changed in place.

### Interesting observations

- Every `R` is handled by the R rule exactly once, and every `B` by the B rule exactly once. An `R` in the unseen part is handled when `mid` reaches it, or after a B swap brings it to `mid`; then it sits in the red part and is never looked at again. The same holds for a `B` and the blue part. So the count is `#R + #B` minus the skipped self-swaps.
- That gives a bound: the count is at most `#R + #B`. On the first sample nothing is skipped: 3 + 2 = 5. On the second, 3 of the 4 are skipped: 4 − 3 = 1.
- If the statement counted self-swaps too, the answer would be exactly `#R + #B` for every order, and a counting pass would answer it without the algorithm. Skipping self-swaps is what makes the count depend on the order of the rope.
- An `R` is skipped only while no `W` has been seen yet (then `lo == mid`). A `B` is skipped only when it is the very last unseen letter. So all-`R` gives 0 swaps, and all-`B` gives `n - 1`.
- This pass is the three-way partition of quick sort with the pivot value `W`: `R` means "smaller", `W` means "equal", `B` means "bigger". The lesson used it to make quick sort fast on many equal keys.
- The pass is **not stable**: two `R` kites can change their order. With identical kites nobody can tell, but with records it would matter, as in the previous problem.

### Common mistakes

- `mid++` after the blue swap: an unseen letter is skipped, and the rope can stay unsorted.
- `while (mid < hi)`: the last unseen letter is never checked.
- Counting a swap when the places are equal.
- Swapping `s[lo]` with `s[hi]` in the blue rule instead of `s[mid]` with `s[hi]`.
- Using `swap` as the name of your own function in C++ next to `using namespace std`.
- Copying the string in a function that should change it: in C++ `string s` instead of `string& s` sorts a copy.

### Testing against the brute force

The brute force follows the rules on an immutable string, so it shares no code with the fast version. Run both on many short random ropes, including ropes with only one or two colours. Wrong turn 1 shows up on ropes like `WBR`; wrong turn 2 on any rope that starts with `R`. Also check that the count never passes `#R + #B`: it is a third, independent check.

### Edge cases our tests check

One kite of each colour, only `W` (zero swaps), only `R` (every swap would be with itself, so 0) and only `B` (`n - 1` swaps), the blocks `WBR` repeated, a rope that is already sorted, a fully reversed rope, `R` and `B` mixed with no `W`, and ropes of `2 · 10^5` kites.

### Interview follow-ups

- "Do it with fewer swaps." Our rules already skip self-swaps. Swaps of two equal letters at different places (a `B` with a `B`) could be skipped too, by moving `hi` past `B` letters first; that is a different count, so agree on the definition before you optimise it.
- "Four colours." One pass with three-way partition does not extend directly; do two passes, or count and write if stability and swaps do not matter.
- "Sort an array of 0, 1, 2." The same pass with 0, 1, 2 in place of `R`, `W`, `B`.
- "Partition around a value `x` in place." Replace "is `R`" by `< x`, "is `W`" by `== x`: this is the partition step of three-way quick sort.

**Reflection links a new idea to an old one: the three markers are a loop invariant with four parts, and the only subtle line, "`mid` stays after a blue swap", is the invariant telling you that the letter from `hi` is still unseen.**
