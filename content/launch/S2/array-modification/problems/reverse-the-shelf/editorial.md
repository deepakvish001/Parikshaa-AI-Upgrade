## Problem

**For each shelf we get the prices of its boxes from left to right. We must reverse the order inside the same array, with no second array, using a function `reverseShelf(a)` that swaps pairs of boxes from the two ends inwards.**

```text
Input                Output
2                    9 11 25 7 18 4
6                    1 8 50 3 3
4 18 7 25 11 9
5
3 3 50 8 1
```

On the first shelf `4` and `9` change places, then `18` and `11`, then `7` and `25`. On the second shelf the middle box `50` never moves.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `t` shelves. Each shelf is one array `a` of `n` prices.
- We must change `a` **in place**. The function returns nothing; the harness prints `a` after the call.
- We may not build a second array. Kavya has **only one shelf** and two hands.
- Repeats stay. If two boxes cost `3`, the answer shows `3` twice.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void reverseShelf(vector<int>& a) {
    int left = 0;
    int right = (int)a.size() - 1;
    // swap pairs from the ends inwards
}
```

The `&` matters. It means `a` is main's own vector, not a copy, so every change we make is the change main prints.

### Questions about the shelf

- Can a shelf be empty? **No**. There is at least 1 box.
- How many boxes in total? **Up to 10^5**, over all shelves together.
- Can two prices be equal? **Yes**.
- Is the shelf sorted? **No**. Any order is possible.

### Questions about the prices

- How big is a price? **From 1 to 10^6.** A 32-bit `int` is enough, because we only move numbers and never add them.

### Questions about the output

- One line per shelf, single spaces, no space at the end. The harness does this for us.

> **Note:** Many test cases in one input is normal in contests. Our function handles one shelf; the loop in `main` calls it `t` times. Keep the two jobs apart.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4 18 7 25 11 9   ->  9 11 25 7 18 4
```

**Why this example?** Six different prices in no order, an even length. We can check every place by eye.

```text
3 3 50 8 1       ->  1 8 50 3 3
```

**Why this example?** An odd length. The middle box `50` has no partner, so we will see whether our loop leaves it alone. It also has a repeat.

```text
42               ->  42
```

**Why this example?** One box. There is nothing to swap, so the loop must not run at all.

We will use the first example for our hand run. Six boxes are enough to see the pattern and few enough to keep in our head.

Some observations:

- Box `0` and box `n - 1` change places. Then box `1` and box `n - 2`. Every pair adds up to `n - 1`.
- Each swap fixes **two** boxes at once, so we need only about `n / 2` swaps.
- When the two indexes meet or cross, every pair is done.

### Brute force

The first idea: build a reversed copy with a backwards loop, then copy it back.

```python
b = []
i = n - 1
while i >= 0:
    b.append(a[i])
    i -= 1
for j in range(n):
    a[j] = b[j]
```

This is correct and it is `O(n)`. But it needs a second array `b` of size `n`, a second shelf. The task says to work on the one shelf we have. Let's do the swaps right there.

### Optimal

We use **two pointers** from the lesson: `left` starts at `0`, `right` starts at `n - 1`. While `left < right`, we swap `a[left]` and `a[right]`, then move both inwards.

```python
def reverse_shelf(a):
    left = 0
    right = len(a) - 1
    while left < right:
        tmp = a[left]
        a[left] = a[right]
        a[right] = tmp
        left += 1
        right -= 1
```

Let's run it by hand on `4 18 7 25 11 9`, where `n = 6`, starting from index `0`:

- `left = 0`, `right = 5`: swap `4` and `9`. The shelf is `9 18 7 25 11 4`.
- `left = 1`, `right = 4`: swap `18` and `11`. The shelf is `9 11 7 25 18 4`.
- `left = 2`, `right = 3`: swap `7` and `25`. The shelf is `9 11 25 7 18 4`.
- Now `left = 3` and `right = 2`. `left < right` is false, so the loop stops after 3 swaps.

On `3 3 50 8 1` the loop swaps `(0, 4)` and `(1, 3)`, then `left = right = 2` and it stops. The `50` stays in the middle, which is right.

A wrong turn worth seeing: "Why not loop `i` from `0` to `n - 1` and swap `a[i]` with `a[n - 1 - i]`?" Let's try it on `10 20 30 40`. For `i = 0` and `i = 1` we get `40 30 20 10`. But then `i = 2` swaps boxes `2` and `1` back, and `i = 3` swaps boxes `3` and `0` back. We end with `10 20 30 40`, the shelf we started with. **Lesson: a reverse by swapping covers only the first half. Stop when the two indexes meet.**

Another slip is the swap itself. Writing `a[left] = a[right]; a[right] = a[left];` loses the old `a[left]`, so both boxes get the right-hand price. **We need the third variable `tmp`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `right` start at `n - 1`, not at `n`? Yes.
- Is the loop test `left < right`, so each pair is swapped once? Yes.
- Do we save `a[left]` in `tmp` before we overwrite it? Yes.
- Do **both** indexes move in every step? Yes.
- Does a shelf of 1 box skip the loop? Yes, `0 < 0` is false.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, swap by swap, for both shelves.

[[visual:reverse-shelf-dry-run]]

### What is the time complexity?

Each shelf needs `n / 2` swaps, and each swap is three assignments, so the time complexity is `O(n)` per shelf. Over all shelves it is `O(sum of n)`, at most `10^5` steps.

### What is the space complexity?

`O(1)` extra: two indexes and one `tmp`. The brute force needed `O(n)` for the copy.

### Interesting observations

- One swap fixes two boxes, so the loop runs only over half the array.
- `left + right` stays `n - 1` in every step, the same rule as `a[i]` and `a[n - 1 - i]`.
- In place saves memory, but the old order is gone. If the caller still needs it, make a copy first.

### Common mistakes

- Looping over all `n` boxes: the second half swaps every pair back.
- Starting `right` at `n`: there is no box `n`. Java throws `ArrayIndexOutOfBoundsException`; C++ quietly reads garbage.
- Swapping without `tmp`, so one price is lost.
- Taking `vector<int> a` without `&` in C++: the function reverses its own copy and main prints the old shelf.

### Edge cases our tests check

Shelves of 1 and 2 boxes, every price equal, shelves that read the same from both ends, even and odd lengths, `10^4` tiny shelves, and one long shelf of `10^5` boxes.

### Interview follow-ups

- "Reverse only the first `k` boxes." The same loop with `right = k - 1`.
- "Reverse a string in place." A string is an array of characters; the same two pointers work.

**Reflection links a new idea to an old one: reversing in place is the old `a[i]` and `a[n - 1 - i]` pairing, done for the first half only.**
