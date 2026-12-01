## Problem

**A line of `n` students is a chain: `h` is at the front and `next[i]` is the student behind `i` (`0` = none). Relink it so the students at places 1, 3, 5, … come first and the students at places 2, 4, 6, … come after them, each group in its old order, with `O(1)` extra memory. Print the roll numbers in the new order.**

```text
Input                       Output
1                           27 50 31 45 12 8 19
7 4
31 12 45 27 8 19 50
6 7 0 2 1 3 5
```

The line is `4 2 7 5 1 6 3`, with roll numbers `27 12 50 8 31 19 45`. Places 1, 3, 5 and 7 hold `27 50 31 45`, and places 2, 4 and 6 hold `12 8 19`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the first question here is "odd by what?" By the place in the line, by the node's number, or by the value inside it? The answer is the **place**, and two of our wrong solutions picked the other two.

Let's break the statement into its **key parts**:

- Each line is a **chain of links**: `h` is the front student, `next[i]` is the student behind `i`.
- A **place** is counted along the chain from the front, starting at 1. The student number `i` is just a label.
- The new line is: every odd place, in order, then every even place, in order.
- We must **relink**, not copy: only the `next` links change, and the extra memory is `O(1)`.
- We print **roll numbers**, not student numbers.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int regroup(vector<int>& nxt, int head) {
    // walk the chain once, counting places
    // send each student to the odd group or the even group
    // join the two groups; return the new front
}
```

We don't know every line yet. But we know what goes in (the links and the front student) and what comes out (the new front student). The new order lives inside `nxt`.

### Questions about the input

- Can a line have one student? **Yes.** Then nothing changes.
- Can a line have two students? **Yes.** Place 1 is already first and place 2 is already second, so nothing changes.
- Is the line `1, 2, 3, …` in order? **Not always.** The chain decides the order.
- Can roll numbers repeat? **Yes.** It does not matter: we move students, not numbers.
- Does the front student ever change? **No.** Place 1 is odd, so it stays at the front.
- How big? **Up to `10^4` lines, with at most `5 · 10^4` students in total.**

### Questions about the output

- What do we print? **Roll numbers**, in the new order, one line per input line.
- Can two outputs be correct? **No.** Each group keeps its order, so the answer is fixed.

> **Note:** The rule "keep the old order inside each group" is what makes this a list problem. If order did not matter, many swaps would do. Keeping order means we must **append** to the end of each group, and appending in `O(1)` needs a **tail pointer**.

### Choosing what to store

The input already gives an **array pool**: student `i` is node `i`, `roll[i]` is its value and `nxt[i]` is its `next`, with `0` as null. We will need two extra nodes: a dummy front for the odd group and a dummy front for the even group. In the pool they cost two spare slots, `n + 1` and `n + 2`. With real nodes, they are two `Node` objects whose values do not matter.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write each line by roll number, in line order.

```text
10 20 30 40          ->  10 30 | 20 40
```

**Why this example?** It is the plain case with an even length. The odd group ends with `30`, and the even group ends with `40`, which is also the old last student. Its `next` is already `0`.

```text
1 2 3 4 5            ->  1 3 5 | 2 4
```

**Why this example?** The length is odd, so the old last student `5` goes to the **odd** group. The even group now ends with `4`, and in the old line `4` pointed to `5`. If nobody changes that link, the new line runs `… 2 4 5 2 4 5 …` forever.

```text
60 50 40 30 20 10    ->  60 40 20 | 50 30 10
```

**Why this example?** This line is stored as students `6 5 4 3 2 1`. Student `6` is at place 1. Code that looks at the student number (or at the roll number) to decide "odd" gets this wrong, while the order by place is clear.

We will use the first sample for the hand run. Seven students give an odd length (so the cut matters), and the student numbers are shuffled (so places and numbers disagree).

Some observations:

- Every student goes to exactly one group, decided by a single counter that goes 1, 2, 3, … as we walk.
- Inside a group the order stays the same as the walk. So each student is added at the **end** of its group.
- Adding at the end in `O(1)` needs a pointer to the current last student of the group: a **tail**.
- When the walk ends, the even group must end with `0`, and the odd group must lead into the even group.

### Brute force

The most direct idea does not relink anything. Walk the line, put the roll numbers in a list, then print the odd places and then the even places.

```python
order = []
cur = head
while cur != 0:
    order.append(val[cur])
    cur = nxt[cur]
print(" ".join(map(str, order[0::2] + order[1::2])))
```

`order[0::2]` is places 1, 3, 5, … (indices 0, 2, 4, …) and `order[1::2]` is places 2, 4, 6, …. It is correct and `O(n)`, and it is the **checker** we use for small tests. But it copies the whole line into new memory. The task asks for the line itself to change, with `O(1)` extra space, the way real list code changes a list that other code is still holding.

A slower in-place idea is to take each even-place student out of the line and insert it at the end, one at a time. Finding the end each time costs a walk, so this is `O(n^2)`. With a tail pointer it becomes fast again, but the bookkeeping is easy to get wrong. The two-group idea below is simpler and has the same speed.

### Optimal

Let's build two new small lines while we walk the old one. Each small line has a **dummy front** and a **tail**:

- `odd_dummy` (slot `n + 1`) and `odd_tail`, which starts at `odd_dummy`;
- `even_dummy` (slot `n + 2`) and `even_tail`, which starts at `even_dummy`.

Appending student `cur` to the odd line is two steps: link the old tail to it, then move the tail onto it.

```text
before:   odd_dummy -> [4] -> [7]              odd_tail = 7
append 1: odd_dummy -> [4] -> [7] -> [1]       nxt[7] = 1, odd_tail = 1
```

The dummy is why this needs no special case for the **first** student of a group: an empty group has its tail on the dummy, and `nxt[dummy] = cur` makes `cur` the first member.

There is one small danger in the walk. We are changing links while we walk on them. Look at what we change: `nxt[odd_tail]` or `nxt[even_tail]`. Those tails are students we have **already passed**. We never change `nxt[cur]` before reading it, so `cur = nxt[cur]` still follows the old line. That is why the walk is safe.

When the walk ends, two links finish the job:

```python
nxt[even_tail] = 0                 # cut: the even line ends here
nxt[odd_tail] = nxt[even_dummy]    # join: odd line -> first even student
```

And the answer is `nxt[odd_dummy]`, the first odd student, which is always the old front.

```python
def regroup(nxt, head):
    n = len(nxt) - 3
    odd_dummy, even_dummy = n + 1, n + 2
    odd_tail, even_tail = odd_dummy, even_dummy
    cur = head
    pos = 1
    while cur != 0:
        if pos % 2 == 1:
            nxt[odd_tail] = cur
            odd_tail = cur
        else:
            nxt[even_tail] = cur
            even_tail = cur
        cur = nxt[cur]
        pos += 1
    nxt[even_tail] = 0
    nxt[odd_tail] = nxt[even_dummy]
    return nxt[odd_dummy]
```

Let's run the first sample by hand. The line is `4 2 7 5 1 6 3`, the odd dummy is slot 8 and the even dummy is slot 9.

```text
pos  cur  roll  group  odd_tail  even_tail  odd line   even line
1    4    27    odd    4         9          4          -
2    2    12    even   4         2          4          2
3    7    50    odd    7         2          4 7        2
4    5    8     even   7         5          4 7        2 5
5    1    31    odd    1         5          4 7 1      2 5
6    6    19    even   1         6          4 7 1      2 5 6
7    3    45    odd    3         6          4 7 1 3    2 5 6
```

After the walk, `nxt[6]` is still `3`: in the old line, student `6` stood in front of student `3`. The cut sets `nxt[6] = 0`. Then the join sets `nxt[3] = nxt[9] = 2`. The new line is `4 7 1 3 2 5 6`, and its roll numbers are `27 50 31 45 12 8 19`. It matches.

Now let's see what happens **without** the cut. The new line would go `4 7 1 3 2 5 6`, then `nxt[6] = 3` again, then `2 5 6 3 2 5 6 …` with no end. Any loop that prints "until next is 0" never stops. In the even-length case the last even student is the old last student, whose `next` is already `0`, so the bug hides. That is why one of our tests is a line of three students, and why the `anti` test has `10^4` short lines of odd length.

And the second sample: one student `7`. The walk puts it in the odd line; the even line stays empty, so `even_tail` is the even dummy. The cut sets `nxt[even_dummy] = 0`, the join sets `nxt[1] = nxt[even_dummy] = 0`, and the answer is just `7`. Even an empty group needs no special case.

> **Note:** "Two dummies and two tails, then cut and join" is a pattern you will meet again: splitting a list by a rule (odd/even, small/big, good/bad) while keeping order. The cut is the step people forget, because in half of the cases it is not needed.

Why is this always right? Keep this true after every round of the loop: **"the odd line from `odd_dummy` to `odd_tail` holds the students at the odd places seen so far, in order; the even line holds the even places seen so far, in order; and `cur` is the next student of the old line."** At the start both lines are empty and `cur` is the front: true. Each round appends `cur` to the right line and steps `cur` along the old links, which we did not touch: still true. At the end every student is in one line, so the cut and the join make exactly the answer.

Now three wrong turns worth seeing.

**Wrong turn 1: forget the cut.**

```java
oddTail.next = evenDummy.next;    // join, but evenTail.next was never cleared
return oddDummy.next;
```

When `n` is odd, the result is a loop, and the print grows until the program runs out of time or memory. **Lesson: when you build a list from old nodes, the last node keeps its old `next`. Always set the new tail's `next` to null yourself.**

**Wrong turn 2: odd by node number.** Writing `if (cur % 2 == 1)` looks at the student's number, not the place. When the line is stored as `1, 2, 3, …` this happens to work, and that is exactly why it survives a quick test. On the sample (`4 2 7 5 1 6 3`) it puts `7, 5, 1, 3` first. **Lesson: in a linked list, a node's index in the pool says nothing about its position in the list. Count positions as you walk.**

**Wrong turn 3: places from 0.** Many of us count from 0 by habit: `pos = 0`. Then the front student is "even", and the two groups come out swapped: `12 8 19 27 50 31 45`. **Lesson: when the statement says "place 1", check which number your counter gives the first node.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the arrays three slots longer than `n` (slot 0 unused, plus two dummies)? Yes, size `n + 3`.
- Do both tails start on their dummies? Yes.
- Do we read `nxt[cur]` only after the append, and does the append change only a tail's link? Yes.
- Does `pos` start at 1? Yes.
- After the loop, do we cut the even tail **before** we return? Yes, `nxt[even_tail] = 0`.
- Is the answer `nxt[odd_dummy]`? Yes.

[[code-tabs]]

The C version also sets the two dummy slots to `0` itself before the walk, so it does not depend on how the arrays were made. Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each frame sends one student to a group, and the last frame cuts and joins.

[[visual:assembly-dry-run]]

### What is the time complexity?

The loop visits each student once and does a constant amount of work for it: one link change and one tail move. The cut and the join are two more steps. So the time complexity is `O(n)` per line, and `O(sum of n)`, at most `5 · 10^4`, for the whole input. Printing is one more walk of `n` steps.

### What is the space complexity?

Apart from the input arrays we use two dummy slots and a few variables (`cur`, `pos` and the two tails). That is `O(1)` extra space. The brute force needed a list of all `n` roll numbers.

### Interesting observations

- The front of the line never changes, because place 1 is odd. The function still returns `nxt[odd_dummy]`, which keeps it the same shape as other "split a list" code.
- The even group's last student is either the old last student (even `n`) or the student just before it (odd `n`). Only in the second case is its old `next` not `0`.
- With real nodes the code reads the same: `oddTail.next = cur; oddTail = cur;`. The dummies are two local `Node` objects, and in C++ they can live on the stack, so nothing needs to be freed.
- There is a well-known shorter loop that keeps `odd` and `even` and leapfrogs them: `odd.next = even.next; odd = odd.next; even.next = odd.next; even = even.next;`. It needs no counter and no dummy, but it needs `evenHead` saved **before** the loop and careful null checks. The two-tails version is longer by a few lines, and much harder to get wrong.
- This is the same idea as a stable partition of an array into two groups, but on a list it needs no extra array, because moving a node is just changing a link.

### Common mistakes

- Not cutting the even tail, so an odd-length line becomes a loop.
- Deciding "odd" by the student number or by the roll number instead of the place.
- Starting the place counter at 0.
- Reading `nxt[cur]` after changing it (this does not happen with tails, but it does if you try to relink `cur` itself first).
- Returning `head` from an approach where the front could change; here it cannot, but returning the dummy's next is the habit to keep.
- Forgetting that a group can be empty (one student): the dummies handle it.

### Testing against the brute force

The slicing brute force is a perfect partner for a stress test. Generate many short lines, half of them of odd length, with the student numbers shuffled. The "no cut" bug needs an odd length, the "student number" bug needs a shuffled line, and the "count from 0" bug shows up on any line of two or more students. Also add a time limit to the run, so a looping wrong program fails fast instead of hanging your stress script.

### Edge cases our tests check

One student, two students, three students (the smallest loop), lines stored in order and in reverse, repeated roll numbers, the smallest and largest roll numbers, `10^4` short odd lines in one input, and single lines of `49999` and `5 · 10^4` students.

### Interview follow-ups

- "Do it without dummies." Use the leapfrog loop above; save `evenHead = head.next` first and stop when `even` or `even.next` is null.
- "Group by the value instead: odd roll numbers first." The same two-tail code works; only the test inside the loop changes, from `pos % 2` to `val % 2`.
- "Split into three groups by place mod 3." Three dummies and three tails, then cut the last group and join the three in order.

**Reflection: to split a list while keeping order, append each node to the tail of its group, then cut the last tail and join the groups; the old `next` of the new last node is the bug waiting to happen.**
