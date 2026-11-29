## Problem

**A shelf starts with `n` packet codes. Then `q` jobs come: `I p x` puts `x` in as packet number `p`, `D p` takes packet number `p` away, and `R` reverses the shelf. We must keep the shelf in one array with a counter `size`, write `insertAt`, `deleteAt` and `reverseShelf`, and print the shelf at the end.**

```text
Input          Output
4 6            2 21 8 6 5
5 8 13 21
I 2 6
D 4
I 5 34
R
D 1
I 1 2
```

The shelf goes `5 8 13 21` → `5 6 8 13 21` → `5 6 8 21` → `5 6 8 21 34` → `34 21 8 6 5` → `21 8 6 5` → `2 21 8 6 5`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. In a simulation problem, the questions are about the rules of each operation: where do places start, what happens at the ends, can the thing become empty?

Let's break the statement into its **key parts**:

- We start with `n` **packet codes** from left to right.
- There are **three kinds of jobs**, and they come in order. Each job works on the shelf **as it is at that moment**.
- Places are counted **from 1**. "Packet number `p`" lives in box `p - 1` of the array. This is important: the input speaks in places, the array speaks in boxes.
- The length **changes**: `I` adds one packet, `D` removes one, `R` keeps the length.
- We keep the shelf in **one array** with spare room and a **counter `size`**, as the lesson did for insert and delete.
- At the end we print the first `size` boxes. The shelf **can be empty**, and then we print an empty line.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int insertAt(vector<int>& a, int size, int p, int x) {
    // make a hole at box p - 1, put x there
    return size + 1;
}

int deleteAt(vector<int>& a, int size, int p) {
    // close the hole at box p - 1
    return size - 1;
}

void reverseShelf(vector<int>& a, int size) {
    // reverse a[0..size - 1] only
}
```

We don't know the loops yet. But we already know the contract of each function: what comes in (the array by reference, the current `size`, the place), what changes (the boxes of `a`), and what comes back (the new `size`). The caller must **store** that returned size, or the change in length is lost.

### Questions about the shelf

- Can it start empty? **No**. `n ≥ 1`.
- How many packets can it hold? At most `n + q`, because each job adds at most one packet. With `n, q ≤ 2000`, that is **at most 4000 boxes**.
- Can two packets have the same code? **Yes**. We work with places, not codes, so this changes nothing.
- Can the shelf become empty? **Yes**, after enough `D` jobs. And it can fill again after that.

### Questions about the jobs

- What can `p` be for `I`? **From 1 to `size + 1`.** `p = 1` puts the packet at the left end; `p = size + 1` puts it right after the last one.
- What can `p` be for `D`? **From 1 to `size`.** A `D` never comes when the shelf is empty.
- What does `R` do on an empty shelf or a shelf of one? **Nothing visible**, and our code must not break there.

> **Note:** "Do places start at 0 or 1?" is the most important question in any problem with positions. Here they start at 1, so every place turns into a box with `- 1`. Write that conversion in one fixed spot, and do not sprinkle `+ 1` and `- 1` everywhere.

### Questions about the output

- One line with the codes, single spaces. If `size = 0`, the line is empty but we still print the newline.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
5 8 13 21 | I 2 6, D 4, I 5 34, R, D 1, I 1 2   ->  2 21 8 6 5
```

**Why this example?** It uses all three jobs, inserts at the middle, the right end and the left end, deletes in the middle and at the left end, and reverses after the length has changed. It is the first sample, and we will use it for our hand run.

```text
7 9 | D 1, R, D 1   ->  (empty line)
```

**Why this example?** The shelf runs empty. It checks that `R` on one packet is harmless and that we print an empty line, not nothing and not a `0`.

```text
1 2 3 | I 2 7, R, D 4, R   ->  7 2 3
```

**Why this example?** `R` comes once when the shelf is longer than at the start and once when it is back to the start length. A reverse that uses the starting length `n` instead of `size` goes wrong here.

Some observations:

- `I p x` at place `p` moves every packet from box `p - 1` to box `size - 1` one box to the right. If `p = size + 1`, nothing moves.
- `D p` moves every packet from box `p` to box `size - 1` one box to the left. If `p = size`, nothing moves.
- `R` only touches boxes `0` to `size - 1`. The spare boxes after them are not part of the shelf.
- Each job costs at most `size` steps, and `size ≤ 4000`. With `2000` jobs that is at most `8·10^6` simple steps. So doing each job directly, one shift at a time, is fast enough. The constraints are small on purpose.

### Brute force

The most direct idea: let a list do the work. Python lists have `insert`, `pop` and `reverse`.

```python
shelf.insert(p - 1, x)
shelf.pop(p - 1)
shelf.reverse()
```

This is correct, and it is how we check our answer in the tests. But it hides exactly the thing this problem wants us to practise: an array has a fixed size, and inserting or deleting in the middle means **shifting** values. In C++ a `vector` has `insert` and `erase` too, and in Java an `ArrayList`, but each one does the same shifting inside. Let's write that shifting ourselves, once, carefully.

### Optimal

**The array and the counter.** We make an array of `n + q` boxes, copy the `n` codes into boxes `0` to `n - 1`, and set `size = n`. The boxes from `size` on are spare room. Their values do not matter, because we never print them.

**Insert at place `p`.** We need a hole at box `p - 1`. The lesson's rule: **shift from the end**. Box `size` (the first spare box) gets box `size - 1`, then box `size - 1` gets box `size - 2`, and so on, down to box `p` getting box `p - 1`. Then box `p - 1` is free, and we write `x` there.

```python
def insert_at(a, size, p, x):
    for i in range(size, p - 1, -1):
        a[i] = a[i - 1]
    a[p - 1] = x
    return size + 1
```

Why from the end? If we went from the front, `a[p] = a[p - 1]` would overwrite `a[p]` before we moved it, then `a[p + 1] = a[p]` would copy the same value again, and the whole tail would become copies of one packet.

**Delete at place `p`.** We close the hole at box `p - 1`. Now we **shift from the front**: box `p - 1` gets box `p`, box `p` gets box `p + 1`, up to box `size - 2` getting box `size - 1`. Then the last used box is a stale copy, and `size - 1` tells everyone it is no longer part of the shelf.

```python
def delete_at(a, size, p):
    for i in range(p - 1, size - 1):
        a[i] = a[i + 1]
    return size - 1
```

**Reverse.** The lesson's two pointers, but with the **current** `size`: `left = 0`, `right = size - 1`, swap and walk inwards while `left < right`. With `size = 0` or `size = 1`, `left < right` is false at once, and nothing happens.

```python
def reverse_shelf(a, size):
    left, right = 0, size - 1
    while left < right:
        a[left], a[right] = a[right], a[left]
        left += 1
        right -= 1
```

**The main loop** reads each job and calls the right function, and it **stores the new size**: `size = insert_at(a, size, p, x)`.

Let's run it by hand on the first sample, starting from index `0`. Capacity is `4 + 6 = 10` boxes; we only write the used ones.

- Start: boxes `0..3` are `5 8 13 21`, `size = 4`.
- `I 2 6`: box `p - 1 = 1`. Shift `i = 4, 3, 2`: `a[4] = 21`, `a[3] = 13`, `a[2] = 8`. Write `a[1] = 6`. Shelf `5 6 8 13 21`, `size = 5`.
- `D 4`: box `3` holds `13`. Shift `i = 3`: `a[3] = a[4] = 21`. Shelf `5 6 8 21`, `size = 4`. Box `4` still holds an old `21`, but it is outside the shelf.
- `I 5 34`: `p = size + 1`, box `4`. The loop `i` from `4` down to `5` does not run. Write `a[4] = 34`. Shelf `5 6 8 21 34`, `size = 5`.
- `R`: swap boxes `0` and `4`, then `1` and `3`; box `2` stays. Shelf `34 21 8 6 5`.
- `D 1`: box `0`. Shift `i = 0, 1, 2, 3`: the shelf becomes `21 8 6 5`, `size = 4`.
- `I 1 2`: box `0`. Shift `i = 4, 3, 2, 1`, then `a[0] = 2`. Shelf `2 21 8 6 5`, `size = 5`.

We print the first `5` boxes: `2 21 8 6 5`, the same as the expected output.

**Wrong turns worth seeing.** Each one passes some tests and fails others, which is what makes them dangerous.

1. **Using `p` as a box number.** If we write `a[p] = x` and shift down to box `p`, then `I 2 6` puts `6` in box `2`: `5 8 6 13 21`. Every insert lands one place too far right and every delete removes the packet after the right one. For `I size + 1 x` it writes one box past the shelf and leaves an old box inside it; on a full array Java even throws `ArrayIndexOutOfBoundsException`.
2. **Forgetting to store the new size after `D`.** The shifting is right, but `size` stays `5` after `D 4`, so the stale `21` in box `4` is still counted: the shelf reads `5 6 8 21 21`. Every later job then works on a shelf with a ghost packet.
3. **Reversing with the old length.** If `R` reverses the first `n = 4` boxes, then after `I 5 34` it reverses `5 6 8 21` and leaves `34` at the end: `21 8 6 5 34`. After deletes it is worse: it pulls stale boxes back into the shelf.

**Lesson: in a simulation, every function must use the state as it is now. The current length lives in one variable, every function receives it, and every change to it is stored.**

Let's recap what we found:

1. One array of `n + q` boxes and a counter `size`; the shelf is `a[0..size - 1]`.
2. Place `p` is box `p - 1`.
3. Insert shifts from the end and returns `size + 1`; delete shifts from the front and returns `size - 1`; reverse uses the current `size`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the array big enough? `n + q` boxes, so even `q` inserts in a row fit.
- Does insert shift **from the end**, with `i` from `size` down to `p`? Yes.
- Does delete shift **from the front**, with `i` from `p - 1` up to `size - 2`? Yes.
- Does `main` write `size = insertAt(...)` and `size = deleteAt(...)`? Yes, both.
- Does `reverseShelf` get `size`, not `n`? Yes.
- Is an empty shelf printed as an empty line with a newline? Yes: the print loop runs `0` times and then prints `'\n'`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, job by job: the shelf after each job, the place `p`, the code `x` and the size.

[[visual:shelf-operations-dry-run]]

### What is the time complexity?

`I` and `D` shift at most `size` boxes, and `R` swaps at most `size / 2` pairs. The size never passes `n + q`. So each job is `O(n + q)`, and all `q` jobs together are `O(q · (n + q))`: with the limits here, at most about `2000 · 4000 = 8·10^6` steps, which runs well within the time limit in every language. Reading and printing are `O(n + q)`.

### What is the space complexity?

`O(n + q)` for the array with its spare room. Everything else is a few integers.

### Interesting observations

- The direction of the shift is the whole trick: **insert shifts from the end, delete shifts from the front**. In both cases we copy a value before we overwrite its box.
- Inserting at the end and deleting at the end cost nothing. Working at the front costs the most. That is why real programs that add and remove at the front a lot use other structures, which come later in the course.
- The stale values after `size` never hurt us, because `size` is the only truth about where the shelf ends.
- The functions do not know anything about the input format. `main` converts the story into calls, and the functions only know boxes and sizes. That split makes each part easy to test alone.

### Common mistakes

- Treating `p` as 0-based.
- Shifting from the front on insert, which copies one packet over the whole tail.
- Not storing the new size after `D` (or after `I`).
- Reversing `n` boxes or the whole capacity instead of `size` boxes.
- Making the array only `n` boxes long, so the first insert on a full array writes past the end.
- Printing nothing at all, instead of an empty line, when the shelf is empty.

### Edge cases our tests check

A single packet with each job, inserts at both ends, deletes from both ends until the shelf is empty, an empty shelf that fills again, two reverses in a row, reverses after the length grew and after it shrank, equal codes, the biggest code `1000000`, and `2000` jobs on `2000` packets with inserts at the front, at the end, mostly deletes, and many reverses.

### Interview follow-ups

- "What if `q` were `10^5` and most inserts were at the front?" Then `O(q · (n + q))` is too slow, and you would need a structure that does not shift, such as a linked list or a deque, which come later.
- "Support `R l r`, reversing only places `l` to `r`." Call the same two-pointer loop with `left = l - 1` and `right = r - 1`. This is the `reverseRange` tool from the problem `reverse-each-block`.
- "Undo the last job." Keep what each job changed (the place and the code), and apply the opposite job: `I` is undone by `D` at the same place, `D` by `I`, and `R` by another `R`.

Related problems in our bank: `insert-at-position` and `delete-at-position` practise one job each, `reverse-the-shelf` practises the reverse, and this problem puts all three together.

**Reflection links a new idea to an old one: a simulation is just the lesson's insert, delete and reverse, called in order, with one honest counter that every step reads and updates.**
