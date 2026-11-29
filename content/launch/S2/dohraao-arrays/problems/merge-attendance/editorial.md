## Problem

**We get two attendance sheets of roll numbers. Each sheet is in increasing order and has no repeats inside it. We must print every roll number that is on at least one sheet, in increasing order, each roll number once, and we must do it without sorting.**

```text
Input              Output
5 3                2 3 5 8 9 12 15
3 5 8 12 15
2 5 9
```

Roll 5 is on both sheets, so it is printed once. 2 and 9 are only on the afternoon sheet, and 3, 8, 12 and 15 only on the morning sheet. The answer mixes the two sheets so that the whole list goes up.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. Two lists that are "already in increasing order" are a strong hint: the order is a gift, and the solution should use it instead of throwing it away.

Let's break the statement into its **key parts**:

- We get **two sheets**: `a` with `n` roll numbers (morning) and `b` with `m` roll numbers (afternoon).
- Each sheet is **strictly increasing**. So inside one sheet there are **no repeats**.
- A roll number can be on **both sheets**. Then it must be printed **once**. This is important.
- The answer must be in **increasing order**. Not "morning first, then afternoon". The two sheets are mixed.
- Roll numbers go up to `10^9`. That is too big for a count array of roll numbers.
- The statement asks us to build the list **in one walk**, without sorting.

We write the whole program ourselves, so let's write its shape first. The work goes into one helper function that takes the two sheets and returns the merged list:

```cpp
vector<int> mergeLists(const vector<int>& a, const vector<int>& b) {
    vector<int> merged;
    // walk a and b together, push every roll number once, in order
    return merged;
}

int main() {
    // read n and m, read a, read b
    // print mergeLists(a, b) on one line with single spaces
    return 0;
}
```

We do not know yet how the walk works. But we know the input, the output and that the answer is a **dynamic array** whose length we do not know in advance: somewhere between `max(n, m)` and `n + m`.

### Questions about the sheets

- Can a sheet be empty? **No**. `n` and `m` are at least 1.
- Is each sheet sorted? **Yes**, strictly increasing.
- Can a roll number repeat inside one sheet? **No**.
- Can the same roll number be on both sheets? **Yes**. Many students came to both sessions.
- Can the sheets have different lengths? **Yes**. One can have 1 number and the other `5·10^4`.

### Questions about the numbers

- How big is a roll number? **Up to `10^9`**. It fits in a 32-bit `int`. We only compare roll numbers; we never add them, so there is no overflow to fear.
- Can a roll number be 0 or negative? **No**. They start at 1.

### Questions about the output

- How long is the answer? **Between `max(n, m)` and `n + m` numbers.** It is `max(n, m)` when one sheet holds all of the other, and `n + m` when no number is shared.
- Is the answer ever empty? **No**.
- Format? One line, single spaces, no space at the end.

> **Note:** The questions look small, but each answer shapes the code. "Sorted" tells us which walk to use, "shared numbers" tells us we need an equal case, and "different lengths" warns us that one sheet can run out long before the other.

We have a good basic picture now. Let's move to the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a = 1 3 5      b = 2 4 6      ->  1 2 3 4 5 6
```

**Why this example?** No number is shared, and the sheets take turns. The answer is longer than either sheet, and every number moves into its place between numbers of the other sheet.

```text
a = 1 2 3      b = 1 2 3      ->  1 2 3
```

**Why this example?** This is the other extreme: everything is shared. The answer has only 3 numbers, not 6. Any idea that copies both sheets fails here.

```text
a = 40 50 60   b = 10 20      ->  10 20 40 50 60
```

**Why this example?** The second sheet comes first in the answer. And after we take 10 and 20, sheet `b` is finished while all of sheet `a` is still waiting. An idea that stops when one sheet ends prints only `10 20`.

```text
a = 3 5 8 12 15   b = 2 5 9   ->  2 3 5 8 9 12 15
```

**Why this example?** It mixes everything: both sheets give numbers, one number is shared, and sheet `a` has a tail (12 and 15) after `b` ends. It is still small enough to keep in our head. This is the example we will run by hand.

Some observations:

- The **smallest roll number overall** must be the first number of the answer. Since both sheets are increasing, the smallest number of a sheet is its **first** number. So the first number of the answer is `min(a[0], b[0])`.
- After we print a number, we can forget it. What is left is again two increasing sheets, only shorter. So the same rule gives the **next** number: the smaller of the two **fronts**.
- A "front" is just an index. We never need to delete anything from a sheet. We keep `i` for the front of `a` and `j` for the front of `b`.
- When the two fronts are **equal**, it is a shared roll number. We print it once and move **both** indices, because both sheets have used it.
- The answer is at least `O(n + m)` long in the worst case, so no solution can be faster than `O(n + m)`.

### Brute force

Let's start from index 0 with the most direct idea, one that needs no cleverness at all. We want the numbers in increasing order, with no repeats. So: find the smallest number on either sheet, print it, then find the smallest number **bigger than the one we just printed**, print it, and so on, until no number is left.

On `a = 3 5 8 12 15`, `b = 2 5 9`:

- Smallest number bigger than 0: we look at all 8 numbers and find 2.
- Smallest number bigger than 2: look at all 8 again, find 3.
- Smallest bigger than 3: 5. The 5 on sheet `b` is not bigger than 5, so it can never be printed again. Repeats vanish on their own.
- Then 8, 9, 12, 15, and then nothing is bigger than 15, so we stop.

```python
result = []
last = 0
while True:
    best = None
    for x in both:
        if x > last and (best is None or x < best):
            best = x
    if best is None:
        break
    result.append(best)
    last = best
```

This is correct, and it does not even need the sheets to be sorted. That is exactly its problem: it **ignores the gift**. Every printed number costs a scan of all `n + m` numbers. With `n + m = 10^5` that is about `10^10` steps. Far too slow.

What do the boxes of complexity tell us? `O((n + m)²)` is what we have. `O((n + m) log (n + m))` would be sorting, but sorting would throw away the order we were given, and we have not learned it yet anyway. `O(n + m)` means one pass where each step is `O(1)`. Our observations already point there: each step looks at only two numbers, the two fronts.

### Optimal

Here is the plan in words:

1. Set `i = 0`, `j = 0`, and an empty list `merged`.
2. While **both** sheets have numbers left (`i < n` and `j < m`):
   - If `a[i] < b[j]`: push `a[i]`, move `i`.
   - If `a[i] > b[j]`: push `b[j]`, move `j`.
   - Otherwise they are equal: push it **once**, move **both**.
3. When the loop stops, one sheet is finished. The other may still have numbers. Copy what is left of `a` (from `i` on) and what is left of `b` (from `j` on). Only one of these two copies does anything.

Why is step 3 safe? Every number left on the unfinished sheet is bigger than every number already printed: it is bigger than its own sheet's earlier numbers, and it lost (or tied) no comparison yet with the other sheet's numbers. And the leftover is already in increasing order. So we can copy it as it is.

Let's run it by hand on `a = 3 5 8 12 15`, `b = 2 5 9`, starting from index 0:

- `i = 0, j = 0`: `a[0] = 3`, `b[0] = 2`. `3 > 2`, so push 2, `j = 1`. merged: `2`.
- `i = 0, j = 1`: `3 < 5`, so push 3, `i = 1`. merged: `2 3`.
- `i = 1, j = 1`: `5 = 5`. Push 5 once, `i = 2`, `j = 2`. merged: `2 3 5`.
- `i = 2, j = 2`: `8 < 9`, so push 8, `i = 3`. merged: `2 3 5 8`.
- `i = 3, j = 2`: `12 > 9`, so push 9, `j = 3`. Now `j = m`, so sheet `b` is finished and the loop stops.
- Leftover of `a`: push 12, push 15. Leftover of `b`: nothing.
- merged: `2 3 5 8 9 12 15`. It matches.

Let's also run the second sample, `a = 40 50 60`, `b = 10 20`, because it ends the other way:

- `i = 0, j = 0`: `40 > 10`, push 10, `j = 1`.
- `i = 0, j = 1`: `40 > 20`, push 20, `j = 2`. Sheet `b` is finished after only two steps, and `i` has not moved at all.
- Leftover of `a`: push 40, 50 and 60. merged: `10 20 40 50 60`.

So the tail can be a whole sheet. The tail copy is not a small fix for a rare case; here it does most of the work.

Recap of what we found:

1. The next number is always the **smaller front**, because both sheets are increasing.
2. **Equal fronts** are one shared student: one push, two moves.
3. The loop ends when **one** sheet ends, so a **tail copy** is needed for the other.

Let's look at three wrong turns, because each is a real mistake, and each one teaches something.

**Wrong turn 1: put one sheet after the other.** "Print `a`, then print the numbers of `b` that are not in `a`." Every number is printed once, so it looks fine on the first sample's eye test. But on `a = 40 50 60`, `b = 10 20` it prints `40 50 60 10 20`. **Lesson: "each once" and "in order" are two separate requirements. Check both.**

**Wrong turn 2: one comparison with `<=`.** "If `a[i] <= b[j]` take `a[i]`, else take `b[j]`." This is the classic merge, and it is correct when we want to **keep** repeats. On our sample it takes the 5 from `a` first, and on the next step it compares `8` with `5` and takes the 5 from `b` too: `2 3 5 5 8 9 12 15`. **Lesson: when the statement says "each once", the equal case needs its own branch.**

**Wrong turn 3: forget the tail.** The `while (i < n && j < m)` loop looks complete, and it handles every comparison. But on our sample it stops after 9, and 12 and 15 are never printed. On `a = 40 50 60`, `b = 10 20` it prints only `10 20`. **Lesson: a loop over two sequences that stops when either ends almost always needs a clean-up step for the other.**

> **Note:** Notice that all three wrong turns pass some test that "looks normal". This is why we chose examples with a shared number, a sheet that comes first, and a tail. Good examples are chosen to break wrong ideas.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Do both indices start at 0? Yes.
- Does the main loop run only while **both** `i < n` and `j < m`? Yes, so `a[i]` and `b[j]` always exist inside it.
- Does each branch move at least one index? Yes, so the loop always ends.
- Does the equal branch push **once** and move **both**? Yes.
- After the loop, are both tails copied? Yes, `a` from `i` and `b` from `j`. One of them is empty.
- Is `merged` a dynamic array (`vector`, `ArrayList`, Python list)? Yes, because its length is not known in advance.
- Is the output one line with single spaces? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the two indices move along their sheets, the smaller front goes into the list, and the shared 5 goes in only once.

[[visual:merge-attendance-dry-run]]

> **Note:** A good habit after writing any loop over two arrays: try to break it yourself. Give it a case where the first array ends first, one where the second ends first, and one where they end together. Testing your own code with cases chosen to hurt it is how the lesson sticks.

### What is the time complexity?

Every step of the main loop moves `i`, `j` or both, and the tail loops move one index per step. `i` can move at most `n` times and `j` at most `m` times, so there are at most `n + m` steps, and each step does `O(1)` work. The time complexity is `O(n + m)`, the best possible, since the answer itself can have `n + m` numbers.

### What is the space complexity?

`O(n + m)` for the merged list. If we print while we walk, instead of storing, the extra space is `O(1)`.

### Interesting observations

- The brute force did not need the sheets to be sorted, and that is why it was slow. The fast idea uses the order on every single step.
- Two indices on two arrays are the same idea as two pointers on one array: each pointer only moves forward, so the total work is the sum of the lengths.
- The equal case is where "union" differs from "merge". The same loop with three small changes gives the **common** students (push only on equal) or the students who came **only in the morning** (push `a[i]` only when `a[i] < b[j]`, and copy only the tail of `a`).
- A count array was not possible because roll numbers go up to `10^9`. When values are big but the lists are sorted, two indices replace the count array.

### Related problems

From our own bank: `warehouse-restock` (the same "each id once, in increasing order" output, built with a count array because the ids were small), `odd-one-out-id` (another "which values appear how often" question, again with small values), and `people-per-hour` (a count array over the 24 hours of a day).

### Common mistakes

- Printing one sheet after the other.
- Using `<=` and printing a shared roll number twice.
- Forgetting to copy what is left of the longer sheet.
- Writing the tail copy for only one of the two sheets.
- Moving only one index on equal fronts, which prints the number twice in a later step.

### Edge cases our tests check

Two identical sheets, one sheet inside the other, sheets that take turns, a sheet whose numbers are all smaller than the other's (in both orders), one shared number in the middle, equal last numbers, single numbers on each sheet, the roll numbers 1 and `10^9`, and full-size sheets of `5·10^4` numbers each with many shared numbers.

### Interview follow-ups

- "Print only the students who came to both sessions." Push only in the equal branch, and drop the tail copies.
- "Merge `k` sheets." Merge them two at a time, or keep one index per sheet and take the smallest front each time; a heap makes that fast, and heaps come in a later stage.
- "The sheets are not sorted." Then sort them first, which you will learn in the next stage, or use a set.
- "Do it without the extra list." Print each number as soon as it is chosen.

**Reflection links a new idea to an old one: this is the two-pointer walk from the traversal chapter, run on two arrays at once, with the dynamic array from the vectors chapter holding the answer.**
