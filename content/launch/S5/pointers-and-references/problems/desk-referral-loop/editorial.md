## Problem

**`n` desks each send you to one desk `next[i]`, or stamp the form (`next[i] = 0`). Start at desk `s` and follow the links. Print the first desk you reach for the second time, or `-1` if you get a stamp first.**

```text
Input                 Output
2                     5
6 2                   -1
3 5 6 0 3 5
3 1
3 1 0
```

Visit 1 goes `2 → 5 → 3 → 6 → 5`. Desk 5 is the first desk reached twice. Visit 2 goes `1 → 3`, and desk 3 stamps the form, so the answer is `-1`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the key question is "which desk counts as the answer: the one I reach twice, or the one that sends me back?" They are different desks, and only one is right.

Let's break the statement into its **key parts**:

- Each desk has **one** outgoing link, `next[i]`. Following links from `s` gives one path, like walking a chain.
- The path ends in one of **two ways**: it reaches `0` (a stamp), or it reaches a desk it has **already seen**.
- The answer is the **repeated desk itself**, the first one reached twice. This is important.
- Many desks can point to the same desk, and a desk can point to **itself**.
- There are many visits in one input. Each visit is **separate**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int firstRepeat(const vector<int>& nxt, int s) {
    // walk from s
    // remember every desk we reach
    // stop at 0 (return -1) or at a desk we remember (return it)
}
```

We don't know every line yet. But we know what goes in (the links and the start) and what comes out (a desk number or `-1`). Nothing in the links changes: this time we only read the arrows.

### Questions about the input

- Can a visit have one desk? **Yes.** It either stamps the form or points to itself.
- Can `s` itself stamp the form? **Yes.** Then the answer is `-1` at once.
- Can a desk point to itself? **Yes.** Then that desk repeats right after we reach it.
- Can many desks point to one desk? **Yes.** But from one start we follow only one path, so that does not matter much.
- Does every desk lie on the path? **No.** Many desks are never reached from `s`.
- How big? **Up to `10^4` visits, `10^5` desks in total.**

### Questions about the output

- What do we print? **One number per visit**: a desk number, or `-1`.
- Can the answer be `s`? **Yes**, when the loop passes through the start, as in the second sample.
- Can there be two answers? **No.** "The first desk reached twice" is one exact desk.

> **Note:** These questions look small, but one different answer changes the solution. If the answer were "the desk that sends you back", you would stop one step earlier. Read the output sentence twice.

### Choosing what to store

The links are given as an array, the **array pool** from the lesson: desk `i` is node `i`, `next[i]` is its arrow, `0` is `null`. With real nodes, each desk would be a node with one `next` pointer.

To know whether we have been at a desk before, we need memory of the past. The simplest memory is a **boolean array** `seen[1 … n]`, all `false` at the start. Desk numbers are small (`1 … n`), so "have I seen desk `c`?" is one array lookup.

If you build real nodes, each desk is a `Node` with one `next` pointer, and the desk number becomes just a label inside the node. Then "have I seen this node?" cannot be an array lookup by number unless you also keep the number in the node. That is one more reason the array pool is popular in contests: the index **is** the identity of the node, so a plain array can remember anything about it.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
next: 1->1               start 1   ->  1
```

**Why this example?** It is the smallest loop: one desk that points to itself. We reach desk 1, then desk 1 again. The answer is the start.

```text
next: 1->2 2->3 3->0     start 1   ->  -1
```

**Why this example?** It is a plain chain that ends at a stamp. No desk repeats, so the answer is `-1`. This is the case where the walk stops at `null`.

```text
next: 4->2 2->3 3->1 1->2    start 4   ->  2
```

**Why this example?** Follow it slowly: `4 → 2 → 3 → 1 → 2`. The start, desk 4, is **outside** the loop `2 → 3 → 1 → 2`. The path walks one desk of "tail" and then falls into the loop. The first desk reached twice is 2, where the tail meets the loop. Desk 4 never repeats.

That last shape is the one to remember. Draw the path and it looks like the Greek letter rho, `ρ`: a stem, then a circle. Every path in this problem is one of three shapes:

- a **chain** that ends at `0` (answer `-1`);
- a **circle** through the start (answer `s`);
- a **rho**: a stem from `s`, then a circle that does not contain `s` (answer: the desk where the stem meets the circle).

We will use the first sample for the hand run. Visit 1 is a rho with a stem of one desk, and visit 2 is a chain, so it shows both endings.

Some observations:

- Each desk has one outgoing link, so once the path reaches a desk for the second time, it will repeat the same desks forever. The first repeated desk is where the circle starts.
- The path has at most `n` different desks. So after at most `n + 1` steps, either we reached `0` or some desk repeated. The walk always ends.
- Every step before the repeat reaches a **new** desk. So the walk costs at most `n` steps, if checking "have I seen this desk?" is `O(1)`.

### Brute force

The most direct idea: keep the path as a list, and before each step, search the list.

```python
path = []
cur = s
while cur != 0:
    if cur in path:
        return cur
    path.append(cur)
    cur = nxt[cur]
return -1
```

It is correct, and it is a good **checker**. But `cur in path` walks the whole list. On a path of `10^5` desks, the searches cost `1 + 2 + … + 10^5`, about `5 · 10^9` steps: `O(n^2)`.

Here is a complexity check. Can we do better?

- `O(n)` means `O(1)` per step. The question "is `cur` in the path?" must become one lookup instead of a search.
- Desk numbers are small integers, so an array indexed by desk number answers it in `O(1)`. That is the whole trick.

So `O(n)` per visit is the target.

### Optimal

Replace the list search with a `seen` array:

```python
def first_repeat(nxt, s):
    n = len(nxt) - 1
    seen = [False] * (n + 1)
    cur = s
    while cur != 0:
        if seen[cur]:
            return cur
        seen[cur] = True
        cur = nxt[cur]
    return -1
```

Read the loop body in order: **check, then mark, then move**. The check must come before the mark; if you mark first, every desk looks "already seen" the moment you check it.

Let's run visit 1 of the first sample by hand. `next[1..6] = 3 5 6 0 3 5`, `s = 2`.

```text
step  cur  seen[cur]?  action                 next desk
1     2    no          mark 2                 nxt[2] = 5
2     5    no          mark 5                 nxt[5] = 3
3     3    no          mark 3                 nxt[3] = 6
4     6    no          mark 6                 nxt[6] = 5
5     5    yes         return 5               -
```

The path is `2 → 5 → 3 → 6 → 5`. The stem is desk 2, and the circle is `5 → 3 → 6 → 5`. We return 5, the desk where the stem meets the circle. Desk 1 points to 3 as well, but we never reach desk 1, so it does not matter.

Now visit 2. `next[1..3] = 3 1 0`, `s = 1`, and a **fresh** `seen` array.

```text
step  cur  seen[cur]?  action                 next desk
1     1    no          mark 1                 nxt[1] = 3
2     3    no          mark 3                 nxt[3] = 0
3     0    -           loop ends, return -1   -
```

Desk 3 stamps the form, so the loop stops at `0` and we return `-1`. The output `5` and `-1` matches.

One more run, the second visit of the second sample, where the circle passes through the start. `next[1..4] = 3 2 4 1`, `s = 3`.

```text
step  cur  seen[cur]?  action                 next desk
1     3    no          mark 3                 nxt[3] = 4
2     4    no          mark 4                 nxt[4] = 1
3     1    no          mark 1                 nxt[1] = 3
4     3    yes         return 3               -
```

Here the stem is empty: the start is already on the circle `3 → 4 → 1 → 3`, so the first desk reached twice is the start itself. Desk 2 points to itself, but the path never goes there, so its self-loop does not matter.

Two cases from the second sample, quickly. Desk 1 pointing to itself: mark 1, move to 1, it is seen, return 1. And `s = 2` with `next[2] = 0`: mark 2, move to 0, return `-1`. Neither needs a special case.

> **Note:** "A fresh `seen` array" matters. Making a new array of size `n + 1` for each visit costs `O(n)`, and the sum of `n` is at most `10^5`, so all visits together cost `O(10^5)`. What you must **not** do is make one array of size `10^5` and forget to clear it, or clear all `10^5` places for each of `10^4` visits, which is `10^9` steps.

Why is the first marked desk we meet exactly the answer? Every desk we mark is a desk we reached once. The moment `seen[cur]` is true, we are reaching `cur` for the second time, and no earlier desk was reached twice, or we would have stopped there. So `cur` is the first desk reached twice. And if no desk repeats, the path is a chain, so it must reach `0`.

Now three wrong turns worth seeing.

**Wrong turn 1: stopping one desk early.** Some people check the link instead of the desk: "if `seen[nxt[cur]]`, return `cur`". On visit 1 that returns 6, the desk whose slip sends you back, not 5, the desk you reach twice. **Lesson: decide exactly which node the question names before you code. "The node that points back" and "the node pointed back to" are neighbours, and they are never the same node unless the loop has one desk.**

**Wrong turn 2: one `seen` array for all visits, never cleared.** In C++ it is tempting to write `bool seen[100005];` at global scope. The first visit works. In the second visit of sample 1, desk 3 is still marked from visit 1: visit 2 walks `1 → 3`, finds desk 3 "seen", and returns 3 instead of `-1`. **Lesson: state that lives across test cases must be reset between them. Global arrays are the usual place where this bug hides.**

**Wrong turn 3: "a loop always comes back to the start".** A program that walks at most `n` steps and only watches for `s` handles the chain and the circle, but on a rho it never sees `s` again and prints `-1`. On visit 1 it prints `-1` instead of 5. **Lesson: draw the rho. A path can loop without ever coming back to where it started.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the loop condition `cur != 0`, so the stamp ends the walk? Yes.
- Inside the loop: check `seen[cur]`, then mark, then move? Yes.
- Do we return `cur` itself, not the desk we came from? Yes.
- Is `seen` new for every visit, sized `n + 1`? Yes.
- Do we read all `n` links of a visit, even if the walk stops early? Yes. Otherwise the next visit would start reading in the wrong place.

The C version frees its `seen` array before returning. JavaScript uses a `Uint8Array`, which starts filled with zeros.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each frame is one desk reached, either new (marked), already seen (the answer), or the stamp.

[[visual:desk-loop-dry-run]]

### What is the time complexity?

Each step either marks a new desk or ends the walk. There are at most `n` desks to mark, so one visit takes at most `n + 1` steps, plus `O(n)` to read its links and make its `seen` array. The time complexity is `O(n)` per visit and `O(sum of n)`, at most `10^5`, for the whole input.

### What is the space complexity?

The `seen` array has `n + 1` places, so `O(n)` extra space per visit. In the next chapter, Floyd's **fast and slow pointers** find the same desk with `O(1)` extra space: two pointers walk the path at different speeds, meet inside the circle, and a second walk finds the entry. For this problem the `seen` array is simpler, and it is just as fast.

### Interesting observations

- The answer depends only on the desks on the path. Desks that are never reached can point anywhere, even to `0`, and change nothing.
- The **stem length** plus the **circle length** is the number of different desks on the path. In visit 1 the stem has 1 desk and the circle has 3, and we marked 4 desks.
- A self-loop is a circle of length 1. The second sample's first visit is a rho with an empty stem and a circle of one desk.
- The same idea works with real nodes, but then the "number" of a node is its address. You would keep a hash set of visited pointers (`unordered_set<Node*>` in C++, `HashSet<Node>` in Java, which uses identity for a class without `equals`). With the array pool, the index is the address, and a plain array is enough.

- The walk can never be longer than `n + 1` steps. This is the pigeonhole idea: there are only `n` different desks, so among `n + 1` reached desks two must be the same. That bound is why we never need a step counter.

### Common mistakes

- Marking before checking, so the start desk looks "already seen" at once.
- Returning the desk that points back instead of the repeated desk.
- Not clearing `seen` between visits.
- Clearing a huge array for every visit: correct but too slow with `10^4` visits.
- Walking a fixed number of steps and guessing.
- Stopping the input reading early and losing track of where the next visit starts.

### Testing against the brute force

The list-search brute force is a fine partner for a stress test on small visits. The generator matters more than the comparison: it should build each of the three shapes on purpose (a chain to `0`, a circle through `s`, a rho with a stem), and put many small visits into one input. The rho catches "only back to the start", the many visits catch the global `seen` array, and every circle catches "stopping one desk early".

### Edge cases our tests check

One desk with the stamp, one desk pointing to itself, two desks pointing to each other, a long stem into a self-loop, a circle starting at the second desk, a start outside a circle of three, a stamp after one step, the same desks entered from each desk of one circle, `10^4` tiny visits in one input, and single visits of `10^5` desks.

### Interview follow-ups

- "Now use `O(1)` extra memory." Floyd's tortoise and hare: next chapter.
- "Also print the length of the loop." After finding the entry desk `e`, walk from `nxt[e]` until you are back at `e` and count the steps.
- "Answer `q` different start desks on the same desks, fast." Then `seen` per query is too slow; you would label each desk once with the loop it falls into. That is a functional-graph problem you will meet much later.

- "Return the whole path, stem and circle, as two lists." Walk once more from `s`: every desk before the answer desk is the stem, and from the answer desk until it comes back is the circle.

**Reflection: following `next` links either reaches `null` or falls into a loop, and a `seen` array, checked before marking and fresh for each test, turns "have I been here?" into one lookup.**
