## Problem

**We get `n` fares and a seat `p` that counts from 1. Inside `deleteAt(a, size, p)` we must remove the `p`-th fare by moving every later fare one box to the left, in the same array, and return the new size, which is `size - 1`.**

```text
Input                Output
7                    20 15 50 35 10 25
20 35 15 50 35 10 25
2
```

The fare in seat 2 is `35`. It goes, and the five fares behind it move one seat forward. The other `35` stays.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- `p` is a **place counted from 1**. The box to remove is `p - 1`.
- Every fare **after** it moves **one box left**. Fares before it stay.
- We change `a` **in place** and **return the new size**. This is important: the harness prints only the first new-size boxes.
- We remove **one place**, not one value. Equal fares elsewhere stay.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int deleteAt(vector<int>& a, int size, int p) {
    int pos = p - 1;
    // move a[pos + 1 .. size - 1] one box to the left
    size--;
    return size;
}
```

An array cannot really get shorter. We only **stop counting** its last box. That is why the size is returned.

### Questions about the list

- Can it be empty? **No**. There is at least 1 passenger.
- How long can it be? **Up to 10^5.**
- Can two fares be equal? **Yes**.

### Questions about `p`

- Smallest `p`? **1**, the front seat. Then every other fare moves.
- Biggest `p`? **`n`**, the back seat. Then nothing moves; only the size drops.

### Questions about the output

- Can the output be empty? **Yes**, when `n = 1`. Then we print an empty line. The harness does that when the new size is `0`.

> **Note:** Always ask "can the answer be empty, and what do we print then?" Many wrong answers come from this one case.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
20 35 15 50 35 10 25,  p = 2  ->  20 15 50 35 10 25
```

**Why this example?** The hole is near the front, so five fares move. It also has a repeat, `35`, so we can see that only one place goes.

```text
1 2 3 4 5,  p = 5             ->  1 2 3 4
```

**Why this example?** The last seat. Nothing moves; only the size changes. A loop that runs here is a bug.

```text
40,  p = 1                    ->  (empty line)
```

**Why this example?** One passenger. The answer is empty, and the new size is `0`.

We will use the first example for our hand run.

Some observations:

- After the delete, box `i` (for `i ≥ pos`) holds the fare that was in box `i + 1`.
- The free box appears at the **right end**, box `size - 1`. It still holds a value, but we no longer count it.
- If we copy into a box whose value has not moved yet, we lose that value. So the order of the moves matters again.

### Brute force

The first idea: build a new list and skip box `p - 1`.

```python
b = []
for i in range(n):
    if i != p - 1:
        b.append(a[i])
```

This is correct and `O(n)`, but it uses a second array. Let's close the hole inside `a`.

### Optimal

The hole is at box `pos`. Its right neighbour can move into it at once: nothing is lost, because the hole held the fare we are throwing away. Then the neighbour's old box is the new hole. So we walk **from the hole to the right end**:

```python
def delete_at(a, size, p):
    pos = p - 1
    for i in range(pos, size - 1):
        a[i] = a[i + 1]
    size -= 1
    return size
```

Let's run it by hand on `20 35 15 50 35 10 25`, where `size = 7`, `p = 2`, so `pos = 1`. We start at `i = 1`:

- `i = 1`: `a[1] = a[2] = 15`. Now `20 15 15 50 35 10 25`.
- `i = 2`: `a[2] = a[3] = 50`. Now `20 15 50 50 35 10 25`.
- `i = 3`: `a[3] = a[4] = 35`. Now `20 15 50 35 35 10 25`.
- `i = 4`: `a[4] = a[5] = 10`. Now `20 15 50 35 10 10 25`.
- `i = 5`: `a[5] = a[6] = 25`. Now `20 15 50 35 10 25 25`.
- `i = 6` is not `< size - 1 = 6`, so the loop stops. `size` becomes `6`.

The first 6 boxes are `20 15 50 35 10 25`. The old `25` in box `6` is still there, but it is outside the size, so it is not printed.

A wrong turn worth seeing: "Why not shift from the right, `for i from size - 2 down to pos: a[i] = a[i + 1]`?" The first step copies `25` into box `5` and **destroys** the `10` before it has moved. That `25` is copied again and again, and we get `20 25 25 25 25 25`. **But that is the wrong answer!** Another slip is shifting correctly but forgetting `size--`: the harness then prints 7 numbers, `20 15 50 35 10 25 25`. **Lesson: to close a hole, shift starting next to the hole, and always update the size.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we use `pos = p - 1`? Yes.
- Does `i` start at `pos` and stop before `size - 1`, so `a[i + 1]` is always a real box? Yes.
- Do we decrease `size` and **return** it? Yes.
- With `p = n`, does the loop run zero times? Yes.
- With `n = 1`, is the new size `0`, so the harness prints an empty line? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the fares move left one by one, then the size drops.

[[visual:delete-position-dry-run]]

### What is the time complexity?

The loop moves `size - 1 - pos` values, at most `n - 1` when `p = 1`. So the time complexity is `O(n)`. Deleting the last fare is `O(1)`.

### What is the space complexity?

`O(1)` extra: only `pos` and `i`.

### Interesting observations

- Insert and delete are mirror images. Insert shifts right **from the end**; delete shifts left **from the hole**. In both, we start where the free box is.
- After a delete, the array still has its old length. The size counter is what makes it "shorter".
- The leftover copy at the end is harmless, as long as nobody reads past the size.

### Common mistakes

- Forgetting `size--`, so the last fare is printed twice.
- Shifting from the right end, so the last fare fills every box after the hole.
- Forgetting `p - 1`, which removes the wrong fare.
- Running the loop to `size` instead of `size - 1`, which reads `a[size]`, a box past the end.

### Edge cases our tests check

`n = 1` (empty output), `p = 1`, `p = n`, `p = n - 1`, every fare equal, repeating fares, and lists of `10^5` fares with `p = 1`.

### Interview follow-ups

- "Remove every fare equal to `v`, keeping the order." Deleting one by one is `O(n^2)`. The read/write walk from the lesson does it in one pass.
- "Delete many seats at once." Mark them first, then do one read/write pass.

**Reflection links a new idea to an old one: deleting is inserting played backwards, and in both the size counter tells the truth about the array.**
