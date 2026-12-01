## Problem

**`n` students stand in a row with heights `h`. Repeatedly, the two neighbours with the smallest height difference (the leftmost such pair on a tie) leave the row, and the row closes up. Print the pairs in the order they are formed, as student numbers from 1, smaller first. Up to `10^5` students.**

```text
Input                          Output
7                              1 2
150 152 149 160 158 161 151    4 5
                               6 7
```

The neighbour differences are `2 3 11 2 3 10`. Two pairs differ by 2; the leftmost, students 1 and 2, goes first. Then students 4 and 5 (difference 2). Now students 3 and 6 are neighbours, with difference `|149 − 161| = 12`, and students 6 and 7 differ by 10, so 6 and 7 go next. Student 3 is left alone.

## Understand The Problem

Let's not jump to code. This is a ladder problem, so first we find out what kind of problem it is. Two things happen again and again: we need **the smallest** of a changing set of values (the neighbour differences), and we **delete from the middle** of a row, which makes new neighbours. "The smallest of a changing set" is a **heap**. "Delete from the middle and join the two sides" is a **linked list**. The problem needs both at once, plus a way to ignore heap entries that are no longer true. None of the three ideas is hard alone; the skill is to see that the problem is made of them.

> **Note:** In an interview, for any "repeatedly remove the best adjacent pair" question, ask first: "after a removal, which pairs are new?", "how are ties broken?" and "when does the process stop?". Here: exactly one new pair (the two sides of the gap), the leftmost pair, and when fewer than two students remain.

Let's break the statement into its **key parts**:

- The row keeps its **order**. Students only leave; nobody moves or joins.
- A **pair** is two students who are neighbours **in the current row**.
- Each round takes the pair with the **smallest** height difference; on a tie, the **leftmost** pair.
- The pair **leaves**, and the students on both sides of the gap become **neighbours**.
- We stop when **fewer than two** students are left. With odd `n`, one student is never printed.

Before any logic, let's write the shape of the function we will fill in:

```python
def partner_pairs(h):
    # h[i]: height of the student at place i (from 0)
    # return the pairs (i, j), numbered from 1, i < j, in the order they are formed
    ...
```

We do not know what goes inside yet. But we know the input, the output and the size.

### Questions about the input

- How many students? **2 to `10^5`.**
- How tall? **1 to `10^6` centimetres.** Differences fit in an int easily.
- Can heights repeat? **Yes**, so differences of 0 and ties are common.

### Questions about the method

- May we scan the whole row before every pair? **It is correct, but slow.** There are `n / 2` rounds, and each scan costs up to `n`: about `2.5 · 10^9` steps.
- What changes in one round? **Very little.** Two students leave. The pairs that used them (at most three: left of the pair, the pair itself, right of the pair) stop existing, and **one** new pair is born across the gap.
- So can we keep all current pairs in a heap and only update the few that change? **Yes**, but a heap cannot delete an entry from its middle. Instead we leave dead entries in the heap and **skip** them when they come to the top. That is **lazy deletion**.

### Questions about the output

- How many lines? **`⌊n / 2⌋`**, one per pair.
- In which order? **The order the pairs are formed.** Inside a line, the smaller number first; the left student of a pair always has the smaller number, because the row keeps its order.

### Which tool and why

The clue was "repeatedly take the best neighbouring pair, and the row closes up". The best-of-a-changing-set part is a **min-heap** keyed by `(difference, left place)`: the left place breaks ties, because the row never changes its order, so "leftmost" means "smallest left index". The closing-up part is a **doubly linked list**, with `prv` and `nxt` arrays, so that we can find the new neighbours in `O(1)`. And the heap is kept honest with **lazy deletion**: an entry is valid only if both of its students are still in the row. The tool is **a linked list plus a heap with lazy deletion**.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
heights 10 20 21 30 12 11            ->  2 3, 5 6, 1 4
```

**Why this example?** It is the second sample. Two pairs differ by 1: students 2 and 3 (`20, 21`) and students 5 and 6 (`12, 11`). The leftmost wins, so 2 and 3 go first. Then 5 and 6. Now students 1 and 4 are neighbours (`10, 30`), and they go last. A solution that never adds the **new neighbour pair** to the heap has no entry for 1 and 4, and cannot finish.

```text
heights 5 5 5 5                      ->  1 2, 3 4
```

**Why this example?** Every difference is 0. The leftmost pair must win each time: first 1 and 2, then 3 and 4. A solution that breaks ties by the **rightmost** pair prints `3 4` first.

```text
heights 1 2 100 101                  ->  1 2, 3 4
```

**Why this example?** Both pairs differ by 1, and they do not touch. After `1 2` leaves, the heap still holds the entry for students 2 and 3 (difference 98). That entry is **stale**: student 2 has left, and it must be skipped when it surfaces. And the loop must stop when fewer than two students remain, not when the heap is empty: stale entries can still be waiting inside.

```text
heights 1 3 6 10 15 21 ...           (rising, with growing gaps)
```

**Why this example?** On a rising row where the gaps keep growing, the closest pair is always at the far left, and every scan walks the whole rest of the row first. The scanning solution does about `n^2 / 4` steps, while the heap solution pops just one valid entry per round and a few stale ones in between.

Let's write down what we notice:

- Every current pair of neighbours is in the heap, together with some **stale** entries.
- An entry `(d, l, r)` is **valid** exactly when both `l` and `r` are still in the row. Because nobody is ever inserted, two students who were neighbours and are both still present are **still neighbours**: there was nobody between them when the entry was made, and nobody can ever arrive.
- So the smallest **valid** entry is exactly the pair the teacher picks: it has the smallest difference, and among equal differences the smallest left index, which is the leftmost pair.
- When the pair `(l, r)` leaves, let `p = prv[l]` and `q = nxt[r]`. The entries `(p, l)` and `(r, q)` become stale (their students left), and the new pair `(p, q)` is pushed, if both exist.

### Brute force

The first correct idea follows the story: before every pair, walk the whole row and find the best neighbours.

```python
def partner_pairs(h):
    row = list(range(len(h)))
    pairs = []
    while len(row) >= 2:
        j = min(range(len(row) - 1), key=lambda t: (abs(h[row[t + 1]] - h[row[t]]), t))
        pairs.append((row[j] + 1, row[j + 1] + 1))
        del row[j:j + 2]            # the row closes up
    return pairs
```

It is clearly correct. But every round scans up to `n` neighbours, and deleting from the middle of a Python list also costs `O(n)`. With `5 · 10^4` rounds that is about `2.5 · 10^9` steps. Even a linked list, which makes the deletion `O(1)`, still scans the whole row each round. That is our **wrong turn**: we fixed the cheap part (the deletion) but kept the expensive part (finding the minimum again from nothing). The lesson: if a round changes only `O(1)` values, keep the minimum in a heap and touch only those values.

### Optimal

```text
prv[i] = i - 1, nxt[i] = i + 1 (or -1 at the ends); alive[i] = True
heap = all (|h[i+1] - h[i]|, i, i + 1)
left_in_row = n
while left_in_row >= 2:
    (d, l, r) = pop the smallest entry
    if not (alive[l] and alive[r]): continue          # stale: skip it
    output (l + 1, r + 1)
    alive[l] = alive[r] = False; left_in_row -= 2
    p, q = prv[l], nxt[r]
    link p and q (nxt[p] = q, prv[q] = p, where they exist)
    if p and q both exist: push (|h[q] - h[p]|, p, q)  # the new neighbours
```

Why does the heap never run dry while two students remain? At every moment, every pair of current neighbours has a valid entry in the heap: the first pairs were pushed at the start, and every new pair is pushed the moment it is born. If two students remain, they are neighbours, so a valid entry exists, and popping will reach it.

Why is the heap small? It starts with `n − 1` entries, and every round pushes at most one. So it never holds more than about `1.5 n` entries, and each entry is popped at most once.

Let's run the first sample by hand, from index 0. Heights `150 152 149 160 158 161 151` at places 0 to 6. The first heap holds:

```text
(2, 0, 1)  (3, 1, 2)  (11, 2, 3)  (2, 3, 4)  (3, 4, 5)  (10, 5, 6)
```

| pop | valid? | action | row after |
|---|---|---|---|
| `(2, 0, 1)` | yes | pair `1 2`; `p = −1`, `q = 2`: no new pair | 2 3 4 5 6 |
| `(2, 3, 4)` | yes | pair `4 5`; `p = 2`, `q = 5`: push `(12, 2, 5)` | 2 5 6 |
| `(3, 1, 2)` | no, 1 left | skip | 2 5 6 |
| `(3, 4, 5)` | no, 4 left | skip | 2 5 6 |
| `(10, 5, 6)` | yes | pair `6 7`; `p = 2`, `q = −1`: no new pair | 2 |

Only place 2 (student 3) remains, so the loop stops. The entries `(11, 2, 3)` and `(12, 2, 5)` are still in the heap, and that is fine: we stop on the count of students, not on the heap. The output is `1 2`, `4 5`, `6 7`.

Look at the second pop: the two entries with difference 2 are `(2, 0, 1)` and `(2, 3, 4)`, and the tuple order puts `0` before `3`, so the leftmost pair came first, exactly as the rule says.

### The linked list, drawn

Here is the row of the first sample after each pair leaves, with the links that change. Places are counted from 0.

```text
round        row (places)      links that change
start        0 1 2 3 4 5 6
after 1 2    2 3 4 5 6         prv[2] = -1
after 4 5    2 5 6             nxt[2] = 5, prv[5] = 2
after 6 7    2                 nxt[2] = -1
```

After `1 2` leaves, `p = −1`, so only `prv[2]` changes: place 2 becomes the left end of the row. After `4 5` leaves, `p = 2` and `q = 5`, so `nxt[2] = 5` and `prv[5] = 2`: the gap closes, and the new pair `(2, 5)` goes into the heap. After `6 7`, place 2 is alone. Two array writes per round are all the closing-up costs. Compare this with deleting two items from the middle of an array, where every item to the right must shift: with `10^5` students that alone is up to `10^5` moves per round.

### How many stale entries can there be?

Every round makes at most two entries stale (the pair on each side of the leaving pair) and adds at most one new entry. The pair itself is popped, so it is not stale. Over all `n / 2` rounds that is at most `n` stale entries. Each one is popped once and skipped, so all the skipping together costs `O(n log n)`, the same as the useful work. This is the usual bargain of lazy deletion: dead entries cost memory and one extra pop each, but never more than the work that created them.

### Why "leftmost" is just "smallest left index"

The rule talks about the current row, but the code compares original places. They agree because the row never changes its order: if pair A is to the left of pair B in the current row, then A's left student has a smaller original place than B's left student. Two different valid pairs never share a left student (each student has one right neighbour), so the tie-break is never itself tied. If the row could be reordered (say, students could swap places), this trick would break, and we would need to store the current position instead.

### A second wrong turn: update the heap entries in place

Some people try to find the old entries `(p, l)` and `(r, q)` inside the heap and delete them, to keep the heap clean. A binary heap does not support "find and delete" in less than `O(n)`. The lazy way, leaving them and skipping them later, costs nothing extra: each dead entry is popped once and thrown away. When a structure cannot delete from the middle, ask whether it needs to: often it is enough to recognise dead entries when they surface.

### A third wrong turn: check only one student

A stale entry has at least one student who has left. Checking only `alive[l]` misses the entries where the right student has left but the left one is still here. In the first sample, after `4 5` leaves, the entry `(11, 2, 3)` has place 2 still present and place 3 gone. If it reached the top, a left-only check would accept it and pair student 3 with student 4, who already left. Our random tests make such entries surface, and both ends must be checked.

### Why not a sorted set?

In C++ a `set` of `(difference, left, right)` can delete any entry in `O(log n)`, so there is no need for lazy deletion: when a pair leaves, erase the two entries next to it and insert the new one. That is a fine solution too, and it keeps the structure clean. The heap version is shown here because it works the same way in every language, including Python and JavaScript, which have no balanced tree in the standard library. Both are `O(n log n)`.

### This is a process, not an optimum

The teacher's rule is greedy: it always takes the closest neighbours now. It does **not** promise the smallest total difference over all pairs. For heights `1 2 2 3`, the rule takes `2 2` first (difference 0), and then `1 3` (difference 2): total 2. Pairing `1 2` and `2 3` gives total `1 + 1 = 2` as well here, but in other rows the greedy total can be worse than the best pairing. The problem asks for the **process**, so we simulate it faithfully. If an interviewer asks for the best total instead, that is a different problem, usually solved with dynamic programming over the row.

## Writing The Solution

The plan in code:

1. Read the heights.
2. Build `prv`, `nxt`, `alive`, and the heap of all `n − 1` neighbour pairs.
3. Loop while at least two students are left: pop, skip stale entries, output a valid pair, unlink it, and push the new neighbour pair.
4. Print the pairs, one per line.

A few details matter in every language:

- **The heap order**: `(difference, left place)`. In Python a tuple `(d, l, r)` sorts that way already. In C++ a `tuple<long long, int, int>` with `greater<>` gives a min-heap with the same order. Java uses a comparator on `long[]` entries; C and JavaScript write a small heap with a `before` test.
- **The stop rule**: count the students left, and stop below 2. Do not stop when the heap is empty, and do not rely on it being empty.
- **Unlinking**: set `nxt[p] = q` only if `p` exists, and `prv[q] = p` only if `q` exists. The new entry is pushed only if both exist.
- **The output** can be `5 · 10^4` lines: collect it in one string and print once.
- **Differences** are at most `10^6`, so any integer type works for them; the references still use 64-bit heights to keep the comparison code the same everywhere.

### The invariant, said once

After every round, three things are true: (1) `prv` and `nxt` describe exactly the current row; (2) for every pair of current neighbours there is a valid entry in the heap with their correct difference; (3) every invalid entry in the heap has at least one student who has left. At the start all three hold. A round removes two students, fixes the links around the gap (1), pushes the one new pair (2), and the entries that lost a student become invalid, which is (3). Because of (2) and (3), the first valid entry popped is the true best pair.

[[code-tabs]]

## Testing / Reflection

[[visual:garba-dry-run]]

Let's check the answers we expect for a few small cases before trusting the code. These are **sanity checks**: quick cases where we know the answer without any method.

- Two students: one pair, `1 2`, whatever their heights are.
- Three students: one pair (the closer neighbours, or the left pair on a tie), and one student left out.
- All heights equal: pairs `1 2`, `3 4`, `5 6`, ... from the left, because every tie goes to the leftmost pair.
- Heights `1 2 100 101`: `1 2`, then `3 4`.

### A second hand run: the second sample

Heights `10 20 21 30 12 11`. First heap: `(10, 0, 1)`, `(1, 1, 2)`, `(9, 2, 3)`, `(18, 3, 4)`, `(1, 4, 5)`.

| pop | valid? | action | row after |
|---|---|---|---|
| `(1, 1, 2)` | yes | pair `2 3`; `p = 0`, `q = 3`: push `(20, 0, 3)` | 0 3 4 5 |
| `(1, 4, 5)` | yes | pair `5 6`; `p = 3`, `q = −1`: no new pair | 0 3 |
| `(9, 2, 3)` | no, 2 left | skip | 0 3 |
| `(10, 0, 1)` | no, 1 left | skip | 0 3 |
| `(18, 3, 4)` | no, 4 left | skip | 0 3 |
| `(20, 0, 3)` | yes | pair `1 4` | (empty) |

Three stale entries surfaced before the last real pair, and each was thrown away at once. The output is `2 3`, `5 6`, `1 4`.

### Testing the code yourself

1. Run the two samples.
2. Write the list-scanning brute force and compare it with your heap code on a few hundred random rows of up to 13 students with heights up to 20 (many ties).
3. Include rows with only two different heights, so ties are everywhere, and rows of close pairs separated by big jumps, so that many entries go stale and must be skipped.
4. Make one large test with `10^5` students on a slowly rising row: the scanning version runs for many seconds.

### How fast is fast enough?

| Method | Work for `n = 10^5` | Time |
|---|---|---|
| scan the row every round | about `2.5 · 10^9` | seconds |
| linked list plus lazy heap | about `1.5 · 10^5` pushes and pops | a few ms |

### Reading the clue in a contest

The story may be about merging files, pairing socks on a line, or removing beads from a necklace. The signs that stay the same: **neighbours in a sequence**, **repeatedly take the best one**, and **the sequence closes up after a removal**. When you see them, think "linked list for the neighbours, heap for the best, lazy deletion for the entries that die". The same pattern solves many greedy merging problems, and the only thing that changes is how the new neighbour entry is computed. If the sequence is short (a few hundred items), the plain scan is fine and simpler; the heap earns its place only when `n` is large.

### Time and space

The time complexity is **`O(n log n)`**: at most about `1.5 n` heap entries, each pushed and popped once, plus `O(1)` work per round on the linked list. The extra space is **`O(n)`** for `prv`, `nxt`, `alive` and the heap.

The scanning brute force is `O(n^2)`.

### Observations

- **A heap finds the best; a linked list keeps the neighbours.** Each structure does one job, and together they make each round `O(log n)`.
- **Lazy deletion is enough when entries can be tested.** We never delete from the middle of the heap; we test an entry when it surfaces.
- **No insertions means alive implies adjacent.** Two students who were neighbours and are both still present are still neighbours.
- **Stop on the real state, not on the helper.** The loop counts students, because the heap may still hold dead entries.
- **A round changes `O(1)` things.** That is the signal that recomputing everything is wasted work.
- **Simulate exactly what is asked.** The rule is a greedy process, not an optimal pairing; the code follows the rule, including its tie-break, and does not try to be cleverer than the statement.

### Common mistakes

- **Forgetting to push the new neighbour pair** after a removal.
- **Checking only one student** of a popped entry.
- **Breaking ties by the rightmost pair**, or not at all.
- **Stopping when the heap is empty**, or popping from an empty heap after the last pair.
- **Scanning the row every round**: correct, but `O(n^2)`.

### Edge cases tested

- `n = 2` and `n = 3`; all heights equal; two values only.
- Rows where the new neighbour pair is the next best pair.
- Close pairs separated by very different heights, so many entries go stale.
- `10^5` students on a rising row, where scanning is too slow.

### Interview follow-ups

- **"Instead of leaving, the pair merges into one student with the average height."** Then one new node replaces two, with two new neighbour pairs (left and right of it), and the same structure works; an entry is valid only if both its nodes are alive.
- **"Print only the total of all differences."** Sum `d` over the valid pops; it fits in 64 bits easily.
- **"Pairs can be any two students, not only neighbours."** Then sort the heights; the closest pair overall is always neighbours in sorted order, and the problem becomes a different greedy on the sorted list.
- **"Also print, for every pair, the round in which it formed and the difference."** Both are known at the moment of the valid pop: the round is the number of pairs so far, and the difference is `d`. Nothing in the structure changes.
- **"The row is a circle."** Link the last student to the first, push that pair too, and stop when fewer than two remain; the only new care is the case of exactly two students, who are neighbours on both sides.

**Reflection: when the best neighbouring pair keeps leaving and the row closes up, keep the neighbours in a linked list, the candidates in a heap, and skip dead entries lazily; one round then touches only what really changed.**
