## Problem

**We get a row of `n` jersey numbers. We must swap box `0` with box `1`, box `2` with box `3`, and so on, inside the same array, with a function `swapNeighbourPairs(a)`. With an odd `n` the last box has no partner and stays.**

```text
Input                    Output
9                        4 11 7 25 2 30 9 16 5
11 4 25 7 30 2 16 9 5
```

Four pairs change places: `11` and `4`, `25` and `7`, `30` and `2`, `16` and `9`. The ninth student, `5`, has no partner.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get one array `a` of `n` numbers.
- The pairs are **fixed**: `(0, 1)`, `(2, 3)`, `(4, 5)`, ... Box `1` is never paired with box `2`.
- With an odd `n`, **the last box stays**. This is the important part.
- We change `a` **in place**. The function returns nothing; the harness prints `a`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void swapNeighbourPairs(vector<int>& a) {
    int n = a.size();
    // for each pair (i, i + 1): swap
}
```

We already know how to swap two boxes. The question is how `i` moves and when it stops.

### Questions about the row

- Can the row be empty? **No**. There is at least 1 student.
- How long can it be? **Up to 10^5**.
- Can `n` be odd? **Yes**. Then one student is left over.
- Can two numbers be equal? **Yes**. A pair of equal numbers looks the same after the swap.

### Questions about the numbers

- How big is a number? **From 1 to 10^6.** An `int` is enough; we only move numbers.

### Questions about the output

- One line, single spaces, all `n` numbers. The harness does this.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
11 4 25 7 30 2 16 9 5  ->  4 11 7 25 2 30 9 16 5
```

**Why this example?** Odd length, all numbers different. We can check each pair by eye and see that the last box stays.

```text
10 20 30 40  ->  20 10 40 30
```

**Why this example?** Even length. Every student has a partner, so the loop must reach the very last box.

```text
7  ->  7
```

**Why this example?** One student. There is no pair at all, so the loop must not run.

We will hand run the first example. It has four pairs and one leftover box, so it shows both the main step and the stop.

Some observations:

- The first box of each pair is `0, 2, 4, ...`: **the even indexes**. So `i` grows by `2`, not by `1`.
- A pair `(i, i + 1)` is complete only if `i + 1` is still a box: `i + 1 < n`.
- There are `n / 2` pairs (integer division). For `n = 9` that is `4`.

### Brute force

The first idea: build a new list, pair by pair, second partner first.

```python
b = []
i = 0
while i < n:
    if i + 1 < n:
        b.append(a[i + 1])
        b.append(a[i])
    else:
        b.append(a[i])
    i += 2
for j in range(n):
    a[j] = b[j]
```

This is correct and `O(n)`. But it needs a second array and an extra `if` for the leftover box. The swap in place is shorter.

### Optimal

We let `i` take the values `0, 2, 4, ...` while `i + 1 < n`, and swap `a[i]` with `a[i + 1]`.

```python
def swap_neighbour_pairs(a):
    i = 0
    while i + 1 < len(a):
        tmp = a[i]
        a[i] = a[i + 1]
        a[i + 1] = tmp
        i += 2
```

Let's run it by hand on `11 4 25 7 30 2 16 9 5`, where `n = 9`, starting from index `0`:

- `i = 0`: `1 < 9`, swap `11` and `4`. Now `4 11 25 7 30 2 16 9 5`.
- `i = 2`: `3 < 9`, swap `25` and `7`. Now `4 11 7 25 30 2 16 9 5`.
- `i = 4`: `5 < 9`, swap `30` and `2`. Now `4 11 7 25 2 30 16 9 5`.
- `i = 6`: `7 < 9`, swap `16` and `9`. Now `4 11 7 25 2 30 9 16 5`.
- `i = 8`: `9 < 9` is false, so we stop. Box `8`, the `5`, was never touched.

That is the expected output.

A wrong turn worth seeing: "Loop `i` from `0` to `n - 2` with `i += 1`, and swap `a[i]` with `a[i + 1]`." Let's try it on `10 20 30 40`. `i = 0` gives `20 10 30 40`. Now `i = 1` swaps boxes `1` and `2`: `20 30 10 40`. Then `i = 2`: `20 30 40 10`. The `10` has walked to the end, and every other number moved one box left. **Lesson: when the pairs do not overlap, the index jumps a whole pair, `i += 2`.**

The other slip is the loop test. With `for (i = 0; i < n; i += 2)` and `n = 9`, the last step has `i = 8` and touches `a[9]`. There is no box `9`. Java throws `ArrayIndexOutOfBoundsException`; C++ reads and writes memory it does not own, and the last number comes out as garbage. The test `i + 1 < n` asks the real question: **is the partner there?**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `i` start at `0`? Yes.
- Does `i` grow by `2`? Yes.
- Is the loop test `i + 1 < n`? Yes, so `a[i + 1]` always exists.
- Do we save `a[i]` in `tmp` before we overwrite it? Yes.
- With `n = 1`, does the loop skip? Yes, `1 < 1` is false.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, pair by pair.

[[visual:swap-pairs-dry-run]]

### What is the time complexity?

The loop runs `n / 2` times and each step is one swap, so the time complexity is `O(n)`.

### What is the space complexity?

`O(1)` extra: the index `i` and one `tmp`. The brute force needed `O(n)` for the new list.

### Interesting observations

- The pairs never overlap, so every swap is independent. We could do them in any order.
- `i += 2` visits the even indexes. The odd indexes are only ever touched as `i + 1`.
- Doing the whole thing twice gives back the starting row: each pair swaps and swaps back.

### Common mistakes

- `i += 1`: overlapping swaps carry the first number to the end.
- The test `i < n` with `i += 2`: reads `a[n]` when `n` is odd.
- Swapping without `tmp`, so one number is lost.
- Forgetting the `&` in C++: the function changes its own copy.

### Edge cases our tests check

One student, one pair, odd and even lengths, pairs of equal numbers, the biggest numbers, and rows of `10^5` and `99999` students.

### Interview follow-ups

- "Reverse every block of `k`." Here the blocks have size `2`; for a general `k` use the two-pointer reverse on each block.
- "Swap pairs in a linked list." Same idea, but you change links instead of boxes.

**Reflection links a new idea to an old one: a loop that jumps by `2` is the plain loop over pairs, and the test `i + 1 < n` is the old bounds check asked about the partner.**
