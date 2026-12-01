## Problem

**Build a stack of plates on an array of size `cap` with a count `sz`. Answer `put x` with `OK` or `FULL`, and `take` and `top` with a plate number or `EMPTY`.**

```text
Input      Output
2 8        OK
put 7      OK
put 4      FULL
put 9      4
top        4
take       7
take       EMPTY
take       OK
put 5
```

The rack holds 2 plates, so 9 is refused. `top` shows 4 and keeps it. Three takes give 4, 7 and then `EMPTY`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the two questions that matter are "what happens on a full rack?" and "what happens on an empty rack?". Both have a fixed answer and change nothing.

Let's break the statement into its **key parts**:

- Plates go in and come out at the **top** only. This is a **stack**.
- The rack has a **fixed size** `cap`. A put on a full rack is refused.
- `take` **removes** the top plate. `top` only **looks** at it.
- Every command prints exactly **one line**.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
int a[100000];
int sz = 0, cap = 0;

bool pushPlate(int x);   // false when full
int popPlate();          // -1 when empty
int topPlate();          // -1 when empty
```

We don't know every line yet. But we know the whole state of the rack is just `a` and `sz`.

### Questions about the input

- Can `cap` be 1? **Yes.** Then the second put is already `FULL`.
- Can the first command be `take`? **Yes**, and the answer is `EMPTY`.
- Can plate numbers repeat? **Yes.** We store numbers, not unique plates.
- How many commands? **Up to 5 · 10^4.**

### Questions about the output

- Does a refused put print something? **Yes**, `FULL`.
- Does `top` on an empty rack print? **Yes**, `EMPTY`.
- Can the answer `-1` ever be printed? **No.** Our functions return `-1` to mean "no plate", and the main loop turns it into `EMPTY`. This works only because real plate numbers are at least 1.

> **Note:** A special return value like `-1` is a small contract between the function and its caller. It is safe only when that value can never be a real answer. Always check the constraints before you pick one.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
cap 1: put 5, put 6, take   ->  OK, FULL, 5
```

**Why this example?** The smallest rack. It shows the full check at once: the second put must not overwrite plate 5.

```text
cap 3: take, top, put 9   ->  EMPTY, EMPTY, OK
```

**Why this example?** It starts on an empty rack. A take or top there must not read the array at all.

```text
cap 2: put 1, put 2, top, top   ->  OK, OK, 2, 2
```

**Why this example?** Two tops in a row give the same plate. Only `take` changes `sz`.

Some observations:

- The plates on the rack are always `a[0]`, `a[1]`, …, `a[sz - 1]`, bottom to top. The **top** is `a[sz - 1]`.
- The **first free slot** is `a[sz]`. That is where the next plate goes.
- `sz == cap` means full. `sz == 0` means empty.

### Brute force

The quick idea is to use the language's own growing list, like a `vector` or a Python list:

```python
if len(rack) == cap:
    out.append("FULL")
else:
    rack.append(x)
```

It works. But the list grows and shrinks for us, and the task asks us to see how a stack really sits in memory. The list also hides the trap of this problem: with a real fixed array, writing past the end is a bug, not a slower append.

### Optimal

Keep `a` and `sz` and write the three functions:

```python
def push_plate(x):
    global sz
    if sz == cap:
        return False
    a[sz] = x
    sz += 1
    return True


def pop_plate():
    global sz
    if sz == 0:
        return -1
    sz -= 1
    return a[sz]
```

`top_plate` is the same as `pop_plate` without the `sz -= 1`: it returns `a[sz - 1]`.

Let's run the first sample by hand. `cap = 2`.

```text
put 7   sz 0 != 2    a[0] = 7, sz = 1     OK
put 4   sz 1 != 2    a[1] = 4, sz = 2     OK
put 9   sz 2 == 2    refused              FULL
top     sz 2         a[1] = 4             4
take    sz 2 -> 1    a[1] = 4             4
take    sz 1 -> 0    a[0] = 7             7
take    sz 0         nothing to take      EMPTY
put 5   sz 0 != 2    a[0] = 5, sz = 1     OK
```

Notice that a take does **not** clear `a[1]`. The 4 is still in memory, but it is above `sz`, so it is not on the rack. The next put simply writes over it.

A wrong turn worth seeing: "the rack is full when `sz > cap`". With `cap = 2`, after two plates `sz = 2`, and `2 > 2` is false, so the third plate is written into `a[2]`. That slot does not exist. In C++ it silently corrupts memory; in Java it throws. **Lesson: full means `sz == cap`, because `sz` is the count and the last slot is `cap - 1`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does every function **check first** and touch the array second? Yes.
- Is the top `a[sz - 1]`, and the next free slot `a[sz]`? Yes.
- Does `top` leave `sz` alone? Yes.
- Do we print one line for **every** command, including refused ones? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the array fills up, refuses one plate, and empties again.

[[visual:plate-rack-dry-run]]

### What is the time complexity?

Each command does one check and at most one array access, so it is `O(1)`. The time complexity is `O(q)` for all commands.

### What is the space complexity?

The array has `cap` slots, so `O(cap)`.

### Interesting observations

- `sz` does two jobs: it is the **number** of plates and the **index** of the next free slot.
- Popping never erases anything. "On the stack" means "below `sz`".
- This is how `std::vector` and `ArrayList` work inside, except that they grow to a bigger array instead of saying `FULL`.

### Common mistakes

- Full check `sz > cap`: one plate too many.
- No empty check in `take`: `sz` becomes `-1` and the next read is `a[-1]`.
- Reading `a[sz]` for `top`: that is the free slot, not the top.
- Printing nothing for a refused put.

### Edge cases our tests check

`cap = 1`, takes and tops on an empty rack, a rack filled to exactly `cap` and then one more put, repeated plate numbers, and `5 · 10^4` commands.

### Interview follow-ups

- "Grow the rack instead of saying FULL." Double the array and copy; push is then `O(1)` amortized.
- "Two stacks in one array." Grow one from the left and one from the right; it is full only when they meet.

**Reflection: a stack is just an array and one number. Every bug in this problem is an off-by-one between "how many" and "which index", so say out loud what `sz` means before you write a check.**
