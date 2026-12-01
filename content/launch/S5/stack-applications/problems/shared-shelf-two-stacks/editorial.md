## Problem

**Two stacks share one array of `cap` slots: Aman's grows from the left end, Bilal's from the right end. Answer `put` with `OK` or `FULL` (full only when every slot is used) and `take` with a book number or `EMPTY`.**

```text
Input      Output
4 10       OK
put A 1    OK
put B 9    OK
put A 2    OK
put B 8    FULL
put A 3    8
take B     OK
put A 3    3
take A     9
take B     EMPTY
take B
```

After four puts every slot is used, so Aman's 3 is refused. Bilal takes back 8, a slot in the middle is free again, and now Aman's 3 fits.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the one that decides everything is: "is the shelf full when one person has used his half?" The answer is **no**: it is full only when all `cap` slots hold books, whoever owns them.

Let's break the statement into its **key parts**:

- There is **one** array of `cap` slots.
- It holds **two** stacks. Each person can only add or take **his own newest** book.
- Aman's books start at the **left** end; Bilal's start at the **right** end. Both piles grow toward the middle.
- The shelf is **full** when the two piles together use all `cap` slots.
- Taking from a person with no books gives `EMPTY`, even if the other person has many.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
int a[100000];
int cap = 0, sa = 0, sb = 0;

bool putBook(int side, int x);   // side 0 = Aman, 1 = Bilal
int takeBook(int side);          // -1 when that side is empty
```

We don't know every line yet. But we know the whole state is `a`, `sa` and `sb`.

### Questions about the input

- Can one person use the whole shelf? **Yes.** The second sample does exactly that.
- Can `cap` be 1? **Yes.** Then only one book fits, from either side.
- Can a person take when he has no books but the other one does? **Yes**, and the answer is `EMPTY`.
- Can book numbers repeat? **Yes.**

### Questions about the output

- Does a refused put print something? **Yes**, `FULL`.
- Does every command print exactly one line? **Yes.**

### Why put two stacks in one array?

Two separate arrays of size `cap / 2` would waste space whenever one person has many books and the other has few. Two separate arrays of size `cap` would use twice the memory. Sharing one array from both ends uses every slot, and neither pile ever has to move. This is a classic trick for memory that is fixed in advance, like the stack and the heap of a running program, which also grow toward each other.

### What do the two counts tell us?

The counts `sa` and `sb` are all we need to know about the shelf. They say how many books each person has, where each top is, where each next book goes, and how many free slots are left. The array itself only stores the book numbers. This is the same split as in a single array stack, where `sz` says everything about the shape and the array only stores the values. Here we simply have two such counts, one counted from each end.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We draw the shelf as slots `a[0] … a[cap-1]`, with `.` for a free slot.

```text
cap 3: put A 1, put A 2, put A 3, put B 4   ->  OK OK OK FULL      shelf: 1 2 3
```

**Why this example?** Aman alone fills the whole shelf. A plan that gives each person half would say `FULL` already at Aman's second book.

```text
cap 4: put A 1, put B 2, put A 3, put B 4, put B 5   ->  OK OK OK OK FULL   shelf: 1 3 4 2
```

**Why this example?** The two piles meet in the middle. The shelf is full exactly when there is **no** gap left; a plan that keeps one gap slot says `FULL` one book too early.

```text
cap 2: take B, put B 9, take A, take B, take B   ->  EMPTY OK EMPTY 9 EMPTY
```

**Why this example?** Takes on empty sides. Aman's side is empty even while Bilal has a book.

```text
cap 1: put A 5, put B 6, take A, put B 6, take B   ->  OK FULL 5 OK 6
```

**Why this example?** The smallest shelf. The single slot `a[0]` is Aman's first, then Bilal's. For Bilal, `a[cap - 1 - sb]` with `sb = 0` is `a[0]`, the same slot Aman used. It tests that both index formulas agree on the edges.

We will use the first sample for the hand run: both piles grow, meet, one shrinks, and the other uses the freed slot.

Some observations:

- Aman's books are `a[0], a[1], …, a[sa-1]`. His top is `a[sa-1]`, and his next book goes into `a[sa]`.
- Bilal's books are `a[cap-1], a[cap-2], …, a[cap-sb]`. His top is `a[cap-sb]`, and his next book goes into `a[cap-1-sb]`.
- The free slots are `a[sa] … a[cap-1-sb]`. There are `cap - sa - sb` of them. So the shelf is full exactly when `sa + sb == cap`.

### Brute force

Keep two separate growing lists, one per person, and say `FULL` when their lengths add up to `cap`:

```python
if len(books["A"]) + len(books["B"]) == cap:
    out.append("FULL")
else:
    books[who].append(x)
```

It is correct, and it is how we check the array version. But it does not build what the task asks: two stacks inside **one fixed array**. In a language or a device where memory is one fixed block, the lists would not exist.

### Optimal

Keep the array `a` and two counts `sa`, `sb`.

- **put** for either side: if `sa + sb == cap`, answer `FULL`. Otherwise, for Aman write `a[sa] = x` and `sa++`; for Bilal write `a[cap - 1 - sb] = x` and `sb++`.
- **take** for Aman: if `sa == 0`, answer `EMPTY`; else `sa--` and return `a[sa]`.
- **take** for Bilal: if `sb == 0`, answer `EMPTY`; else `sb--` and return `a[cap - 1 - sb]`.

```python
def put_book(side, x):
    global sa, sb
    if sa + sb == cap:
        return False
    if side == 0:
        a[sa] = x
        sa += 1
    else:
        a[cap - 1 - sb] = x
        sb += 1
    return True


def take_book(side):
    global sa, sb
    if (sa if side == 0 else sb) == 0:
        return -1
    if side == 0:
        sa -= 1
        return a[sa]
    sb -= 1
    return a[cap - 1 - sb]
```

Bilal's code is Aman's code seen in a mirror: every index `i` becomes `cap - 1 - i`. That is the easiest way to get it right: write Aman's side first, then replace each index by its mirror.

#### Mirroring the indices, step by step

Let's build Bilal's formulas from Aman's, slowly. For Aman, his `k`-th book (counting from 0) sits in `a[k]`. For Bilal, his `k`-th book sits `k` slots in from the right end, which is `a[cap - 1 - k]`. Now:

- Aman's next book is book number `sa`, so it goes into `a[sa]`. Bilal's next book is book number `sb`, so it goes into `a[cap - 1 - sb]`.
- Aman's top is book number `sa - 1`, in `a[sa - 1]`. Bilal's top is book number `sb - 1`, in `a[cap - 1 - (sb - 1)] = a[cap - sb]`.
- A take first lowers the count, and then the count **is** the number of the top book. So Aman reads `a[sa]` after `sa--`, and Bilal reads `a[cap - 1 - sb]` after `sb--`.

If you always think "book number `k` of Bilal is at `cap - 1 - k`", none of these can go wrong.

Let's run the first sample by hand. `cap = 4`.

```text
command    check            write / read          shelf (a[0..3])   sa sb   answer
put A 1    0 + 0 != 4       a[0] = 1              1 . . .           1  0    OK
put B 9    1 + 0 != 4       a[3] = 9              1 . . 9           1  1    OK
put A 2    1 + 1 != 4       a[1] = 2              1 2 . 9           2  1    OK
put B 8    2 + 1 != 4       a[2] = 8              1 2 8 9           2  2    OK
put A 3    2 + 2 == 4       refused               1 2 8 9           2  2    FULL
take B     sb = 2           sb = 1, read a[2]     1 2 . 9           2  1    8
put A 3    2 + 1 != 4       a[2] = 3              1 2 3 9           3  1    OK
take A     sa = 3           sa = 2, read a[2]     1 2 . 9           2  1    3
take B     sb = 1           sb = 0, read a[3]     1 2 . .           2  0    9
take B     sb = 0           nothing               1 2 . .           2  0    EMPTY
```

Look at slot `a[2]`. First it held Bilal's 8, then Aman's 3. A slot does not belong to anybody; the counts decide whose it is right now. That is why one person can use far more than half.

The second sample, where Bilal alone fills the shelf, `cap = 3`:

```text
put B 5, 6, 7     a = 7 6 5, sb = 3       OK OK OK
put A 1           0 + 3 == 3              FULL
take A            sa = 0                  EMPTY
take B            sb = 2, read a[0] = 7   7
put A 4           a[0] = 4, sa = 1        OK
take B, take B    read a[1] = 6, a[2] = 5
take A            read a[0] = 4
```

Bilal's newest book 7 sits in `a[0]`, the leftmost slot, because his pile grew all the way across. Then Aman's first book goes into that same slot.

#### What if both stacks started at index 0?

Suppose we tried to keep Bilal's books in the same array but starting from the left, right after Aman's. Then every time Aman adds a book, all of Bilal's books would have to shift one slot to the right to make room: `O(sb)` work for one put. Starting the two stacks at **opposite** ends is exactly what removes that shifting. Each pile has a fixed bottom, and only its top moves.

#### Why the two piles never overlap

Aman uses slots `0 … sa-1`; Bilal uses `cap-sb … cap-1`. They overlap only if `sa - 1 ≥ cap - sb`, that is, `sa + sb > cap`. A put happens only when `sa + sb < cap`, and it raises the sum by exactly 1, so the sum never passes `cap`. Takes only lower it. So the piles can touch, but never overlap.

#### Checking against the brute force

The brute force with two lists is easy to trust, because it follows the statement word by word. Running both on a few hundred random small shelves, with sizes from 1 to 6 and many puts and takes on both sides, catches almost every index slip in minutes. If they differ, print `sa`, `sb` and the array after each command; the first line where the array does not match the two lists shows the bad index.

#### The moment the piles meet

In the first sample, after `put B 8` the shelf is `1 2 8 9`: Aman's top is `a[1]` and Bilal's top is `a[2]`, right next to each other. There is no free slot between them, and `sa + sb = 4 = cap`. The next put must be refused, whoever makes it. Then `take B` frees `a[2]`, and the very next put, Aman's, uses it. The meeting point moved one slot to the right without any book moving.

### Wrong turns worth seeing

**Fixed halves.** "Give each person `cap / 2` slots." It is simple and safe, but it says `FULL` while half the shelf may be empty. On the second sample Bilal's second book is already refused. **Lesson: the point of sharing is that the boundary moves.**

**A gap between the piles.** "The tops must not touch, so keep one free slot between them": full when `sa + sb == cap - 1`. The piles never collide anyway, because each one writes only into its own next slot. Keeping a gap just wastes the last slot. **Lesson: work out the full condition from the formula for the free slots, `cap - sa - sb`, not from a feeling.**

**Bilal's index off by one.** Reading Bilal's top as `a[cap - sb]` **after** `sb--` points one slot to the right of the book. With one book on his side that is `a[cap]`, outside the array: Java throws `ArrayIndexOutOfBoundsException`, and in C++ it is undefined behaviour. **Lesson: for the mirrored stack, write the index for "the slot of book number `k` from the right" once, `cap - 1 - k`, and use it everywhere.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the full check `sa + sb == cap`, the same for both sides? Yes.
- Does Bilal write into `a[cap - 1 - sb]` **before** `sb++`, and read `a[cap - 1 - sb]` **after** `sb--`? Yes.
- Does each take check **its own** count for empty? Yes.
- Does the array have room for `cap` slots, with indices `0` to `cap - 1` only? Yes: the largest index Bilal ever uses is `cap - 1`, and the largest Aman uses is `cap - 1` too, when he fills the shelf alone.
- Do we print one line for every command, refused ones too? Yes.

All five references use the same two counts and the same index formulas, so they can be compared line by line. The command reading is the only part that changes: the side is the letter `A` or `B`, which we turn into `0` or `1` once, so the two functions do not need to know about letters.

In C and C++ the array is a global `int a[100000]`; in Java it is created with size `cap`. In Python and JavaScript it is a list of `cap` zeros, so that `a[cap - 1 - sb]` exists from the start.

[[code-tabs]]

Notice how short this part is. The real work was in finding the two index formulas and the one full condition. Once those three lines are right, the rest is the same as a single stack on an array.

## Testing / Reflection

Let's watch the code on the first sample: both piles grow toward the middle, the shelf fills, and a freed middle slot changes owner.

[[visual:shared-shelf-dry-run]]

### What is the time complexity?

Each command does one check and at most one array access: `O(1)`. The time complexity is `O(q)` for all commands.

### What is the space complexity?

One array of `cap` slots, `O(cap)`, no matter how the books are split.

### Interesting observations

- The free space is always one block in the middle, `a[sa] … a[cap-1-sb]`. That is what makes the full check a single comparison.
- Three stacks in one array are much harder: the middle stack would have to move when its neighbours grow. Two is the natural limit for this trick.
- A running program uses the same idea: the call stack grows down from the top of memory and the heap grows up from the bottom.
- Book numbers play no part in where books go. Only the counts do.
- The same slot can belong to Aman at one moment and to Bilal at another, and the array never needs to be cleared: a slot outside both piles simply holds an old, ignored number.

### A quick sanity check on any output

Two facts let you check an answer by eye. A `FULL` can only come when the number of `OK` puts minus the number of successful takes equals `cap`. And a take's answer must be the number from that same person's most recent put that was not taken yet. If either fails, look at the full condition and at Bilal's index.

### Common mistakes

- Fixed halves.
- Starting Bilal's pile at `a[cap]` instead of `a[cap - 1]`, one slot outside the array.
- A gap slot between the piles.
- Bilal's index off by one.
- Checking the wrong person's count for `EMPTY`: Aman then gets `EMPTY` while he has books, just because Bilal has none.
- Using `sa + sb > cap` as the full check, which lets one book too many in and makes the two piles overwrite each other.
- Printing nothing for a refused put, which shifts every later answer by one line.

### How the tests catch each wrong idea

- The `lopsided` tests let one person fill the whole shelf: fixed halves fail at once, a gap slot fails at the last book, and Bilal's off-by-one index crashes on his last book.
- The `fill` tests fill the shelf from both sides to exactly `cap`, then try one more: only the exact full check passes.

### Edge cases our tests check

`cap = 1` used by each person in turn, takes on empty sides, one person filling the shelf, both piles meeting, a middle slot changing owner, repeated book numbers, the largest book number, and `5 · 10^4` commands on shelves from 3 to `10^5` slots.

### Interview follow-ups

- "Make it grow instead of saying `FULL`." Copy to a bigger array: Aman's pile stays at the left, Bilal's pile must move to the new right end.
- "Three people share the shelf." Hard: keep the third stack in the middle and shift it when it is squeezed, or give up and use separate arrays.
- "Each person may hold at most `L` books, and the shelf has `cap` slots." Add a second check per side, `sa < L` or `sb < L`, before the shared full check.
- "Report how many free slots there are." It is `cap - sa - sb`.
- "Let Aman look at his top book without taking it." Return `a[sa - 1]` when `sa > 0`; Bilal's is `a[cap - sb]`.
- "Move a book from Aman's pile to Bilal's." A take for Aman followed by a put for Bilal: the total `sa + sb` does not change, so it never fails for lack of space.

**Reflection: two stacks in one array work because each stack only cares about its own end. Write one side, mirror the indices for the other, and the full check falls out of counting the free slots in the middle.**
