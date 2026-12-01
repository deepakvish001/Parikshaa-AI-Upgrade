## Problem

**A shelf of books is a chain: `h` is the first book and `next[i]` is the book just after book `i` (`0` = none). Cut the shelf into groups of `k` from the front, turn every full group around by relinking, leave a short last group as it is, and print the new shelf.**

```text
Input                 Output
2                     1 7 4 2 6 3 5
7 3 4                 1 2
3 5 6 7 0 2 1
2 2 2
0 1
```

The first shelf is `4 7 1 3 6 2 5`. With `k = 3` the groups are `4 7 1`, `3 6 2` and `5`. The two full groups turn into `1 7 4` and `2 6 3`. The last group has one book, fewer than 3, so it stays. The second shelf is `2 1` with `k = 2`: one full group, which turns into `1 2`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask about the end before you write code: "What happens to the last group if it is short?" Here it stays as it is. Some versions turn it too. The answer changes the code, so ask.

Let's break the statement into its **key parts**:

- The shelf is a **chain of links**: `h` first, then `next` after `next`.
- Groups (the piles of the statement) are cut **from the front**, `k` books each.
- A **full** group turns around. A **short** last group does not move.
- Groups keep their **places**: group 1 stays before group 2, and so on.
- We must **relink**, not copy into a new list.
- The **first book changes** (unless `k = 1`): the old `k`-th book comes to the front. This is important.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int reverseInGroups(vector<int>& nxt, int head, int k) {
    // for each group from the front:
    //     if it has fewer than k books, stop
    //     turn its k arrows around
    //     join the part before it and the part after it
    // return the new front
}
```

We don't know every line yet. But we know what goes in (the links, the front, `k`) and what comes out (the new front). Every other change happens inside `nxt`.

### Questions about the input

- Can `k` be 1? **Yes.** Then every group has one book and nothing changes.
- Can `k` be `n`? **Yes.** Then there is one group, it is full, and the whole shelf turns.
- Can `n` be a multiple of `k`? **Yes.** Then there is no short group, and the last group turns too.
- Is the shelf `1, 2, 3, …`? **No.** It is whatever the chain says.
- How big? **Up to `10^4` shelves, `10^5` books in total.**

### Questions about the output

- What do we print? **All `n` book numbers**, from the first book to the last.
- Can a book be dropped? **No.** Every line of output has `n` numbers.
- Can two answers be right? **No.** The new shelf is fully fixed.

> **Note:** Each edge answer above is a test: `k = 1`, `k = n`, `n` a multiple of `k` (a full last group), and a short last group of one or more books. The two kinds of "last group" are where most bugs live.

### Choosing what to store

The input is an **array pool**: book `i` is node `i`, `nxt[i]` is its arrow, and `0` is `null`. With real nodes, each book is a `Node` with one `next` pointer, and the steps are the same.

Slot `0` of `nxt` is never a book. We lend it to a **dummy**: a fake book standing before the first book, with `nxt[0] = head`. Then even the first group has a "book before it", and we never need an `if` for the front. Every walk stops when it reaches `0` as an end, so we never read the dummy by mistake.

We need a few names:

- `group_prev`: the last book **before** the current group (the dummy at the start);
- `first`: the first book of the current group, before turning;
- `prev`, `cur`, `after`: the three pointers of the reversal loop.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
shelf 1 2 3 4 5, k = 1         ->  1 2 3 4 5
```

**Why this example?** Groups of one change nothing. A good method should need no special case for it.

```text
shelf 1 2 3 4 5 6, k = 3       ->  3 2 1 6 5 4
```

**Why this example?** `n` is a multiple of `k`, so the last group is full and must turn. A check like "did the walk reach the end?" gets this one wrong.

```text
shelf 4 7 1 3 6 2 5, k = 3     ->  1 7 4 2 6 3 5
```

**Why this example?** It has two full groups and one short group. The second group must be joined to the first, and the short group must stay. We will use it for the hand run.

Some observations:

- Inside a full group, it is the same job as "reverse the first `k`" from the earlier chapter: `k` arrows turn.
- Each turned group has **two borders** to fix: the book before it must now lead to the group's new first, and the group's new last must lead to whatever comes after the group.
- The group's old first book becomes its new last. So after one group is done, that book is the "book before" the next group.
- We must know a group is full **before** we touch it. If we turn first and count later, a short group is already broken.

### Brute force

The most direct idea: copy the shelf into a list and cut the list into blocks.

```python
order = []
cur = head
while cur != 0:
    order.append(cur)
    cur = nxt[cur]
res = []
for s in range(0, n, k):
    block = order[s:s + k]
    res += block[::-1] if len(block) == k else block
```

It is correct and `O(n)`. It is our **checker**. But it changes no link: the chain in memory is the same as before, and only the printed shelf is right. When a problem says "reverse the list in groups", the nodes must be relinked, because other code may hold pointers to them.

There is also a slow way that does relink: for each group, find the `k`-th book by walking from the front, unlink it and move it, again and again. Each walk can be long, so this is `O(n · k)` or worse. We want one pass over the shelf, plus one short walk per group.

Here is a complexity check. Can we do better?

- `O(n)` relinks: every book in a full group changes its arrow once. We cannot change fewer.
- Counting `k` books before each group costs `k` steps per group, so `n` steps in total. Together that is still `O(n)`.

### Optimal

Let's do one group by hand. The shelf is `4 7 1 3 6 2 5`, `k = 3`, and we stand at the dummy: `group_prev = 0`.

**Step 1: is the group full?** Walk from `nxt[group_prev]` at most `k` steps: `4`, `7`, `1`. We counted 3, and the walk stopped at `probe = 3`, the first book after the group. The group is full.

**Step 2: turn the arrows.** Here is the one trick of this problem. In "reverse the first `k`", `prev` started at `0`, and at the end we joined the old first to the rest. Here we start `prev` at `probe`, the book after the group. Then the very first turn makes the old first point to the rest, and no extra join is needed at the back.

```text
before:  [0] -> [4] -> [7] -> [1] -> [3] -> [6] -> [2] -> [5] -> 0
        dummy  first               probe
after:   [0]    [4] <- [7] <- [1]    [3] -> [6] -> [2] -> [5] -> 0
                 |                    ^
                 +--------------------+
```

**Step 3: join the front.** The dummy still points to `4`, the old first. It must now point to `1`, the new first, which is `prev` after the loop: `nxt[group_prev] = prev`.

**Step 4: move on.** The old first `4` is now the last book of the turned group. It is the "book before" the next group: `group_prev = first`.

Then we repeat. When the counting walk finds fewer than `k` books, we stop, and the short group is never touched.

```python
def reverse_in_groups(nxt, head, k):
    nxt[0] = head
    group_prev = 0
    while True:
        probe = nxt[group_prev]
        count = 0
        while probe != 0 and count < k:
            probe = nxt[probe]
            count += 1
        if count < k:
            break
        first = nxt[group_prev]
        prev = probe
        cur = first
        for _ in range(k):
            after = nxt[cur]
            nxt[cur] = prev
            prev = cur
            cur = after
        nxt[group_prev] = prev
        group_prev = first
    return nxt[0]
```

Let's run the first shelf of sample 1 by hand. `next[1..7] = 3 5 6 7 0 2 1`, `head = 4`, `k = 3`. We start with `nxt[0] = 4` and `group_prev = 0`.

Group 1: the walk visits `4, 7, 1` and stops at `probe = 3`, `count = 3`. So `first = 4`, `prev = 3`, `cur = 4`.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur
1      4    7                 nxt[4] = 3       4     7
2      7    1                 nxt[7] = 4       7     1
3      1    3                 nxt[1] = 7       1     3
join   -    -                 nxt[0] = 1       1     3
```

Then `group_prev = 4`.

Group 2: the walk starts at `nxt[4] = 3` and visits `3, 6, 2`, stopping at `probe = 5`, `count = 3`. So `first = 3`, `prev = 5`, `cur = 3`.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur
1      3    6                 nxt[3] = 5       3     6
2      6    2                 nxt[6] = 3       6     2
3      2    5                 nxt[2] = 6       2     5
join   -    -                 nxt[4] = 2       2     5
```

Then `group_prev = 3`.

Group 3: the walk starts at `nxt[3] = 5`, visits `5`, and reaches `0` with `count = 1`. That is fewer than 3, so we stop. Book 5 still points to `0`, as before.

We return `nxt[0] = 1`. The walk is `1 → 7 → 4 → 2 → 6 → 3 → 5 → 0`, so we print `1 7 4 2 6 3 5`. It matches.

The second shelf, `2 1` with `k = 2`: the walk visits `2, 1` and reaches `probe = 0` with `count = 2`. The group is full. `prev` starts at `0`, the two arrows turn (`nxt[2] = 0`, `nxt[1] = 2`), and `nxt[0] = 1`. The next walk starts at `nxt[2] = 0` and counts nothing, so we stop. We print `1 2`.

> **Note:** Look at the second shelf again. The counting walk ended at `0`, and the group was still full. "The walk reached the end" does not mean "the group is short". Only `count < k` means that.

Why is this always right? Before each group, this sentence is true: **every full group before `group_prev` is already turned and linked in order, `group_prev` is the last book of that finished part, and from `nxt[group_prev]` the rest of the shelf is untouched.** If the next group is short, the rest is the short group itself, which should not change, so we stop with the right shelf. If it is full, the loop turns its `k` arrows, the old first ends up pointing to `probe` (the untouched rest), and `nxt[group_prev] = prev` hangs the turned group after the finished part. Moving `group_prev` to the old first makes the sentence true again, one group further.

Now some wrong turns worth seeing.

**Wrong turn 1: turning the short group too.** A loop that turns "the next up to `k` books" without checking first gives `1 7 4 2 6 3 5` on the sample only because the short group has one book. On the shelf `1 2 3 4 5` with `k = 3`, the leftover `4 5` comes out as `5 4`, and the answer `3 2 1 4 5` becomes `3 2 1 5 4`. **Lesson: check before you change; a check after the change is too late.**

**Wrong turn 2: joining the front only once.** Many first attempts keep a `newHead` variable, set it for the first group, and forget that every later group also has a book before it. The previous group's last book then still points to the **old** first of the new group, which is now its last, and the books in between are skipped. **Lesson: every group has two borders, and both must be fixed every time. A dummy makes the first group look like the others.**

**Wrong turn 3: "the walk reached 0, so the group is short".** It looks natural, but a full last group also ends at `0`. On `1 2 3 4 5 6` with `k = 3` this check leaves `4 5 6` unturned, and with `k = n` it turns nothing at all. **Lesson: decide with the count, not with where the walk stopped.**

**Wrong turn 4: forgetting to move `group_prev`.** If `group_prev` stays at the dummy, the second group is "found" again at the front, which is the first group already turned, and the shelf is turned back and forth. **Lesson: after each group, name the book that ends the finished part.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `nxt[0]` hold the head, and does `group_prev` start at `0`? Yes.
- Do we count `k` books **before** turning anything? Yes.
- Do we stop on `count < k`, and not on "the walk reached `0`"? Yes.
- Does `prev` start at `probe`, the book after the group? Yes.
- After the loop, do we set `nxt[group_prev] = prev` and then `group_prev = first`? Yes.
- Do we return `nxt[0]`, not the old `head`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each frame is one arrow turned around, or one group joined to the part before it.

[[visual:shelf-dry-run]]

### What is the time complexity?

Each group costs a counting walk of at most `k` steps and, if it is full, `k` turns of `O(1)` each. The groups cover the shelf once, so all the counting walks together are at most `n + k` steps, and all the turns are at most `n`. Printing walks the `n` books once. So the time complexity is `O(n)` per shelf, and `O(sum of n)`, at most `10^5`, for the whole input.

### What is the space complexity?

A few variables (`group_prev`, `first`, `probe`, `count`, `prev`, `cur`, `after`): `O(1)` extra space. The dummy uses slot `0`, which was already there. The brute force needed a list of `n` books.

### Interesting observations

- With `k = n` this is the classic full reversal, and `probe` is `0`, so the old first points to `0` again.
- With `k = 1` each "turn" sets `nxt[cur] = probe`, which is what it already was. The code changes nothing, without any `if`.
- Starting `prev` at the book after the group removes the back join. The front join is still needed, once per group.
- The counting walk looks like wasted work, but it is what makes the leftover rule safe. A version that turns first and "turns back" a short group also works, but it touches the short group twice.
- With real nodes the core reads `after = cur->next; cur->next = prev; prev = cur; cur = after;` and the dummy is a real `Node dummy; dummy.next = head;` on the stack.

### Common mistakes

- Turning a short last group.
- Setting the new head for the first group only, and not joining later groups to the part before them.
- Deciding "short" by where the counting walk stopped instead of by the count.
- Not moving `group_prev` to the group's old first after each group.
- Starting `prev` at `0` and then forgetting the back join, so everything after the first group disappears.
- Returning the old `head`, which is now inside the first group, `k`-th from the front.

### Testing against the brute force

The list brute force is a perfect partner for a stress test. Use shuffled shelves (so book numbers do not hint at positions), many small shelves in one input, and every kind of `k`: `1`, `n`, a divisor of `n` and a non-divisor. The short-group bug only shows with a leftover of two or more, the front-join bug only with two or more full groups, and the "walk reached 0" bug only when `n` is a multiple of `k`, so each kind must appear.

### Edge cases our tests check

One book; two books with `k = 1` and `k = 2`; `k = n`; `k = n − 1`; `n` a multiple of `k` with two and three full groups; pairs in a reversed shelf with one book left; a shuffled shelf with a leftover of two; the same shelf with `k = 2, 3, 4`; `10^4` tiny shelves in one input; and shelves of `10^5` books with `k = 1`, `k = n`, `k = 2`, a divisor and a non-divisor of `n`.

### Interview follow-ups

- "Turn the short last group too." Drop the check, or keep it and run the loop for `count` rounds instead of `k`.
- "Turn every other group." Keep the same loop, but after a turned group, walk `k` books forward without turning them. That is a later problem in this chapter.
- "Do it recursively." Turn the first group, then call the function on the rest and hang the result after the old first. The depth is `n / k`, which is fine for big `k` but too deep for `k = 1` and `n = 10^5` in some languages.
- "Do it without the counting walk." Count the whole shelf once at the start, then you know how many full groups there are: `n / k` (integer division).

**Reflection: k-group reversal is the first-k reversal repeated, with one rule on top: count before you turn, and fix both borders of every group, which a dummy and a prev that starts after the group make easy.**
