## Problem

**A string of `n` bulbs is given as a chain: `h` is the bulb next to the plug and `next[i]` is the bulb after bulb `i` (`0` = none). Remove every bulb whose colour is `v` by relinking the wire, and print the bulbs that are left from the plug, or `EMPTY`.**

```text
Input                 Output
1                     1 2
7 3 2
5 8 2 2 2 2 2
7 5 6 2 0 1 4
```

The string is `3 6 1 7 4 2 5`, and the colours along it are `2 2 5 2 2 8 2`. Colour 2 is fused. Bulbs 3 and 6 at the plug go, bulbs 7 and 4 in the middle go, and bulb 5 at the end goes. Bulbs 1 and 2 are left.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two questions matter most: "Can the first bulb be removed?" and "Can every bulb be removed?" Both answers are yes, and each one breaks a common first attempt.

Let's break the statement into its **key parts**:

- Each string is a **chain of links**: `h` is the first bulb, `next[i]` is the bulb after bulb `i`.
- We remove **every** bulb of colour `v`, not just the first one. Fused bulbs can sit **next to each other**.
- Removing a bulb means the bulb **before** it must now link to the bulb **after** it. The other bulbs keep their order.
- The **first bulb can change**. If the plug bulb is fused, the next good bulb becomes the first.
- If nothing is left we print the word **`EMPTY`**. This is important.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int removeAll(const vector<int>& col, vector<int>& nxt, int head, int v) {
    // walk the chain; unlink every bulb with col == v
    // return the first bulb that is left, or 0
}
```

We don't know every line yet. But we know what goes in (colours, links, the first bulb, the fused colour) and what comes out (the new first bulb, which may be `0`). The links change inside `nxt`.

### Questions about the input

- Can a string have just one bulb? **Yes.** `n ≥ 1`.
- Are the bulbs in order `1, 2, 3, …` along the wire? **No.** The chain decides the order.
- Can the bulb next to the plug be fused? **Yes.**
- Can two or more fused bulbs be next to each other? **Yes.**
- Can every bulb be fused? **Yes.** Then the answer is `EMPTY`.
- Can no bulb be fused? **Yes.** Then the string does not change.
- How big? **Up to `10^4` strings, with at most `5 · 10^4` bulbs in total.**

### Questions about the output

- What do we print for a string? **Bulb numbers**, not colours, in wire order.
- What if nothing is left? **`EMPTY`.**
- Can two outputs be correct? **No.** The bulbs that are left keep their order, so there is only one answer.

> **Note:** These questions look small, but each "yes" above is a test case. A program written while thinking "the first bulb is surely fine" fails the moment the plug bulb is fused.

### Choosing what to store

The input gives us the links as arrays, which is the **array pool** from the lesson: bulb `i` is node `i`, `col[i]` is its value and `nxt[i]` is its `next`. `0` plays `nullptr`.

We will also want one extra node, a **dummy**, in front of the first bulb. In the array pool that costs nothing: we make the arrays one place longer and use index `n + 1` as the dummy. With real nodes, the dummy is a `Node` you create on the stack or with `new`, whose value does not matter.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write each string in wire order, with the colour in brackets, and `v = 7`.

```text
1(3) -> 2(7) -> 3(4)              ->  1 3
```

**Why this example?** It is the simplest real removal: one fused bulb in the middle. Bulb 1 must now link to bulb 3.

```text
1(7) -> 2(7) -> 3(1) -> 4(2)      ->  3 4
```

**Why this example?** The first two bulbs are fused. The first bulb changes twice: from 1 to 2, and from 2 to 3. Any idea that "removes the head once" fails here.

```text
1(7) -> 2(7) -> 3(7)              ->  EMPTY
```

**Why this example?** Everything goes. After the last removal there is no first bulb at all, and the code must not touch a bulb that does not exist.

We will use the first sample for the hand run. It has two fused bulbs at the plug, two fused bulbs together in the middle, a fused bulb at the end and two good bulbs, so it covers every case at once.

Some observations:

- To cut out a bulb we change the link of the bulb **in front of it**. A bulb cannot cut itself out: it does not know who points to it.
- So we should walk with a pointer to the bulb **before** the one we are checking. Call it `prev`; the bulb being checked is `nxt[prev]`.
- The very first bulb has no bulb in front of it. That is the only reason the plug end is special.
- Every bulb is checked once, and a removal is one link change, so `O(n)` per string is the target.

### Brute force

The most direct idea does not relink anything. Walk the string from the plug and copy every good bulb into a new list.

```python
keep = []
cur = head
while cur != 0:
    if col[cur] != v:
        keep.append(cur)
    cur = nxt[cur]
print(" ".join(map(str, keep)) if keep else "EMPTY")
```

It is correct, simple and `O(n)`. It is the **checker** we use for small tests. But it is not what the electrician does: it builds a second string instead of fixing the first. In a real list program you are usually asked to change the list itself, with `O(1)` extra memory, because other code still holds the head.

There is also a slower "natural" idea: find the first fused bulb, remove it, then **start again from the plug**. It is correct too, but each restart walks over all the good bulbs again, so a long string with fused bulbs near the end costs `O(n^2)`. The fix for both problems is the same: never restart, and never copy. Walk once, and relink as you go.

### Optimal

Let's first remove one bulb in the middle with boxes and arrows. `v = 7`, and bulb 2 is fused.

```text
before:   head -> [1|3] -> [2|7] -> [3|4] -> 0
after:    head -> [1|3] ----------> [3|4] -> 0
```

One link changed: `nxt[1]` was 2 and is now 3, which is `nxt[2]`. So with `prev = 1` and `cur = nxt[prev] = 2`, the removal is one line:

```python
nxt[prev] = nxt[cur]
```

Now the important part: **what does `prev` do after a removal?** Nothing. After the line above, `nxt[prev]` is bulb 3, which we have not checked yet. If we also moved `prev`, we would jump over bulb 3. So:

- if `cur` is fused: unlink it, and **stay**;
- if `cur` is good: **move** `prev` to `cur`.

That handles every bulb that has a bulb in front of it. For the first bulb, we invent one: the **dummy**. Before the loop, `nxt[dummy] = head` and `prev = dummy`. Now the plug bulb is just "the bulb after `prev`", like every other bulb. When the plug bulb is fused, the line `nxt[prev] = nxt[cur]` changes `nxt[dummy]`, which means the first bulb changes. At the end, the first bulb that is left is simply `nxt[dummy]`.

```python
def remove_all(col, nxt, head, v):
    dummy = len(nxt) - 1
    nxt[dummy] = head
    prev = dummy
    while nxt[prev] != 0:
        cur = nxt[prev]
        if col[cur] == v:
            nxt[prev] = nxt[cur]
        else:
            prev = cur
    return nxt[dummy]
```

Let's run the first sample by hand. Wire order `3 6 1 7 4 2 5`, colours along it `2 2 5 2 2 8 2`, `v = 2`, and the dummy is index 8. At the start `nxt[8] = 3` and `prev = 8`.

```text
prev  cur  col[cur]  action                   chain after (from dummy)
8     3    2         nxt[8] = nxt[3] = 6      6 1 7 4 2 5
8     6    2         nxt[8] = nxt[6] = 1      1 7 4 2 5
8     1    5         keep, prev = 1           1 7 4 2 5
1     7    2         nxt[1] = nxt[7] = 4      1 4 2 5
1     4    2         nxt[1] = nxt[4] = 2      1 2 5
1     2    8         keep, prev = 2           1 2 5
2     5    2         nxt[2] = nxt[5] = 0      1 2
2     -    -         nxt[2] = 0, stop         1 2
```

Seven bulbs, seven rows of work. The function returns `nxt[8] = 1`, and the walk from 1 prints `1 2`. It matches.

Look at rows 1 and 2: `prev` stays at the dummy for two removals in a row, and that is exactly how two fused bulbs at the plug both disappear. Rows 4 and 5 do the same in the middle. And row 7 removes the last bulb by copying its `0` into `nxt[2]`, so the end of the chain needs no special case.

Now the all-fused string from the second sample: bulbs `2 3 1`, all colour 4, `v = 4`.

```text
prev   cur  action
dummy  2    nxt[dummy] = 3
dummy  3    nxt[dummy] = 1
dummy  1    nxt[dummy] = 0
dummy  -    stop
```

The function returns `0`, and `main` prints `EMPTY`. The dummy never moved, and we never touched a bulb that does not exist.

> **Note:** The dummy node is a trick you will use in many list problems: removing, inserting at the front, merging, splitting. Whenever "the first node" needs its own `if`, ask whether a dummy in front of it would make that `if` disappear.

Why is this always right? Keep this sentence true before every round of the loop: **"the chain from the dummy up to `prev` holds exactly the good bulbs we have checked so far, in order, and `nxt[prev]` is the first bulb we have not checked."** At the start it is true: nothing is checked, `prev` is the dummy, and `nxt[prev]` is the plug bulb. A fused `cur` is unlinked, so it is not in the chain, and `nxt[prev]` becomes the next unchecked bulb: still true. A good `cur` joins the checked part, and `prev` moves onto it: still true. The loop stops when nothing is unchecked, so the chain from the dummy holds exactly the good bulbs, in order.

Now three wrong turns worth seeing.

**Wrong turn 1: start at the head.** Without a dummy, many people write `prev = head` and check `nxt[prev]` from there. The head itself is never checked. On the first sample bulb 3 survives, and so does bulb 6 behind it: the output starts `3 6 …`. **Lesson: when a step needs "the node before", the first node needs a node before it. Give it a dummy.**

**Wrong turn 2: move on after a removal.**

```cpp
if (col[cur] == v) nxt[prev] = nxt[cur];
prev = nxt[prev];   // always moves
```

After removing bulb 3, `prev` jumps to bulb 6 without checking it, so bulb 6 survives. In the middle, after removing bulb 7, `prev` jumps onto bulb 4, also fused. **Lesson: after a removal, the node behind `prev` is new and unchecked. Only move when you keep.**

**Wrong turn 3: forget that everything can go.** A Java version first strips the fused bulbs at the front with `while (head != null && head.col == v) head = head.next;` (good) and then runs `while (cur.next != null)` with `cur = head` (bad). On an all-fused string `head` is `null` and `cur.next` throws a `NullPointerException`. In C++ the same code with `nullptr` is undefined behaviour. **Lesson: every time you write `x.next` or `x->next`, ask "can `x` be null here?"**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the arrays one place longer, so the dummy has its own slot? Yes, size `n + 2`.
- Is `nxt[dummy] = head` set before the loop? Yes.
- After a removal, does `prev` stay? Yes. After a keep, does it move to `cur`? Yes.
- Do we return `nxt[dummy]`, not the old `head`? Yes.
- Do we print `EMPTY` when the answer is `0`? Yes.
- Are the arrays made fresh for every string, so one string cannot see another's links? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each frame is one bulb, either cut out (`prev` stays) or kept (`prev` moves).

[[visual:bulbs-dry-run]]

### What is the time complexity?

Every round of the loop either unlinks a bulb or moves `prev` onto a bulb. Each bulb is unlinked at most once or passed at most once, so a string with `n` bulbs takes at most `n` rounds, plus one walk to print. The time complexity is `O(n)` per string, and `O(sum of n)`, at most `5 · 10^4`, for the whole input.

### What is the space complexity?

Apart from the input arrays we use one extra slot for the dummy and two variables, `prev` and `cur`. That is `O(1)` extra space. The brute force needed a second list of up to `n` bulbs.

### Interesting observations

- A removed bulb still has its old `nxt` value. Nothing points to it any more, so it does no harm. With real C++ nodes you would `delete` it here (after reading its `next`), or it becomes a small leak, exactly as the lesson warned.
- The dummy is never printed and never removed. Its value does not matter, which is why any spare index works.
- The order of the good bulbs never changes. Removing only ever shortens links; it never points backwards.
- The loop condition `nxt[prev] != 0` checks the bulb after `prev`, not `prev` itself. `prev` is never `0`: it starts at the dummy and only moves onto real, good bulbs. That is why no null check is needed inside.
- With real nodes the loop reads almost the same. The dummy is a plain `Node dummy;` whose `next` is the head, `prev` starts as `&dummy`, and the removal line becomes `prev->next = cur->next`. In Java, `dummy` is a `new Node(0, 0)` and the line is `prev.next = cur.next`. The array version and the pointer version are the same boxes and arrows, drawn in two ways.
- The answer for one string never depends on another string. But the arrays are made again for each string, and that is not just tidiness: a dummy slot left over from a bigger earlier string would point into old links.

### Common mistakes

- Starting with `prev = head`, so the first bulb is never checked.
- Moving `prev` after a removal, so the second of two fused neighbours survives.
- Returning the old `head` instead of `nxt[dummy]`.
- Reading `head.next` after everything was removed: a `NullPointerException` or a crash.
- Printing an empty line instead of `EMPTY`.
- Reusing arrays between strings without resetting the dummy.

### Testing against the brute force

The copy-into-a-list brute force is a perfect partner for a stress test. Generate small strings with only two or three colours, so fused bulbs often come in runs and often sit at the plug. Include strings where every bulb is fused and strings where none is. Run both programs and compare. The "move on after a removal" bug needs two fused bulbs **in a row**, and the "start at the head" bug needs a fused **plug** bulb; a generator with few colours makes both happen in almost every run.

### Edge cases our tests check

One bulb (fused and not fused), two fused bulbs at the plug, three fused bulbs in a row, fused bulbs at the end, fused and good bulbs taking turns, strings where everything is fused (`EMPTY`), strings where nothing is fused, `10^4` tiny strings in one input, and single strings of `5 · 10^4` bulbs.

### Interview follow-ups

- "Do it without a dummy." First strip the fused bulbs at the head with a `while`, then, if the head is not null, run the same loop from it. It works, but it is two loops and one more null check; the dummy is shorter and safer.
- "Do it recursively." `removeAll(head)` = if head is null return null; set `head.next = removeAll(head.next)`; return `head.next` if head is fused, else `head`. It is neat, but its depth is `n`, which is too deep for `5 · 10^4` bulbs in some languages.
- "Free the removed nodes in C++." Save `cur`, relink, then `delete cur`. Read `cur->next` before the `delete`, never after.

**Reflection: to remove from a chain you change the link of the node before, so walk one step behind with `prev`, stay after a removal, and put a dummy in front so the head is just another node.**
