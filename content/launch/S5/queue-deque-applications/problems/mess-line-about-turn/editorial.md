## Problem

**A line where students join and leave at both ends, the whole line can turn round ("about turn"), and we must say who is `i`-th from the front. Every command must be `O(1)`.**

```text
Input    Output
10       20
B 21     22
B 22     22
F 20     20
Q 1      23
R
Q 1
f
B 23
Q 2
b
```

Before `R` the line is `20 21 22`. After `R` it is `22 21 20`: the front is now 22, so `Q 1` prints 22 and `f` serves 22.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. When an operation looks expensive, like "reverse everything", ask: "does anything really move, or does only our **view** change?" Here nobody in the corridor moves. Only the window changes. That one question decides the whole solution.

Let's break the statement into its **key parts**:

- The line is a **deque**: joins and leaves at both ends.
- `R` swaps **front and back**. In list terms, it reverses the line.
- `Q i` asks for the `i`-th student **from the current front**, or `NONE`.
- `f` and `b` print the student who leaves, or `EMPTY`.
- `i` can be up to `10^9`, far more than the line.
- Up to `200000` commands, and each one must be **`O(1)`**.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
void joinFront(int x);
void joinBack(int x);
int leaveFront();          // -1 if empty
int leaveBack();           // -1 if empty
void aboutTurn();
int personAt(long long i); // -1 if fewer than i students
```

We don't know every line yet. But four of these are a plain deque, and a deque on a ring buffer is the lesson's ring with a second moving end. The new parts are `aboutTurn` and `personAt`.

### Questions about the input

- Can the line be empty when someone leaves, or when the cook shouts? **Yes.** Print `EMPTY`; an about turn on an empty line changes nothing.
- Can `R` come many times in a row? **Yes.** Two about turns cancel each other.
- Can `i` be bigger than the line? **Yes**, up to `10^9`. Print `NONE`.

### Questions about the speed

- Can `R` walk the line? **No.** A line of `100000` students and `95000` about turns would be about `9.5 · 10^9` moves.
- Can `Q i` walk the line? **No**, for the same reason. It needs direct access, like an array.
- So what do we need? A structure with `O(1)` at both ends **and** `O(1)` access by position, **and** an `O(1)` reverse.

### Questions about the state

- What must we remember about the line? **The students in corridor order, and which window is open.** Nothing else.
- Does the corridor order ever change on `R`? **No.** Only joins and leaves change it, and only at its two ends.
- How do we find "the end next to the open window"? **From the flag**: left end if the line is not turned, right end if it is.

### Questions about the output

- Do `F`, `B` and `R` print anything? **No.**
- Is `i` counted from 1? **Yes**, `Q 1` is the front.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
B 1, B 2, B 3, R, R, Q 1, f, R, f   ->  1, 1, 3
```

**Why this example?** Two about turns cancel: after `R, R` the front is 1 again. Then 1 leaves, the third `R` turns the line `2 3` into `3 2`, and 3 leaves. Only whether the number of turns is **odd or even** matters.

```text
B 1, B 2, R, F 3, B 4, Q 1, Q 4   ->  3, 4
```

**Why this example?** After `R` the line is `2 1`. `F 3` joins at the **new** front: `3 2 1`. `B 4` joins at the new back: `3 2 1 4`. In the corridor, 3 stands next to the old back and 4 next to the old front. Joins must follow the turn too, not only the leaves.

```text
B 1, B 2, B 3, B 4, Q 4, Q 5, R, Q 4, Q 5, Q 1   ->  4, NONE, 1, NONE, 4
```

**Why this example?** Questions at the size and one past it, before and after a turn. After `R`, student 4 from the front is the one who was first before. The `NONE` check uses the size, which a turn does not change.

We will use the first sample for the hand run: it has joins at both ends, a turn, a question before and after it, and leaves at both ends after the turn.

Some observations:

- An about turn **does not move anybody**. The students stay in the same places in the corridor; only the meaning of "front" changes.
- So if we store the students in an array in corridor order, the array never needs to change on `R`. We only need to remember **which end is the front**: one boolean.
- With the flag, every logical operation becomes a physical operation on one of the two ends. And "the `i`-th from the front" becomes "the `i`-th from the left" or "the `i`-th from the right" of the array.

Here is the second example in two views, the corridor (what the array holds) and the line (what the commands mean):

```text
after      corridor, left to right    open window   line from the front
B 1, B 2   1 2                        left          1 2
R          1 2                        right         2 1
F 3        1 2 3                      right         3 2 1
B 4        4 1 2 3                    right         3 2 1 4
```

After the turn, `F 3` puts 3 at the **right** end of the corridor, because that is where the open window is, and `B 4` puts 4 at the **left** end. The corridor is only ever changed at its two ends, and the line is the corridor read from the open window. This picture is the whole idea in four lines.

### Brute force

The most direct idea is to keep a list and really reverse it on `R`:

```python
line.reverse()                 # R
line.insert(0, x)              # F x
line.append(x)                 # B x
line.pop(0) / line.pop()       # f / b
line[i - 1] if i <= len(line)  # Q i
```

It is correct, and it is our brute force for small tests. But `reverse` touches every student. A test with `100000` students in line followed by `95000` about turns needs about `9.5 · 10^9` moves. Even a C++ `std::deque`, reversed with `std::reverse`, takes several seconds on our anti tests.

### Optimal

**Idea 1: a deque on a ring.** Take an array `a` of `cap` slots. The students, in corridor order from left to right, are the `size` slots that start at `head`, wrapping round:

- put at the left end: `head = (head - 1 + cap) % cap`, then `a[head] = x`;
- put at the right end: `a[(head + size) % cap] = x`;
- take from the left end: read `a[head]`, then `head = (head + 1) % cap`;
- take from the right end: read `a[(head + size - 1) % cap]`.

Each of these is `O(1)`, and the `size` changes by one. How big must the ring be? The line never has more people than the number of joins, so `cap = q` is always enough.

**Idea 2: a flag for the turn.** Keep `rev`, false at the start, and let `R` do only `rev = !rev`. Then:

| command | `rev` is false | `rev` is true |
|---|---|---|
| `F x` | put at the left end | put at the right end |
| `B x` | put at the right end | put at the left end |
| `f` | take from the left end | take from the right end |
| `b` | take from the right end | take from the left end |

**Idea 3: the `i`-th from the front.** If `rev` is false, the front is the left end, and student `i` is at offset `i - 1` from `head`. If `rev` is true, the front is the right end, and student `i` is at offset `size - i` from `head`. Either way, the slot is `(head + offset) % cap`, after checking `i ≤ size`.

```python
def join_front(x):
    global size
    if rev:
        put_at_physical_back(x)
    else:
        put_at_physical_front(x)
    size += 1


def person_at(i):
    if i > size:
        return -1
    off = size - i if rev else i - 1
    return a[(head + off) % cap]
```

Let's run it by hand on the first sample, from index 0. `q = 10`, so `cap = 10`, `head = 0`, `size = 0`, `rev` false.

```text
command  rev    action                          head size  ring (slots in use)        printed
B 21     false  right end: slot (0+0)%10 = 0     0    1    a[0]=21
B 22     false  right end: slot 1                0    2    a[0..1]=21 22
F 20     false  left end: head=(0-1+10)%10 = 9   9    3    a[9]=20, a[0..1]=21 22
Q 1      false  off = 0, slot 9                  9    3                               20
R        true   only rev flips                   9    3
Q 1      true   off = 3-1 = 2, slot (9+2)%10 = 1 9    3                               22
f        true   right end: slot (9+3-1)%10 = 1   9    2                               22
B 23     true   left end: head = 8, a[8]=23      8    3    a[8]=23 a[9]=20 a[0]=21
Q 2      true   off = 3-2 = 1, slot 9            8    3                               20
b        true   left end: a[8], head = 9         9    2                               23
```

In corridor order (left to right) the ring ends as `20 21`, and with `rev` true the line read from the front is `21 20`. Every output matches.

> **Note:** Look at `F 20`: `head` goes from 0 to 9, the **last** slot. That is the ring wrapping to the left. The formula `(head - 1 + cap) % cap` is what makes it safe; the `+ cap` keeps the number from going negative.

Now the second sample. `f` on an empty line prints `EMPTY` and changes nothing; `Q 1` finds `1 > 0`: `NONE`. `R` flips `rev` on an empty line. `F 5` with `rev` true puts 5 at the right end, slot `(0 + 0) % 7 = 0`. `R` flips back. `b` with `rev` false takes from the right end, slot `(0 + 1 - 1) % 7 = 0`: it prints 5. `Q 1000000000` is far bigger than the size 0: `NONE`.

**Why is it always right?** Keep this rule true after every command: "reading the ring from `head` for `size` slots gives the corridor order, and the line from the front is that order if `rev` is false, or that order backwards if `rev` is true".

- A join at the front adds a student next to the open window. If `rev` is false, that window is at the left end; if true, at the right end. The table does exactly that. The same goes for the back and for the leaves.
- `R` reverses the line from the front, and flipping `rev` reverses how we read the same corridor order. Both sides of the rule change together.
- `Q i` reads offset `i - 1` from the left, or offset `size - i` from the left, which is the `i`-th from the right. That is the `i`-th from the front in both cases.

**Why is `cap = q` enough, and what if we did not know `q`?** Each join adds one student and each leave removes one, so the line never holds more students than the number of joins so far, which is at most `q`. Since we read `q` first, we can size the ring once. If the commands came one by one with no count, we would let the ring grow, as in the growing ring of this chapter: double the array when it is full and copy the students in corridor order, starting from `head`. The flag does not care about the copy, because the corridor order stays the same.

**Why not two stacks, as in the gcd problem?** Two stacks give a queue with amortized `O(1)` push and pop, and with some work even a deque. But they do not give the `i`-th student in `O(1)`, because the line is split between two stacks in two directions. A ring keeps the whole line in one run of slots, so any position is one `%` away.

One more question is worth asking before code: **what does the offset `size - i` really mean?** With `rev` true, the front is the right end of the corridor, the slot at offset `size - 1` from `head`. Student 1 is there: `size - 1 = size - i` for `i = 1`. Student 2 is one slot to the left, at `size - 2`. Student `size` is at offset 0, the left end. So as `i` goes up, the offset goes down by one each time, and `size - i` is the formula. Checking the two ends like this, `i = 1` and `i = size`, is the fastest way to trust any index formula.

### Wrong turns

A wrong turn worth seeing: use the flag for some operations but forget it in one place. For example, answer `Q i` always from the left:

```python
off = i - 1          # wrong here: ignores rev
```

On the first sample, after `R`, `Q 1` would print 20 instead of 22. Or handle the flag in the leaves and questions but not in the joins: then `B 23` after the turn lands at the right end, next to the open window, and `b` later takes the wrong student. **Lesson: a flag that changes the meaning of "front" must be checked in every operation that says "front" or "back". List them all, as in the table, and check each one.**

The second wrong turn is about `%` on negative numbers. In Java, C and C++, `(0 - 1) % 10` is `-1`, not 9: the result keeps the sign of the left side. So `head = (head - 1) % cap` sets `head` to `-1`, and `a[-1]` throws `ArrayIndexOutOfBoundsException` in Java, or quietly writes outside the array in C and C++. Python's `%` gives 9 here, which hides the bug when you test in Python first. Always write `(head - 1 + cap) % cap`.

The third wrong turn is the brute force itself: real reversing is correct, and it passes every small test. It only fails on time. That is why our anti tests have a long line and tens of thousands of about turns.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `aboutTurn` do nothing but flip `rev`? Yes.
- Do all four of `F`, `B`, `f`, `b` look at `rev`? Yes, through the four small physical helpers.
- Does `head` move left with `(head - 1 + cap) % cap`? Yes.
- Do both leaves check `size == 0` first? Yes.
- Does `Q i` check `i > size` before computing the offset? Yes, and `i` is read as a 64-bit number because it can be `10^9`.
- Is `cap = q`? Yes: the line can never hold more students than there were joins.

Writing the four physical helpers first, `putAtPhysicalFront`, `putAtPhysicalBack`, `takePhysicalFront` and `takePhysicalBack`, keeps the logical functions to two lines each. The flag then appears in exactly six places, and you can check each against the table.

A few notes on the languages:

- **Python**: `%` always gives a result between 0 and `cap - 1` for a positive `cap`, so even `(head - 1) % cap` would work. We still write `+ cap`, so that the code means the same in every language.
- **C++**: the ring is a `vector<int>` of size `q`. We name the capacity `cap_` because a global named `size` or `count` can clash with names from `std`.
- **Java**: `personAt` takes a `long`, because `i` can be `10^9`; after the check `i ≤ size`, the offset fits in an `int`.
- **C**: the same ring with `calloc`, and `scanf("%3s", op)` to read the command letter. `F` and `f` are different commands, so compare the exact character.
- **JavaScript**: an `Int32Array` of size `q` is a fixed ring of numbers; plain numbers are exact for roll numbers and offsets.

[[code-tabs]]

Notice how short this part is. The real work was in thinking: in seeing that nobody moves, and in writing the table of the six places before writing any code.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the ring fills from both ends, the about turn only flips `rev`, and afterwards every operation uses the other physical end.

[[visual:about-turn-dry-run]]

### What is the time complexity?

Every command does a fixed amount of work: a comparison, one or two `%`, one array access. So each is `O(1)`, and the time complexity of the whole run is `O(q)`. The brute force pays `O(size)` for each `R`.

| version | `R` | `Q i` | worst test |
|---|---|---|---|
| list with real reverse | `O(n)` | `O(1)` | about `9.5 · 10^9` moves |
| linked list with a flag | `O(1)` | `O(n)` | slow questions |
| ring with `rev` flag | `O(1)` | `O(1)` | about `2 · 10^5` steps |

The middle row is worth a thought: a linked list can also swap its ends with a flag, but it cannot jump to the `i`-th student. The ring gives both.

Let's also count the anti test for the real-reverse idea. It joins `100000` students with one-digit roll numbers, then shouts "about turn" about `95000` times and asks a few questions. Each reverse touches all `100000` students: about `9.5 · 10^9` moves, several seconds even for `std::reverse` in C++. The ring with the flag spends one step per about turn: `95000` steps.

### What is the space complexity?

One array of `q` slots and four numbers: `O(q)`.

### Interesting observations

- This is a **lazy** operation. Instead of doing the reverse, we write down that it should be done, and every later operation applies it on the fly. Many fast data structures use lazy flags in the same way.
- The physical array never changes on `R`. If you printed the raw ring after many turns, you would see the corridor order, not the line order.
- `size` does not care about the flag, and neither does the `NONE` check.
- An even number of turns is the same as no turn. That is why a single boolean is enough, not a counter.
- The answer to `Q i` after a turn is the answer to `Q (size - i + 1)` before it. You can use this to check your code by hand: ask the same student from both ends, before and after `R`, and the roll numbers must swap places.
- A turn costs nothing even on a line of `100000` students. The work of reversing is never done at all; it is spread as one extra `if` over the operations that follow.
- C++ `std::deque` has `O(1)` access by index, but `std::reverse` on it is still `O(n)`. Building the deque yourself is what lets you add the flag.

### The six places, one by one

The flag must be read in exactly six places. It helps to list them with what each one does when the line is turned, and to tick them off in your own code:

| function | not turned | turned |
|---|---|---|
| `joinFront` | left end | right end |
| `joinBack` | right end | left end |
| `leaveFront` | left end | right end |
| `leaveBack` | right end | left end |
| `personAt` | offset `i - 1` | offset `size - i` |
| `aboutTurn` | flips the flag | flips the flag |

If any row is missing in your code, one of our tests will show it: we have tests where every operation happens after an odd number of turns.

### How to test your own code

Before you submit, try these small cases by hand:

- `B 1, B 2, B 3, R, Q 1`: must print 3.
- `B 1, B 2, R, F 3, Q 1, b`: must print 3, then 1.
- `F 3, F 2, F 1, Q 1, Q 3`: must print 1, then 3. This one makes `head` wrap from 0 to the last slot.
- `R, f, Q 1`: must print `EMPTY`, then `NONE`.

### Where this shows up for real

Text editors that support "reverse selection", music players with a "reverse playlist" button, and train software that swaps the direction of a rake all face the same choice: move every item, or remember a direction. Remembering the direction is almost always cheaper. In contests, the same flag trick appears with "reverse the whole array" commands, and a harder version, "reverse a part of the array", is solved later with balanced trees that keep a lazy flag in every node.

### Testing against the brute force

Because the brute force really reverses the list, it is an excellent check for the flag logic. It does not share a single line of code with the ring version: no `head`, no `%`, no flag. Run both on a few hundred random small tests with many `R` commands. If they agree everywhere, the six places in the table are right. Our random small tests use exactly this idea: the brute force runs on every one of them.

### Common mistakes

- Really reversing the line on every `R`.
- Forgetting the flag in one of the six operations.
- `(head - 1) % cap` instead of `(head - 1 + cap) % cap`: a negative index in Java, C and C++.
- Using `size - i + 1` or `i` as the offset in the turned case: an off-by-one at one end.
- A ring that is too small, for example `cap = 1000` fixed, when `100000` students can be in line. The ring must hold the longest possible line, and `q` is a safe size because every student in line needed a join command.
- Counting turns instead of flipping a boolean, and then testing `turns == 1` instead of "odd".

### Edge cases our tests check

Leaves and turns on an empty line, a line of one student turning round, two turns that cancel, joins at both ends after a turn, `head` wrapping below slot 0, questions at the size, one past it and at `10^9`, a turned line drained from the front, long random runs, and anti tests with `100000` students and `95000` about turns.

### Why a boolean and not a direction number?

Some people store the direction as `+1` or `-1` and write formulas like `head + dir * (i - 1)`. That works too, but it mixes two ideas in one line and makes the `%` harder to get right, because `dir * (i - 1)` can be negative. Keeping a boolean and writing the two cases out, as in the table, is longer by a few characters and much easier to check. When you are not sure a clever formula is right, the plain `if` is usually the better code.

### Interview follow-ups

- "Also rotate the line by `k`: the front student goes to the back, `k` times." Move `head` by `k % size` in the right direction; with the flag, the direction flips.
- "Also report the sum of the line." Keep a running sum: add on join, subtract on leave. A turn does not change it.
- "Several separate lines, each with its own window." Give each line its own ring, `head`, `size` and flag. Nothing is shared, so every command still costs `O(1)`.
- "Print the whole line from the front at the end." Walk `i` from 1 to `size` and print `personAt(i)`: `O(size)` once, which is fine.
- "Reverse only the first `k` students." The flag no longer works, because only a part turns round. This needs a balanced tree or a rope with lazy reverse flags, a topic for later.

**Reflection: when an operation changes how you look at the data but not the data itself, store the view, not the change. Here one flag turns an `O(n)` reverse into `O(1)`, and the ring buffer gives `O(1)` access to both ends and to any position.**
