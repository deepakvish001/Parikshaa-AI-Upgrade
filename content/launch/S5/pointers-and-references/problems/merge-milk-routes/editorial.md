## Problem

**Two chains of packets, route A from `a` and route B from `b`, are each sorted by time. Relink them into one chain sorted by time, where on equal times the packet from route A goes first, and print the packet numbers of the new chain.**

```text
Input                 Output
7                     4 2 1 6 5 7 3
4 2
25 15 50 10 25 25 40
6 5 0 1 3 7 0
```

Route A is `4 1 6 7` with times `10 25 25 40`. Route B is `2 5 3` with times `15 25 50`. Packets 1 and 6 (route A) go before packet 5 (route B) because all three have time 25 and route A wins ties. When route A is used up, packet 3 follows.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here ask: "Do I build a new list, or relink the nodes I have?" The statement says relink. That changes how you think about every step: you are not copying packets, you are moving arrows.

Let's break the statement into its **key parts**:

- We get **two chains**: route A starts at `a`, route B at `b`, and `next[i]` is the packet after `i` on its own route.
- Each chain is **already sorted** by time. Equal times can sit next to each other.
- We build **one chain** by repeatedly taking the **front** packet of A or of B.
- On equal times, **route A goes first**. This decides the output.
- We compare **times** (the value inside a node) but print **packet numbers** (which node it is). This is important.
- One route can be **empty** (`0`).

Before any logic, let's write the shape of the function we will fill in:

```cpp
int mergeRoutes(const vector<int>& tm, vector<int>& nxt, int a, int b) {
    // a and b walk along the two routes
    // tail is the last packet of the new route
    // link the earlier front behind tail, again and again
    // hang the leftover route behind tail
    // return the first packet of the new route
}
```

We don't know every line yet. But we know what goes in (times, links, two first packets) and what comes out (the first packet of the merged chain). Every link we need already exists in `nxt`; we only change where some of them point.

### Questions about the input

- Can a route be empty? **Yes**, one of them. Not both.
- Is each route sorted? **Yes**, non-decreasing: a time can repeat.
- Can a time on A equal a time on B? **Yes.** That is where the tie rule matters.
- Are packet numbers in time order? **No.** Packet 4 can be earlier than packet 1.
- How many packets? **Up to `5 · 10^4`** in total.

### Questions about the output

- What do we print? **All `n` packet numbers**, in the new route's order.
- Can two outputs be correct? **No.** The tie rule fixes the order of every pair.
- Is anything ever dropped? **No.** Every packet ends up on the new route exactly once.

> **Note:** "Compare times, print numbers" is the value-versus-identity idea from the lesson. A node has an identity (here its number, in C++ its address) and a value (here its time). Mixing them up gives a program that runs and prints `n` numbers, just in the wrong order.

### Choosing what to store

The input is an **array pool**: packet `i` is node `i`, `tm[i]` is its value, `nxt[i]` is its `next`, and `0` is `null`. We need three moving pointers:

- `a`: the first packet of route A that is not on the new route yet;
- `b`: the same for route B;
- `tail`: the last packet of the new route so far.

And one helper: a **dummy** packet in front of the new route, so that "link behind `tail`" also works for the very first packet. In the pool it is a spare index, `n + 1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. Each packet is written as number(time).

```text
A: 2(50)          B: 1(50)          ->  2 1
```

**Why this example?** It is the smallest case with a tie. Route A's packet goes first, even though its number is bigger. It catches both "`<` instead of `<=`" and "compare numbers".

```text
A: 5(10)          B: 1(20) 2(30) 3(40) 4(50)   ->  5 1 2 3 4
```

**Why this example?** Route A is used up after one step, and **all** of route B is left over. The code must hang that leftover behind tail.

```text
A: 4(10) 1(25) 6(25) 7(40)    B: 2(15) 5(25) 3(50)   ->  4 2 1 6 5 7 3
```

**Why this example?** It is the first sample. It has turns from both routes, a three-way tie at 25, and a leftover from route B at the end. We will use it for the hand run.

Some observations:

- The earliest packet of all is **one of the two fronts**, because each route is sorted: nothing behind a front is earlier than that front.
- After that packet leaves its route, the same question repeats with one route shorter.
- Every step looks at two times and changes one link: `O(1)`.
- When one route is empty, the other is already a sorted chain. **One link** attaches all of it. With arrays you would copy the rest one by one; with a chain you do not.

### Brute force

The most direct idea: forget the links for a moment. Walk both routes into one list of `(time, route, place, packet)` and sort it.

```python
items = []
for route, head in ((0, a), (1, b)):
    cur, place = head, 0
    while cur != 0:
        items.append((tm[cur], route, place, cur))
        cur = nxt[cur]
        place += 1
items.sort()
```

Route A has code 0 and route B has code 1, so on equal times A sorts first. The place keeps each route's own order. It is correct, and it makes a good **checker**. But it costs `O(n log n)`, it ignores that the routes are already sorted, and it builds a new list instead of relinking the packets we were given.

Here is a complexity check. Can we do better?

- `O(n)`: one step per packet, `O(1)` work each. We must print `n` numbers, so this is the best possible.
- The observation above gives the step: compare two fronts, take the earlier one. No searching.

So `O(n)` with `O(1)` extra space is the target.

### Optimal

Let's take one packet by hand with boxes and arrows. The new route so far is `dummy -> 4`, so `tail = 4`. Fronts: `a = 1` (time 25), `b = 2` (time 15). B is earlier, so packet 2 joins.

```text
before:  dummy -> [4] = tail          b -> [2] -> [5] -> [3] -> 0
after:   dummy -> [4] -> [2] = tail   b -> [5] -> [3] -> 0
```

Three things happened, in this order:

1. `nxt[tail] = b`: packet 4 now points to packet 2.
2. `tail = b`: the new route's last packet is 2.
3. `b = nxt[b]`: B's front moves to packet 5.

Is the order safe? Line 3 reads `nxt[2]`. Lines 1 and 2 did not write `nxt[2]`: line 1 wrote `nxt[4]`. So `nxt[2]` still holds 5, the old link inside route B. The **next** round will overwrite `nxt[2]`, when something is linked behind packet 2, but by then we have already moved `b` past it. This is the "read before you overwrite" rule again, and here it is satisfied by the order of the three lines.

What if we wrote `b = nxt[b]` first? Then `b` would be 5 when we link, and packet 2 would be skipped and lost. So keep the order: **link, move tail, move front**.

```python
def merge_routes(tm, nxt, a, b):
    dummy = len(nxt) - 1
    tail = dummy
    while a != 0 and b != 0:
        if tm[a] <= tm[b]:
            nxt[tail] = a
            tail = a
            a = nxt[a]
        else:
            nxt[tail] = b
            tail = b
            b = nxt[b]
    nxt[tail] = a if a != 0 else b
    return nxt[dummy]
```

Let's run the first sample by hand. Route A: `4(10) 1(25) 6(25) 7(40)`. Route B: `2(15) 5(25) 3(50)`. The dummy is index 8.

```text
a  b  tm[a]  tm[b]  take  new route
4  2  10     15     A 4   4
1  2  25     15     B 2   4 2
1  5  25     25     A 1   4 2 1
6  5  25     25     A 6   4 2 1 6
7  5  40     25     B 5   4 2 1 6 5
7  3  40     50     A 7   4 2 1 6 5 7
0  3  -      -      rest  4 2 1 6 5 7 3
```

The last row is the leftover: `a` is 0, so `nxt[7] = 3`. Packet 3 was route B's last packet, so its `nxt` is already 0, and the new route ends correctly. The function returns `nxt[8] = 4`, and the walk prints `4 2 1 6 5 7 3`. It matches.

Rows 3 and 4 are the tie rule: `25 <= 25` sends packet 1 and then packet 6 before packet 5. The `=` in `<=` is the whole rule.

The second sample is quick: A `3(30) 1(35)`, B `2(5) 4(30)`. Take B 2 (5 is earlier). Then `30 <= 30`: take A 3, because the tie goes to route A, whatever the numbers are. Then `35` against `30`: take B 4. Now B is empty and one link hangs packet 1. Output `2 3 4 1`.

One more run, where route B runs out first. A is `4(20) 1(70) 2(80)` and B is `3(10)`.

```text
a  b  tm[a]  tm[b]  take  new route
4  3  20     10     B 3   3
4  0  -      -      rest  3 4 1 2
```

After one round `b` is 0, so `nxt[3] = 4` hangs all of route A at once: packets 4, 1 and 2 come along because their own links are untouched. Notice that here `tail` is packet 3 from route B and the leftover is route A, so a program that forgets the leftover line prints only `3`. When the leftover is on `tail`'s own route, the same program would print the right answer by luck. Keep both cases in your tests.

> **Note:** The leftover takes **one** assignment, no loop. That is the big difference from merging arrays. A chain that is already sorted can be attached by its first node, and everything behind it comes along.

Why is this always right? Before every round: the chain from the dummy to `tail` holds the earliest packets so far in the right order, and `a` and `b` are the fronts of what is left. The earlier front is the earliest of everything that is left (each route is sorted), and on a tie route A's front is the one the rule wants. Linking it behind `tail` keeps the sentence true. When one route is empty, everything left is the other route, already in order, so one link finishes the job.

Now three wrong turns worth seeing.

**Wrong turn 1: `<` instead of `<=`.** On the first sample, at `25` against `25`, the test `25 < 25` is false, so packet 5 from route B goes before 1 and 6. The times on the new route are still sorted, so it looks right, but the numbers are wrong. **Lesson: when ties have a rule, `<` or `<=` is a decision. Make it on purpose.**

**Wrong turn 2: no line for the leftover.** This bug is sneaky because it sometimes passes. After the loop, `tail` still has its old link from its own route. If the leftover is on `tail`'s route, that old link happens to point to it, and the output is right. On the first sample, `tail` is packet 7 from route A and the leftover is packet 3 on route B; `nxt[7]` is still 0, and packet 3 vanishes. **Lesson: a bug that depends on which side ran out needs tests where each side runs out. Always write the leftover line.**

**Wrong turn 3: comparing numbers.** `if (a <= b)` compares the packets' **numbers**: which node it is. The problem needs `tm[a] <= tm[b]`: what the node holds. With real nodes this is the same mistake as comparing two pointers (addresses) instead of `p->val` and `q->val`. On the second sample it takes packet 2 first by luck, then compares 3 with 4 and takes 3, then 1 with 4 and takes 1 (time 35) before 4 (time 30). **Lesson: identity and value are different things. The value lives inside the node.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is there a spare slot for the dummy, and does `tail` start there? Yes.
- Is the comparison `tm[a] <= tm[b]`, on times, with `=`? Yes.
- In each branch: link, move tail, move front, in that order? Yes.
- After the loop, is the leftover linked with one assignment? Yes.
- Do we return `nxt[dummy]`? Yes. Returning `tail` would start the walk at the end of the new route.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each frame is one packet joining the new route from route A or route B, and then the single link that joins the leftover.

[[visual:milk-dry-run]]

### What is the time complexity?

Each round of the loop moves `a` or `b` one packet forward, so there are at most `n` rounds, each `O(1)`. The leftover is one step. The final walk prints `n` packets. The time complexity is `O(n)`.

### What is the space complexity?

Apart from the input arrays we keep `a`, `b`, `tail` and one dummy slot: `O(1)` extra space. No packet is copied. That is the point of relinking.

### Interesting observations

- Every link on the new route is either an old link or one written by `nxt[tail] = …`. We write at most `n + 1` links.
- The merge never moves a packet. It only changes which packet each `next` points to.
- When one route is much shorter, the loop ends early and the long rest comes for free. In the example `A: 5(10)`, the loop runs once and the four packets of B cost one link.
- This is exactly the merge inside merge sort for linked lists. Merge sort on a list needs no extra array, because the merge relinks instead of copying.
- If both route heads were real pointers, the dummy would be a `Node dummy;` on the stack and `tail` would start as `&dummy`. The dummy lives only during the merge; we return `dummy.next`.
- The merge is **stable**: packets with equal times keep the order "all of A's, in A's order, then all of B's, in B's order". That comes from two facts together: `<=` gives ties to A, and each route is walked front to back, never reordered.

### Common mistakes

- `<` instead of `<=`: route B wins ties.
- Forgetting the leftover line; it passes only when the leftover is on `tail`'s own route.
- Comparing packet numbers instead of times.
- Moving the front before linking, which skips a packet.
- Returning `tail` or the old `a` instead of `nxt[dummy]`.
- Not handling an empty route: with the dummy and the loop condition, nothing special is needed, but code without a dummy often crashes here.

### Testing against the brute force

The sort-based brute force is a good partner for a stress test. Use small routes with times from only three values, so ties across routes are common, and include tests where A runs out first and tests where B runs out first. Use shuffled packet numbers, so that "compare numbers" and "compare times" give different answers. That generator catches all three wrong turns within a few runs.

### Edge cases our tests check

One packet with the other route empty (both ways), one packet each with a tie, all of B before all of A, four equal times, an early packet on A and then all of B left over, routes that take turns, B used up first so A is left over, ties where route A has the bigger numbers, and full-size tests with `5 · 10^4` packets, including one route empty.

### Interview follow-ups

- "Merge `k` sorted routes." Merge them in pairs, like a tournament, or keep the `k` fronts in a heap. Both relink the same way.
- "Do it recursively." `merge(a, b)`: if one is empty return the other; if `tm[a] <= tm[b]`, set `nxt[a] = merge(nxt[a], b)` and return `a`; else the same for `b`. Neat, but the depth is `n`, too deep for `5 · 10^4` in some languages.
- "Remove duplicates by time while merging." When the chosen front has the same time as `tail`, move that front on without linking it.
- "Merge in descending order of time instead." Flip the comparison to `tm[a] >= tm[b]`, and keep the `=` if route A should still win ties. Nothing else changes, as long as both routes come sorted the same way.

**Reflection: merging sorted chains is comparing two fronts and moving arrows, not copying values: link behind `tail`, move `tail`, move the front, and one last link carries the whole leftover.**
