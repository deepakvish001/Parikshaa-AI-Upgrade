## Problem

**Keep the newest `n` train numbers in a ring of `n` slots. A new number on a full ring overwrites the oldest one. Answer "remove the oldest" (`D`) and "show the `k`-th oldest" (`G k`), and at the end print what is stored.**

```text
Input          Output
3 8            12952
A 12951        12952
A 12952        NONE
A 22691        22691 12001 19019
A 12001
G 1
D
G 3
A 19019
```

The ring has 3 slots. The fourth announcement pushes out `12951`, so the oldest number becomes `12952`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For any fixed-size buffer the first question is always: "what happens when it is full?" Some buffers refuse the new item, and some throw away the oldest. This problem is the second kind.

Let's break the statement into its **key parts**:

- The memory has **exactly `n` slots** and never grows.
- The numbers form a **queue**: the oldest leaves first, the newest joins at the back.
- `A x` on a full memory **overwrites the oldest** number. Nothing is printed for `A`.
- `D` removes the oldest and prints it, or prints `EMPTY`.
- `G k` only **looks**; it prints the `k`-th oldest, or `NONE` when fewer than `k` are stored.
- At the end we print the whole memory, oldest first, or `EMPTY`.
- Every command must be `O(1)`: no shifting of the array.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
int n;              // number of slots
vector<int> slots;  // the ring
int front_ = 0;     // slot of the oldest number
int cnt = 0;        // how many numbers are stored

void addNumber(int x);        // store x, overwrite the oldest if full
int dropOldest();             // remove and return the oldest, or -1
int kthOldest(long long k);   // return the k-th oldest, or -1
```

We don't know every line yet. But we know the whole state: one array and two numbers. Every command reads or changes only these.

### Questions about the input

- Can `n` be 1? **Yes.** Then every new number overwrites the previous one.
- Can `D` or `G` come before any `A`? **Yes.** The answers are `EMPTY` and `NONE`.
- How big can `k` be? **Up to `10^9`**, far more than `n`. It must not be used as an index without a check.
- How many commands? **Up to `100000`.**

### Questions about the state

- Do we need to know which slot is free? **No.** If we know `front` and `count`, every slot is either inside the run of `count` slots that starts at `front` (real) or outside it (free). Nothing else has to be stored.
- Can the memory ever hold more than `n` numbers? **No.** `count` goes up to `n` and then stays there while adds overwrite.
- Is the oldest number always at slot 0? **No.** After the first overwrite or the first `D`, the oldest number can be in any slot. Only `front` knows where it is.

### Questions about the output

- Does `A` print anything? **No.** Only `D` and `G` print, plus the final line.
- Which order is the final line in? **Oldest to newest**, the same order in which `D` would remove them.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 2:  A 11111, A 22222, A 33333   ->  stored: 22222 33333
```

**Why this example?** It is the smallest overwrite. The third number does not fit, so the oldest, `11111`, is lost. The stored order is still oldest first: `22222`, then `33333`.

```text
n = 3:  A 10001, A 10002, D, A 10003, A 10004, G 3   ->  D gives 10001, G 3 gives 10004
```

**Why this example?** After the `D`, the slot 0 is free while slots 1 and 2 are used. The next two numbers go into slot 2 and then slot 0: the ring **wraps round**. `G 3` must find `10004` in slot 0 even though it is the newest.

```text
n = 4:  A 10001, A 10002, G 2, G 3   ->  10002, NONE
```

**Why this example?** `G 2` asks for exactly the count, the last real number. `G 3` asks for one more than the count. Slot 2 exists in the array, but nothing real is in it, so the answer is `NONE`.

We will use the first sample for the hand run: it has free slots, an overwrite, a get, a drop, a get past the count and a refill.

Some observations:

- The numbers that are stored always sit in a **run of slots** that starts at `front` and has length `count`, wrapping round the end of the array.
- The **next free slot**, the rear, is `(front + count) % n`.
- When the memory is full, `count == n`, so the rear is `(front + n) % n = front`. The next free slot **is** the oldest number's slot. That is exactly the slot we want to overwrite.

### Brute force

The most direct idea is a Python list kept in queue order:

```python
board = []
# A x
board.append(x)
if len(board) > n:
    board.pop(0)        # forget the oldest
# D
board.pop(0) if board else "EMPTY"
# G k
board[k - 1] if k <= len(board) else "NONE"
```

It is correct and short. But `board.pop(0)` removes the first item and **shifts every other item left**. With `n = 20000` and a full memory, every `A` shifts 20000 numbers. Over `100000` commands that is about `2 · 10^9` moves, much too slow for the time limit. The statement also asks for `O(1)` per command. We use this version only as the brute force that checks small tests.

### Optimal

Let's not move the numbers at all. Let's move **two indexes** over a fixed array, as in the circular buffer of the lesson.

State: `slots` (size `n`), `front` (slot of the oldest number), `count` (how many are stored).

- **`A x`**: compute `rear = (front + count) % n` and write `x` there.
  - If the memory was **not full** (`count < n`), the slot was free. Add 1 to `count`.
  - If it **was full** (`count == n`), the rear is `front`, so we just overwrote the oldest number. The new oldest is the next slot: `front = (front + 1) % n`. The count stays `n`.
- **`D`**: if `count == 0`, the answer is `EMPTY`. Otherwise read `slots[front]`, move `front = (front + 1) % n`, and take 1 from `count`.
- **`G k`**: if `k > count`, the answer is `NONE`. Otherwise the `k`-th oldest is `k - 1` slots after the front: `slots[(front + k - 1) % n]`.
- **End**: print `slots[(front + i) % n]` for `i = 0, 1, …, count - 1`.

```python
def add_number(x):
    global front, count
    rear = (front + count) % n
    slots[rear] = x
    if count == n:
        front = (front + 1) % n
    else:
        count += 1
```

Notice that the overwrite case writes into the **same** slot formula as the normal case. We do not need a separate "find the oldest" step. The only difference is what happens to `front` and `count` afterwards.

Let's run it by hand on the first sample, `n = 3`, from index 0:

```text
command    rear  slots              front  count  printed
start       -    [ .   .   .  ]       0      0
A 12951     0    [12951 .  .  ]       0      1
A 12952     1    [12951 12952 . ]     0      2
A 22691     2    [12951 12952 22691]  0      3
A 12001     0    [12001 12952 22691]  1      3     (full: overwrite slot 0, front moves)
G 1         -    slot (1+0)%3 = 1                  12952
D           -    read slot 1, front -> 2  count 2  12952
G 3         -    3 > count 2                       NONE
A 19019     1    [12001 19019 22691]  2      3
end: slots 2, 0, 1 -> 22691 12001 19019
```

Look at the last line. The array holds `12001 19019 22691` from left to right, but the queue order is `22691 12001 19019`, because the front is slot 2. **The array order is not the queue order.** Always read from `front`.

> **Note:** Two different "free slot" ideas meet here. After `D`, slot 1 still holds the old value `12952` in memory. It is not real any more, because it is outside the run that starts at `front` with length `count`. That is why `G k` must check `k ≤ count` first: an old value is still sitting in the array, and reading it gives a wrong answer instead of `NONE`.

Now the second sample, `n = 1`, to see the smallest ring:

```text
command   rear  slots   front  count  printed
start      -    [ . ]     0      0
A 5        0    [ 5 ]     0      1
A 7        0    [ 7 ]     0      1     (full: overwrite slot 0, front = (0+1)%1 = 0)
D          -    read 7    0      0     7
D          -    count 0                EMPTY
G 1        -    1 > 0                  NONE
end: count 0 -> EMPTY
```

With one slot, `% 1` is always 0, so `front` and the rear never leave slot 0. The same code still works: the full branch writes over the only number, and `front` "moves" from 0 to 0.

**Why does the run stay correct?** Let's state the rule that every command keeps true, the **invariant**: the stored numbers, from oldest to newest, are in the slots `front, front + 1, …, front + count - 1`, each taken `% n`.

- At the start `count = 0`, so the run is empty, and the rule holds.
- `A x` with `count < n` writes into the slot just after the run and makes the run one longer. The oldest is still at `front`.
- `A x` with `count = n` writes into slot `front`, which held the oldest. Moving `front` by one drops that slot from the start of the run and the run now ends at the slot we wrote, which holds the newest. The length is still `n`.
- `D` removes the first slot of the run by moving `front`, and makes the run one shorter.
- `G k` and the final line only read.

Every command keeps the rule, so the answers that read the run are always right. This short proof is also a good habit: when a data structure has two or three numbers, write down what they **mean**, and check that every operation keeps that meaning.

### Choosing the state: front and count, or front and rear?

Many textbooks keep `front` and `rear` instead of `front` and `count`. Then an empty ring and a full ring both have `front == rear`, and you need one extra rule: either keep one slot always unused, or keep a flag. For this problem `count` is the natural choice, because both `G k` (compare `k` with `count`) and the full test (`count == n`) need it anyway. With `front` and `count`, the rear is just `(front + count) % n`, computed when we need it.

A wrong turn worth seeing: "a full ring is full, so ignore the new number", like the ring of the lesson that printed `FULL`.

```python
def add_number(x):
    if count == n:
        return              # wrong here: the new number is lost
    slots[(front + count) % n] = x
    count += 1
```

On the first sample, `A 12001` is dropped, the memory keeps `12951`, and `G 1` prints `12951` instead of `12952`. **Lesson: read what "full" means in this problem. A buffer that refuses and a buffer that overwrites differ in exactly one branch.**

A second wrong turn: overwrite the slot but forget to move `front`. Then `front` points at the slot we just wrote, which holds the **newest** number. `G 1` and `D` would return `12001`, the newest, instead of `12952`. The overwrite must always come with `front = (front + 1) % n`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the rear always `(front + count) % n`? Yes, in both branches of `A`.
- On a full memory, does `front` move by one and does `count` stay `n`? Yes.
- Does `D` check `count == 0` **before** reading? Yes, and it returns `-1` so `main` prints `EMPTY`.
- Does `G` check `k > count` **before** computing the slot? Yes. In C++ and Java, `k` is read as a 64-bit number because it can be `10^9`; after the check it is at most `n`, so `front + k - 1` is small.
- Is the final line printed from `front`, not from slot 0? Yes.
- Is every `% n` there? Yes: in `A`, in `D`, in `G` and in the final loop.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the adds fill slots 0, 1 and 2, the fourth add overwrites slot 0 and moves the front, and the reads all start from the front.

[[visual:station-board-dry-run]]

### What is the time complexity?

Every command does a fixed amount of work: one `%`, one or two array accesses and one or two updates. So each command is `O(1)`, and the time complexity of the whole run is `O(q + n)`, where the `n` is the final line. With `q = 100000` this is instant, while the list version with `pop(0)` could do about `2 · 10^9` moves.

Let's compare the two versions on the biggest test, where the memory is full and almost every command is an add:

| version | work per add on a full memory | about 100000 adds |
|---|---|---|
| list with `pop(0)` | shift up to 20000 numbers | about `2 · 10^9` moves |
| ring with `front` and `count` | one write and two updates | about `3 · 10^5` steps |

The gap is not a small speed-up; it is the difference between a program that finishes at once and one that runs for many seconds.

### What is the space complexity?

One array of `n` numbers and two integers: `O(n)`. The memory never grows, which is the whole point of a ring buffer in a real device.

### Interesting observations

- The full case and the free case write to the **same** formula `(front + count) % n`. Overwriting the oldest is not a search; it falls out of the arithmetic.
- `count` is what tells full from empty. With only `front` and `rear`, both a full ring and an empty ring have `front == rear`.
- Old values stay in the array after a `D`. They are harmless only as long as every read stays inside the run of `count` slots from `front`.
- `G k` with a huge `k` is a guard against using input as an index. Many real bugs come from trusting a number that came from outside.

### How to test your own code

Before you submit, try these tiny cases by hand. Each one checks one branch:

- `n = 1`, then `A 5`, `A 7`, and print: the last line must be `7`, never `5 7`.
- `n = 2`, then `A`, `A`, `D`, `A`, `A`: the rear wraps to slot 0 and then the full branch runs while `front` is 1.
- `G` with `k = count` and `k = count + 1`, right after a `D`: the old value is still in the array, and only the check stops you from printing it.
- A long run of adds on a small ring, then the final line: it must show the newest `n` numbers, oldest first.

If all four agree with what you work out on paper, the code is very likely right. The tests of this problem contain all four ideas, plus large random runs.

### Where this shows up for real

A dashcam keeps the last few minutes of video and records over the oldest minute. A phone keeps the last 100 calls in its call log. A server keeps the last 1000 log lines in memory for a quick look. All three are the same ring: a fixed number of slots, the newest item written at the rear, and the oldest item overwritten when there is no room. Once you see the pattern, you can write any of them with the three functions of this problem.

### Common mistakes

- Refusing the new number when full, instead of overwriting the oldest.
- Overwriting but not moving `front`, so the newest number is treated as the oldest.
- No `k ≤ count` check: an old or never-written slot is printed.
- Forgetting `% n` in one place, usually in `D` or in the final loop, so `front` runs past the end of the array.
- Printing the final line from slot 0 instead of from `front`.
- Shifting a list with `pop(0)` or `erase(begin())`: correct but `O(n)` per command.

### Edge cases our tests check

`n = 1` (every add overwrites), `D` and `G` on an empty memory, `G k` with `k` equal to the count, one more than the count and `10^9`, a ring that wraps many times while full, a ring drained to empty and filled again, and the largest case with `n = 20000` and `100000` commands.

### Interview follow-ups

- "Make the buffer refuse instead of overwrite, and report `FULL`." Change only the full branch of `A`.
- "Return the newest `k` numbers instead of the oldest." The `k`-th newest is at `(front + count - k) % n`, after checking `k ≤ count`.
- "Several readers each read at their own speed." Give each reader its own `front`; the writer must not overwrite a slot that the slowest reader has not read yet. That is how logging systems and audio drivers share one ring.

**Reflection: a circular buffer is a queue on a fixed array. Two numbers, `front` and `count`, say which slots are real, and `% n` turns the end of the array into its start; whether a full ring refuses or overwrites is one branch, chosen by the problem, not by the data structure.**
