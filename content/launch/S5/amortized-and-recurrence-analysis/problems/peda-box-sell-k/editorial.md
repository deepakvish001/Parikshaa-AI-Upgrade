## Problem

**A pile of boxes takes two commands: `add w` puts a box on top (1 unit), and `sell k` sells boxes from the top until `k` are sold or the pile is empty (1 unit per box really sold). Print the total work and the box on top at the end. `k` can be `10^9`.**

```text
Input              Output
7                  9
add 3              4
add 7
add 5
sell 2
add 9
sell 10
add 4
```

Five adds cost 5. `sell 2` sells two boxes. `sell 10` finds only two boxes, so it costs 2. Total 9, and box 4 is on top.

## Understand The Problem

Let's not jump to code. This is the most classic example of amortized analysis: a stack with an operation that pops **many** items at once. The code is short, but two small mistakes, one about cost and one about time, are very common.

> **Note:** In an interview, the question "what is the cost of one `sell`?" has two honest answers: up to the size of the pile for **one** call, and `O(1)` **amortized** over any sequence of calls. Say both, and say why the second one holds.

Let's break the statement into its **key parts**:

- The pile is a **stack**: `add` puts on top, `sell` takes from the top.
- `add w` costs **1**.
- `sell k` sells `min(k, size)` boxes and costs exactly that many units. **Asking for more boxes than there are costs nothing extra.**
- After all commands we print the **total work**, and then the **top box** or `EMPTY`.
- `k` can be **much bigger** than the pile.

Before any logic, let's write the shape of the functions we will fill in:

```python
def add_box(w):
    # put w on top, add 1 to the work
    ...

def sell_boxes(k):
    # sell min(k, size) boxes from the top, add that to the work,
    # return how many were sold
    ...
```

### Questions about the input

- Can `sell` come when the pile is empty? **Yes.** It sells nothing and costs 0.
- Can `k` be bigger than the pile? **Yes**, up to `10^9`, while the pile has at most `4 · 10^4` boxes.
- Can box numbers repeat? **Yes.** We only print the top number.

### Questions about the output

- Can the total work be big? Each box costs 1 to add and at most 1 to sell, so at most `2q = 8 · 10^4`. A normal integer is enough. **But only if we count boxes really sold, not boxes asked for.** Counting `k` could reach `4 · 10^4 · 10^9`.
- What if the pile is empty at the end? The second line is `EMPTY`.

### Questions about the method

- Must we really pop each box? In C and Java we can just lower the top index by `m`; in Python a loop of `m` pops or a slice is fine. Either way the work is about `m`.
- Is a loop of `k` rounds acceptable? **No.** That is the trap of this problem.

Let's restate the task in our own words: **run a stack where a multi-pop removes `min(k, size)` items; count the items pushed and popped; report the top.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write the pile from bottom to top, so the **last** number is the top.

```text
add 1, add 2, add 3     pile: 1 2 3       work 3
sell 3                  pile: (empty)     work 3 + 3 = 6
```

**Why this example?** `k` equals the pile size exactly: everything is sold, and the answer is `6` and `EMPTY`.

```text
add 10, add 20, add 30  pile: 10 20 30    work 3
sell 999999999          sells 30, 20, 10  work 3 + 3 = 6     (not 3 + 999999999)
add 40                  pile: 40          work 7
```

**Why this example?** A huge `k` on a small pile. The cost is the 3 boxes really sold, and the loop must not run `999999999` times.

```text
add 7, add 3            pile: 7 3
sell 1                  sells 3 (the top)  pile: 7
```

**Why this example?** It checks the **direction**. The pile is a stack: the newest box is sold first. Selling the oldest box would leave 3 on top, which is wrong.

Some observations:

- A `sell` really handles `m = min(k, size)` boxes. Everything is decided by `m`, never by `k` alone.
- A box that is sold is gone for ever. It cannot be sold twice.
- So the boxes sold in the whole day are at most the boxes added.

### Brute force

The simplest correct idea is to keep every box ever added, with a flag "still in the pile". For a `sell`, walk down from the newest box and sell the boxes that are still there:

```python
sold = 0
j = len(boxes) - 1
while j >= 0 and sold < k:
    if here[j]:
        here[j] = False
        sold += 1
    j -= 1
work += sold
```

It is correct: it stops either after `k` sales or at the bottom. But each walk passes the boxes that were sold **earlier** again, so a long day with many sells can cost `O(q^2)`. We keep it only as a checker for small tests.

Let's see the waste on a small day: `add 1`, `add 2`, `add 3`, `sell 1`, `sell 1`, `sell 1`.

```text
sell 1:  walk 3 (sold)                         1 step
sell 1:  walk 3 (gone), 2 (sold)               2 steps
sell 1:  walk 3 (gone), 2 (gone), 1 (sold)     3 steps
```

Each walk starts again at the newest box and passes the boxes that were already sold. With `n` adds followed by `n` sells of 1, the walks take `1 + 2 + ... + n` steps, about `n^2 / 2`. Removing sold boxes for real, in a stack, makes each sell start right at the next box.

The other tempting idea is the one the problem warns about:

```python
for _ in range(k):
    if pile:
        pile.pop()
        work += 1
```

It is also correct, and it never walks over old boxes. But it runs `k` rounds, and `k` can be `10^9`. With 3 boxes in the pile, `999999997` of those rounds do nothing at all. Thousands of such sells are hopeless. The time would depend on what customers ask for, not on what the shop holds.

### Optimal

Compute how many boxes are really sold, and do only that much work:

```python
def sell_boxes(k):
    global cost
    m = min(k, len(pile))
    for _ in range(m):
        pile.pop()
    cost += m
    return m
```

`add_box(w)` appends `w` and adds 1. At the end we print `cost`, and the top of the pile or `EMPTY`.

Why does the `for` loop not hurt us, when the loop of `k` rounds did? Because its length is `m`, and `m` boxes really leave the pile. Every round of this loop removes a box for ever; a round of the `k` loop may remove nothing. A loop is cheap in total when **every round uses something up**.

Let's run it by hand on the first sample, from the first command:

```text
command     m    pile after        cost
add 3            3                 1
add 7            3 7               2
add 5            3 7 5             3
sell 2      2    3                 5     (sold 5, 7)
add 9            3 9               6
sell 10     2    (empty)           8     (asked 10, only 9 and 3 were there)
add 4            4                 9
```

Printed: `9` and `4`, as expected.

And the second sample:

```text
command          m    pile after   cost
add 1                 1            1
sell 1000000000  1    (empty)      2
sell 5           0    (empty)      2
add 2                 2            3
add 2                 2 2          4
sell 1000000000  2    (empty)      6
```

Printed: `6` and `EMPTY`.

Now the important question: how long does this take? One `sell` can still pop many boxes; with `4 · 10^4` adds and then one `sell`, that single command pops them all. But follow **one box**: it is pushed once, and popped at most once, because after a pop it is gone. So in the whole run, the pops are at most the pushes, at most `q`. All the `for` loops of all the sells together run at most `q` times. The whole program is `O(q)`, which is `O(1)` amortized per command, no matter how big `k` is.

This is exactly the aggregate method of the lesson: we did not bound one `sell`, we bounded **all** of them together by counting what they use up.

A wrong turn worth seeing: "the customer asked for `k`, so the work is `k`".

```python
m = min(k, len(pile))
del pile[len(pile) - m:]
cost += k          # pays for boxes that were never there
```

On the first sample it adds 10 for `sell 10` instead of 2, and prints 17. On the second sample it prints `2000000008`. **Lesson: the cost of an operation is the work it really does. A request is not work. Write the cost in terms of what changes in the structure, here the boxes that leave the pile.**

> **Note:** The two traps are the same mistake seen from two sides. Looping `k` times makes the **time** depend on `k`; adding `k` makes the **answer** depend on `k`. In both cases the fix is to replace `k` by `m = min(k, size)` at the very start of `sell`.

### Why not only a counter?

If the problem asked only for the total work, we would not need the pile at all: keep `size`, and for `sell k` add `m = min(k, size)` and subtract it from `size`. That is `O(1)` per command even in the worst case. The second line, the top box, is what forces us to remember **which** boxes are in the pile. A good habit: before building a structure, ask which questions it must answer. Here one question needs only a number, the other needs the whole stack.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we compute `m = min(k, size)` **before** any loop? Yes.
- Does the cost grow by `m`, not by `k`? Yes.
- Do we sell from the **top**? Yes: `pop()` in Python, `pop_back()` in C++, `top--` in Java and C.
- Is `k` read as a 64-bit number, or at least compared safely? `k ≤ 10^9` fits in an `int`, but we use `long long` / `long` to be safe in `min`.
- Is the last line `EMPTY` when the pile is empty? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in replacing `k` by `m`, and in seeing why the pops cannot add up to much. A reviewer who reads this code should see the `min` on the first line of `sell` and know at once that both traps are avoided.

## Testing / Reflection

Let's watch the code on the first sample: five adds, two sells, and the cost after each command.

[[visual:peda-dry-run]]

### What is the time complexity?

Every box is pushed once and popped at most once, so all commands together do at most `2q` stack steps. The time complexity is `O(q)` in total, `O(1)` amortized per command. The loop of `k` rounds would be `O(q · k)`, about `4 · 10^13` in the worst case.

### What is the space complexity?

`O(q)` for the pile.

### A check with the bank of coins

The lesson's bank method says the same thing one command at a time. Let every `add` pay **2 coins**: 1 for its own push, and 1 that stays on the box it puts down. A `sell` pays **nothing**: each box it sells uses the coin lying on that box. The bank never goes below 0, because a box is sold at most once and it carries exactly the one coin its sale needs. So the real work of any sequence of `q` commands is at most `2q` coins, which is `O(1)` amortized per command. The `sell` of a thousand boxes was prepaid, one coin at a time, by a thousand cheap adds.

### The same proof with a potential

The lesson also calls the bank a **potential**. Let `Φ` be the number of boxes in the pile, and define the amortized cost of a command as its real cost plus the change in `Φ`:

```text
add w:    real 1,  Φ grows by 1         amortized 1 + 1 = 2
sell k:   real m,  Φ shrinks by m       amortized m - m = 0
```

`Φ` starts at 0 and is never negative. So the real total is at most the amortized total, which is at most `2 · adds ≤ 2q`. The potential is just the coins lying on the boxes, counted all at once: one coin per box in the pile.

### The worst day, in numbers

What does the most expensive day look like? Every box costs 1 to add and 1 to sell, so the work is largest when every box is sold: `q / 2` adds and then sells that empty the pile, about `q = 4 · 10^4` units. The most expensive single command is a `sell` that empties a pile of nearly `q` boxes, about `4 · 10^4` units. And the slow loop on the anti tests? Thousands of sells of `10^8` to `10^9` each: more than `10^12` rounds, while the real work is still under `8 · 10^4`.

### Interesting observations

- The total work is exactly `adds + sold`, and `sold = adds - boxes left`. So the answer is `2 · adds - final size`. You can check your output with this formula.
- A day with only sells costs 0, whatever the numbers `k`. Asking is free; only boxes that really move cost anything.
- The expensive sells always come after many cheap adds. The amortized bound is a promise about the **whole day**, not about any one customer.
- The box numbers never affect the work; they only make the second line checkable, so that selling from the wrong end is caught.

### Common mistakes

- Looping `k` times: correct, but `10^9` empty rounds per sell.
- Adding `k` to the cost: pays for boxes that were never there.
- Selling from the bottom (a queue instead of a stack): the wrong box ends on top.
- Reading the top of an empty pile: print `EMPTY` instead.
- Using `int` for a cost that adds `k`: an overflow on top of a wrong answer.

### How to test your own code

Check the formula `cost = 2 · adds - final size` on every test. Then compare with the flag-based brute force on a few thousand random days of up to 50 commands, with `k` chosen both small (1 to 5) and huge (up to `10^9`). Finally, time a day of `4 · 10^4` commands where every sell asks for `10^9`; it must finish at once.

### Which test catches which mistake

Each wrong idea needs its own kind of test, so it is worth planning them:

- **Paying `k`**: any sell that asks for more than the pile holds. The first sample already catches it (`sell 10` on two boxes).
- **Looping `k` times**: only big tests catch it, because small `k` is fast anyway. A day full of sells with `k` near `10^9` is the anti test.
- **Selling from the bottom**: a day where the oldest and newest boxes have different numbers and some boxes stay in the pile, like `add 7`, `add 3`, `sell 1`.
- **Forgetting the empty pile**: a `sell` as the very first command, and a day that ends empty.

A test set that is only random small days would let the slow loop pass. That is why the hidden tests include whole days of huge requests.

### Edge cases our tests check

A sell on an empty pile, `k` exactly equal to the pile size, `k` one less, a huge `k` on a small pile, many huge sells in a row, equal box numbers, the largest `w` and `k`, a pile that ends empty and one that ends full, and `4 · 10^4` commands of each kind.

### Interview follow-ups

- "Add `peek(i)`, the `i`-th box from the top." With an array-based stack it is `pile[size - 1 - i]`, `O(1)`.
- "Add `undo`, which brings back the boxes of the last sell." Now boxes can come back, so the "popped at most once" argument breaks: a cycle of `sell 10^9` and `undo` can cost the whole pile every time. You would need to store the sold boxes as one block and restore it, or accept the cost.
- "Sell `k` boxes from the **bottom** instead." Then it is a queue with a multi-dequeue; the same argument works with a deque or a front index.
- "What is the amortized cost if every add pays 1 coin only?" Not enough: the bank would go below 0 at the first sell. You need 2 coins per add, which is why the total is up to `2q`.
- "Several piles, and a command that moves `k` boxes from one pile to another." Each move now pops from one stack and pushes on another, so a box can travel many times. The simple bound breaks, and you must think about what is really used up.

**Reflection: a multi-pop looks expensive, and one call can be. But every box can leave the pile only once, so the pops of the whole day are paid for by the pushes. Replace the request `k` by the real work `min(k, size)`, count what is used up over the whole run, and the "expensive" operation turns out to be `O(1)` on average.**
