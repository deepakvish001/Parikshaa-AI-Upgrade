## Problem

**A queue is a chain: `h` stands first and `next[i]` stands behind student `i` (`0` = nobody). Swap the 1st and 2nd student, the 3rd and 4th, and so on, by relinking; a last student without a partner stays. Print the rotis from the front.**

```text
Input                 Output
3                     6 2 1 4 3
5 3                   8 9 7 5
4 3 2 1 6             3
4 0 5 2 1
4 2
5 9 7 8
3 4 0 1
1 1
3
0
```

The first queue is `3 → 5 → 1 → 4 → 2`, asking for `2 6 4 1 3` rotis. The pairs are `(3, 5)` and `(1, 4)`, and student 2 is left alone. After the swap the queue is `5 → 3 → 4 → 1 → 2`, so we print `6 2 1 4 3`. The second queue `2 → 4 → 1 → 3` has two full pairs and becomes `4 → 2 → 3 → 1`: `8 9 7 5`. The third queue has one student, who stays.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the usual follow-up line is "and you may not change the values, only the links". That rule is the whole point here. Swapping the roti counts would print the right numbers and teach nothing.

Let's break the statement into its **key parts**:

- The queue is a **chain of links** from `h`. Student numbers are only names.
- The pairs are counted by **position from the front**: positions 1 and 2, 3 and 4, and so on.
- In each pair the two students **swap places**. Pairs never mix with each other.
- With an **odd** count, the last student is not swapped.
- The **first student changes** whenever there are at least two students.
- We must **relink**. The value `v[i]` stays with student `i`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int swapPairs(vector<int>& nxt, int n, int head) {
    // put a dummy in front of the head
    // while at least two students remain after the done part:
    //     swap them by changing three arrows
    // return the student who now stands first
}
```

What goes in: the links, the size, and the first student. What comes out: the new first student. The links change inside `nxt`, and the spare slot `nxt[n + 1]` is free for a dummy.

### Questions about the input

- Can the queue have one student? **Yes.** Nothing changes.
- Can `n` be odd? **Yes.** The last student stays.
- Is the queue `1, 2, 3, …`? **Not always.** Follow the links.
- Can two students ask for the same rotis? **Yes.**
- How big? **At most `5 · 10^4` students over all queues, in up to `10^4` queues.**

### Questions about the output

- How many numbers per line? **Exactly `n`.**
- Roti counts or student numbers? **Roti counts**, `v[i]`.
- Can two outputs be right? **No.** The new queue is fixed.

> **Note:** Equal values make a swap invisible in the output. A test where every pair has two different values is needed to catch code that does nothing. Our samples and random tests use big random values for that reason.

### Choosing what to store

The input is an **array pool**: student `i` is node `i`, `nxt[i]` its arrow, `v[i]` its data, `0` is `null`. For one swap we name the nodes around the pair:

- `tail`: the last student of the part that is **already done**. At the start that is the dummy.
- `a`: the first student of the pair, `nxt[tail]`.
- `b`: the second student of the pair, `nxt[a]`.
- `after`: the first student after the pair, `nxt[b]`, saved before anything changes.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
queue 1 -> 2, rotis 10 20         ->  20 10
```

**Why this example?** The smallest real swap. One pair, no student before it, nobody after it. The head changes from student 1 to student 2, so code that returns the old head fails here already.

```text
queue 6 -> 5 -> 4 -> 3 -> 2 -> 1, rotis 6 5 4 3 2 1   ->  5 6 3 4 1 2
```

**Why this example?** Three full pairs and nothing left over. The second and third pairs each have a student before them, so the arrow from the previous pair into this one must be fixed. That is the arrow learners forget.

```text
queue 3 -> 5 -> 1 -> 4 -> 2, rotis 2 6 4 1 3   ->  6 2 1 4 3
```

**Why this example?** It is odd, so the last student stays, and the stop rule of the loop is tested. It is also shuffled. We will use it for the hand run.

Some observations:

- A swap of `a` and `b` inside a chain `tail → a → b → after` must end as `tail → b → a → after`. Three arrows change: `tail`'s, `b`'s and `a`'s.
- After one swap, `a` is the last student of the done part. So the next `tail` is `a`.
- The loop must stop when fewer than two students are left after `tail`: either `nxt[tail] = 0` (nobody left) or `nxt[nxt[tail]] = 0` (one student left).
- Each swap is `O(1)`, and there are `n / 2` swaps, so one pass is enough.

### Brute force

The simplest idea: copy the roti counts into a list in queue order, then swap list items `0` and `1`, `2` and `3`, and so on.

```python
order = []
cur = head
while cur != 0:
    order.append(v[cur])
    cur = nxt[cur]
for i in range(0, n - 1, 2):
    order[i], order[i + 1] = order[i + 1], order[i]
```

It is correct and `O(n)`. It is our **checker**. But the chain in memory has not changed.

A closer cousin: walk the chain and swap the **values** of each pair of nodes, `v[a]` with `v[b]`. That is also `O(n)`, uses no extra list, and prints the right answer. But it breaks the rule of the task. Each student must keep his own roti count; the students move, not the numbers they hold. In real code the nodes may hold large records, and other parts of the program may hold pointers to particular nodes. Moving data around behind those pointers is a bug waiting to happen. Relinking keeps each node whole.

Here is a complexity check. Can we do better?

- Every student must be visited at least once, to know the order. So `O(n)` time is the least.
- Each swap needs only the four names `tail`, `a`, `b` and `after`. That is `O(1)` extra memory.

So the plan is one pass with a constant number of names.

### Optimal

Let's swap one pair by hand. The queue is `dummy → 3 → 5 → 1 → 4 → 2`, and `tail` is the dummy.

```text
before:  [dummy] -> [3] -> [5] -> [1] -> [4] -> [2] -> 0
          tail      a      b      after
after:   [dummy] -> [5] -> [3] -> [1] -> [4] -> [2] -> 0
                    b      a      after
                           new tail
```

Read the three arrows before you write them. First we save `after = nxt[b]`, because one of the writes changes `nxt[b]`. Then:

1. `nxt[tail] = b`: the done part now leads to `b`.
2. `nxt[b] = a`: `b` now leads to `a`.
3. `nxt[a] = after`: `a` now leads to the rest of the queue.

Then `tail = a`, because `a` is now the last student of the done part.

Does the order of the three writes matter? Writes 1 and 3 do not read anything that another write changes, because `after` was saved first. If we had not saved `after`, and wrote `nxt[b] = a` and then `nxt[a] = nxt[b]`, we would set `nxt[a] = a`: a student pointing at himself, and the loop would never end. **Save first, then write.**

The **dummy** matters for the first pair. Without it, the first pair has no `tail`, and the new head `b` must be handled by a special case. With the dummy at slot `n + 1` and `nxt[dummy] = head`, the first pair is just like every other pair, and at the end the new head is `nxt[dummy]`.

```python
def swap_pairs(nxt, n, head):
    dummy = n + 1
    nxt[dummy] = head
    tail = dummy
    while nxt[tail] != 0 and nxt[nxt[tail]] != 0:
        a = nxt[tail]
        b = nxt[a]
        after = nxt[b]
        nxt[tail] = b
        nxt[b] = a
        nxt[a] = after
        tail = a
    return nxt[dummy]
```

Let's run the first queue of sample 1 by hand. `next[1..5] = 4 0 5 2 1`, `head = 3`. The dummy is `6`, and `nxt[6] = 3`.

```text
swap  tail  a  b  after  writes                          new tail
1     6     3  5  1      nxt[6]=5, nxt[5]=3, nxt[3]=1    3
2     3     1  4  2      nxt[3]=4, nxt[4]=1, nxt[1]=2    1
stop  1     -  -  -      nxt[1]=2, nxt[2]=0: one left    -
```

We return `nxt[6] = 5`. The walk is `5 → 3 → 4 → 1 → 2`, and the rotis are `v[5] = 6`, `v[3] = 2`, `v[4] = 1`, `v[1] = 4`, `v[2] = 3`. We print `6 2 1 4 3`. Student 2, alone at the end, never moved: the arrow into him was written by `nxt[1] = 2` in swap 2, which is exactly the arrow he had before.

The second queue, `2 → 4 → 1 → 3`, dummy `5`:

```text
swap  tail  a  b  after  writes                          new tail
1     5     2  4  1      nxt[5]=4, nxt[4]=2, nxt[2]=1    2
2     2     1  3  0      nxt[2]=3, nxt[3]=1, nxt[1]=0    1
stop  1     -  -  -      nxt[1]=0: nobody left           -
```

We return 4, and the walk `4 → 2 → 3 → 1` prints `8 9 7 5`. The third queue has one student: `nxt[dummy] = 1` and `nxt[1] = 0`, so the loop never starts, and we return 1.

> **Note:** The loop condition checks two students, `nxt[tail]` and `nxt[nxt[tail]]`, in that order. The first check guards the second: when `nxt[tail]` is `0`, we must not ask for the arrow of "nobody". In the array form `nxt[0]` exists and is harmless, but with real pointers it would be `nullptr->next`, a crash.

Why is this always right? Before each round this sentence is true: **from the dummy to `tail`, every pair so far is swapped, and `nxt[tail]` is the first student not yet handled, with the rest of the queue untouched behind him.** One round swaps the next two students and moves `tail` to the end of them, so the sentence stays true. When fewer than two students remain, the queue from the dummy is: all pairs swapped, then at most one student who stays. That is the answer.

Let's also check the even queue from the examples, `6 → 5 → 4 → 3 → 2 → 1`, quickly. The dummy is `7`. Swap 1 has `tail = 7`, `a = 6`, `b = 5`, `after = 4`, and leaves `7 → 5 → 6 → 4`. Swap 2 has `tail = 6`, `a = 4`, `b = 3`, `after = 2`, and leaves `6 → 3 → 4 → 2`. Swap 3 has `tail = 4`, `a = 2`, `b = 1`, `after = 0`, and leaves `4 → 1 → 2 → 0`. Now `nxt[2] = 0`, so the loop stops with nobody left. The walk from `nxt[7] = 5` is `5 6 3 4 1 2`, and since `v[i] = i` here, that is also what we print. Each swap wrote one arrow into the pair, and in swaps 2 and 3 that arrow belonged to the previous pair's `a`. This is exactly the arrow that the first wrong turn below forgets.

There is a second way to think about one swap: it is the reversal loop from the earlier problems, run for exactly two rounds on the pair, followed by the two stitches from the sub-range problem. Two rounds turn `a → b` into `b → a`; the stitches write `tail → b` and `a → after`. If you write it that way, you get the same three arrows, only spread over more lines. For a pair, the direct form is shorter and easier to check. For bigger groups, the loop form wins, because you cannot write `k` arrows by hand.

Now some wrong turns worth seeing.

**Wrong turn 1: forgetting the arrow into the pair.** A learner writes only `nxt[b] = a; nxt[a] = after;`. Inside the pair the order is right, but `tail` still points to `a`. So nothing leads to `b`, and every `b` disappears. On the first queue that prints `2 4 3`: only the students who were first in their pairs, plus the last one. **Lesson: when you move a node, count all the arrows that touch it, including the one coming in.**

**Wrong turn 2: checking only one student.** A loop `while (nxt[tail] != 0)` starts a "pair" even when one student is left. Then `b` is `0`, and `nxt[tail] = b` cuts the last student off. On the first queue that prints `6 2 1 4`. With real pointers it crashes on `b->next`. It passes every queue with an even count. **Lesson: test both an even and an odd count. A pair needs two nodes, so check two.**

**Wrong turn 3: returning the old head.** The swaps are right, but the function returns `head`. The old first student is now second, so the new first student is never printed. On the first queue that prints `2 1 4 3`. **Lesson: with a dummy, the answer is always `nxt[dummy]`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `nxt[dummy]` point to `head`, and does `tail` start at the dummy? Yes.
- Does the loop check two students before each swap? Yes.
- Is `after` saved before the three writes? Yes.
- Are all three arrows written: into the pair, inside it, and out of it? Yes.
- Does `tail` move to `a`, not `b`? Yes.
- Do we return `nxt[dummy]`? Yes.
- Are the arrays `n + 2` long, so the dummy fits? Yes.

[[code-tabs]]

Notice how short the function is. The real work was in counting three arrows and naming four nodes.

## Testing / Reflection

Let's watch the code on the first sample. Each frame is one pair swapped; the last frame of each queue shows the new first student.

[[visual:pairs-dry-run]]

### What is the time complexity?

Each round of the loop swaps two students with a constant number of steps, and moves past them. There are at most `n / 2` rounds. So swapping is `O(n)`. Reading and printing are also `O(n)`. The time complexity is `O(n)` per queue, and `O(sum of n)`, at most `5 · 10^4`, for the whole input.

### What is the space complexity?

Four names and one spare slot for the dummy: `O(1)` extra space. The brute force needed a list of `n` values.

### Interesting observations

- Swapping pairs is reversing in groups of `k = 2`, with the rule that a short last group stays. The next problems in this chapter grow the group size.
- With `k = 2`, the general three-pointer reversal loop runs two rounds. Here we wrote the two rounds out as three direct arrow writes. Both are right; the direct form is easier to read for a pair.
- Doing it twice gives back the original queue. Swapping is its own undo.
- The dummy never prints. It only gives the first pair a `tail` like every other pair.
- In C++ with real nodes you can keep a `Node** link` that points at the arrow to rewrite, which is `&head` for the first pair. It plays the same role as `tail`'s arrow.

### Common mistakes

- Swapping the values instead of the links.
- Forgetting `nxt[tail] = b`, so every second student disappears.
- Checking only one student, so an odd queue loses its last student.
- Not saving `after`, so a student points to himself and the loop never ends.
- Moving `tail` to `b` instead of `a`, which swaps the wrong students from the second pair on.
- Returning `head` instead of `nxt[dummy]`.

### Testing against the brute force

The list-swap brute force is the natural partner for a stress test. Use shuffled queues, both even and odd counts, and many tiny queues in one input. Use big random values, so a missing swap shows in the output. The missing incoming arrow shows on any queue with two or more students, the odd-count bug only on odd queues, and the old-head bug on any queue with at least two students.

### Edge cases our tests check

One student, two students, three students (one pair and a leftover), four students, a straight queue, a backwards queue, an odd and an even shuffled queue, equal values, the largest values `10^6`, `10^4` tiny queues in one input, and single queues of `5 · 10^4` students, even and odd.

### Interview follow-ups

- "Do it with recursion." `swap(a)`: if `a` or `nxt[a]` is `0`, return `a`; else `b = nxt[a]`, `nxt[a] = swap(nxt[b])`, `nxt[b] = a`, return `b`. Say the cost: depth `n / 2`.
- "Now groups of `k`." Check that `k` students exist after `tail`, reverse them with the loop, stitch, and move `tail` to the old first student of the group.
- "Swap only the students at positions `p` and `p + 1`." Walk `tail` from the dummy `p − 1` steps, then do one round of the same three writes.

**Reflection: a swap of neighbours in a chain is three arrows, into the pair, inside it and out of it, so save the rest first, use a dummy so the first pair is not special, and check that two nodes really exist.**
