## Problem

**A route is a chain: `h` is the first stop and `next[i]` is the stop after stop `i` (`0` = none). Stop `i` has `v[i]` dabbas. Reverse the whole chain by turning every arrow around, and print the dabbas in the new order.**

```text
Input                 Output
2                     7 4 3 1 7
5 2                   9
4 7 1 7 3
4 3 5 0 1
1 1
9
0
```

The first route is `2 → 3 → 5 → 1 → 4`. Those stops hold `7 1 3 4 7` dabbas. Backwards, the route is `4 → 1 → 5 → 3 → 2`, so we print `7 4 3 1 7`. The second route has one stop, and one stop backwards is the same stop: `9`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask first: "Do you want the values printed backwards, or the list itself reversed?" Here the statement is clear. The links must change. Printing backwards from a copy is only our checker.

Let's break the statement into its **key parts**:

- The route is a **chain of links**. It starts at `h` and goes `next` after `next` until `0`.
- The **stop numbers are only names**. Stop `1` can be anywhere in the route.
- Each stop holds a **value**, `v[i]`. Values can repeat, so a value does not name a stop.
- We must **reverse the chain itself**: after the function, following the links from the new head gives the evening order.
- The **head changes**. The old last stop becomes the first stop. The function must return it.
- There are **many routes** in one input, so the work for one route must be fast and clean.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int reverseRoute(vector<int>& nxt, int head) {
    // walk the route once
    // turn each arrow to point back
    // return the new first stop
}
```

What goes in: the links and the first stop. What comes out: the new first stop. The links themselves change inside `nxt`. The values `v` never move. A stop keeps its dabbas; only the order of the stops changes.

### Questions about the input

- Can a route have one stop? **Yes.** Then nothing changes.
- Is the route `1, 2, 3, …`? **Not always.** It is whatever the chain says.
- Can two stops have the same number of dabbas? **Yes.**
- How many stops in all? **At most `5 · 10^4` over all routes, in up to `10^4` routes.**
- How big is a value? **Up to `10^6`.** It fits in an `int`.

### Questions about the output

- How many numbers per line? **Exactly `n`**, one for each stop.
- What do we print, stop numbers or dabbas? **Dabbas**, `v[i]` of each stop.
- Can two outputs be right? **No.** The evening order is fixed.

> **Note:** Each answer above is a test we will write: one stop, a route that is not `1, 2, 3, …`, equal values, and many routes in one input. Write the tests while you read the statement.

### Choosing what to store

The input is an **array pool**. Stop `i` is node `i`. `nxt[i]` is its arrow, `v[i]` is its data, and `0` is `null`. With real nodes, each stop is a `Node` with a value and one `next` pointer, and the code is the same with `cur->next` in place of `nxt[cur]`.

We need three moving names. This is the loop from the lesson:

- `cur`: the stop whose arrow we turn now;
- `prev`: the stop just before `cur` in the morning order, which `cur` must now point to;
- `after`: the stop just after `cur` in the morning order, saved before the arrow turns.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
route 1, values 9                 ->  9
```

**Why this example?** One stop. The loop runs once, turns the only arrow to `0`, and returns the same stop. Our method must not need a special case here.

```text
route 1 -> 2 -> 3 -> 4, values 6 8 6 2   ->  2 6 8 6
```

**Why this example?** It is a straight route, the case most people picture. It also has the value `6` twice, so we cannot find a stop by its value. A wrong method that ignores the links and reads the stops from `n` down to `1` gets this one right by luck, so we must not stop testing here.

```text
route 2 -> 3 -> 5 -> 1 -> 4, values 7 1 3 4 7   ->  7 4 3 1 7
```

**Why this example?** This is the first route of sample 1. The stops are shuffled, so the stop numbers say nothing about the order. Reading the stops from `5` down to `1` would print `3 7 1 7 4`, which is wrong. We will use this route for the hand run.

Some observations:

- In the evening, if stop `b` came right after stop `a` in the morning, now `a` comes right after `b`. So the arrow `a → b` must become `b → a`. **Every** arrow turns.
- The morning's first stop has nobody before it. After the turn it is the last stop, so its arrow must point to `0`.
- The morning's last stop pointed to `0`. After the turn it is the first stop: the new head.
- Each arrow turns once, and each turn is `O(1)`. So one pass of `n` turns is enough.

### Brute force

The first idea most people have: copy the values into a list, then print the list from the end.

```python
order = []
cur = head
while cur != 0:
    order.append(v[cur])
    cur = nxt[cur]
print(*order[::-1])
```

It is correct and `O(n)`. We keep it as our **checker**. But it changes no link. The chain in memory is still the morning route. If some other code now walks the route from its head, it still sees the morning order. The task says "reverse the route", so the links themselves must change.

A second idea uses a **stack**: push every stop while walking, then pop them and link each popped stop to the next popped one. It does relink, and it is correct. But it stores all `n` stops, which is `O(n)` extra memory. The arrows already hold all the information we need, so we can do better.

A third idea, swapping **values** instead of links: swap `v` of the first and the last stop, then the second and the second-last, and so on. From outside, the printed values look reversed. But to find "the second-last stop" in a singly linked chain, you must walk from the head again, so each swap costs a walk, and the whole thing is `O(n^2)`. Also, the stops would no longer hold their own dabbas: stop `2` would now claim to have the dabbas of stop `4`. In real code a node is often held by other pointers, and those pointers would now see the wrong data.

Here is a complexity check. Can we do better than these?

- Every one of the `n` arrows must point the other way, so we cannot do fewer than `n` changes. `O(n)` time is the best possible.
- To turn the arrow of `cur`, we need the stop before it (to point to) and the stop after it (to go on to). If we keep both in variables, we need only `O(1)` extra memory.

### Optimal

Let's turn one arrow by hand. The route is `2 → 3 → 5 → 1 → 4`, and we have already turned the arrow of stop 2. Now `prev = 2` and `cur = 3`.

```text
before:  0 <- [2]    [3] -> [5] -> [1] -> [4] -> 0
               prev   cur
after:   0 <- [2] <- [3]    [5] -> [1] -> [4] -> 0
                      prev   cur
```

Four lines do it, in this order:

1. `after = nxt[cur]`: remember stop 5, because the next line destroys the only arrow to it.
2. `nxt[cur] = prev`: stop 3 now points back to stop 2.
3. `prev = cur`: stop 3 is now the end of the reversed part.
4. `cur = after`: move on to stop 5.

The order of the lines matters. If line 2 ran first, `nxt[3]` would already be 2, and `after = nxt[cur]` would read 2. We would walk backwards into the reversed part, and stops 5, 1 and 4 would be lost. This is the rule from the lesson: **read before you overwrite**.

Lines 3 and 4 also have an order. If we wrote `cur = after` first, then `prev = cur` would make `prev` equal to `after`, and the next round would point stop 5 at itself.

When `cur` becomes `0`, every arrow has turned. Then `prev` is the morning's last stop, which is now first. So we return `prev`.

```python
def reverse_route(nxt, head):
    prev = 0
    cur = head
    while cur != 0:
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    return prev
```

Let's run the first route of sample 1 by hand. `next[1..5] = 4 3 5 0 1`, `head = 2`, so the morning route is `2 3 5 1 4`.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur
1      2    3                 nxt[2] = 0       2     3
2      3    5                 nxt[3] = 2       3     5
3      5    1                 nxt[5] = 3       5     1
4      1    4                 nxt[1] = 5       1     4
5      4    0                 nxt[4] = 1       4     0
```

The loop stops because `cur = 0`. We return `prev = 4`. Now walk from 4: `4 → nxt[4] = 1 → nxt[1] = 5 → nxt[5] = 3 → nxt[3] = 2 → nxt[2] = 0`. The stops are `4 1 5 3 2`, and their dabbas are `v[4] = 7`, `v[1] = 4`, `v[5] = 3`, `v[3] = 1`, `v[2] = 7`. We print `7 4 3 1 7`. It matches.

The second route has one stop: `head = 1`, `next[1] = 0`.

```text
round  cur  after  turn            prev  cur
1      1    0      nxt[1] = 0      1     0
```

One round, `nxt[1]` stays `0`, and we return 1. We print `9`. No special case was needed.

Let's also run the second route of sample 2, the straight route `1 → 2 → 3 → 4` with values `6 8 6 2`.

```text
round  cur  after  turn            prev  cur
1      1    2      nxt[1] = 0      1     2
2      2    3      nxt[2] = 1      2     3
3      3    4      nxt[3] = 2      3     4
4      4    0      nxt[4] = 3      4     0
```

The new head is 4. The walk gives `4 3 2 1`, so we print `2 6 8 6`.

> **Note:** The function never looks at `v`. It only changes arrows. The values travel with their stops for free. This is why relinking is safe for any data a node may hold.

Why is the loop always right? Before each round, this sentence is true: **`prev` is the head of the already reversed part (all stops before `cur` in the morning order, now pointing backwards, ending at `0`), and `cur` is the head of the untouched part (the rest of the morning route).** At the start, the reversed part is empty (`prev = 0`) and the untouched part is the whole route (`cur = head`). One round moves exactly one stop, `cur`, from the front of the untouched part to the front of the reversed part. When the untouched part is empty (`cur = 0`), the reversed part holds every stop, and `prev` is its head.

Now some wrong turns worth seeing.

**Wrong turn 1: flipping before saving.** A learner writes `nxt[cur] = prev; prev = cur; cur = nxt[cur];`. On the first round `nxt[cur]` is already `0`, so `cur` becomes `0` and the loop ends. The function returns the old head, which now points to `0`, so only one stop is printed. On sample 1 that prints `7` instead of `7 4 3 1 7`. **Lesson: save `after` before you touch the arrow.**

**Wrong turn 2: returning the old head.** The loop is right, but the function returns `head`. The old head is now the last stop, and it points to `0`. Only one value is printed. It passes when a route has one stop, so tests with longer routes are needed. **Lesson: after a reversal, the head is the last node you touched, `prev`.**

**Wrong turn 3: ignoring the links.** A learner sees stops numbered `1` to `n` and prints `v[n], v[n-1], …, v[1]`. It passes the second route of sample 2, which happens to be straight. It fails sample 1 and the first route of sample 2. **Lesson: in a chain, the order is in the links, never in the numbering.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `prev` start at `0` and `cur` at `head`? Yes.
- Does each round save `after` before turning the arrow? Yes.
- Does `prev` move before `cur`? Yes.
- Does the loop stop when `cur` is `0`, and not one step early? Yes.
- Do we return `prev`, and does `main` use the returned head? Yes.
- Does `main` print `v` of each stop, not the stop number? Yes.

[[code-tabs]]

Notice how short the function is. The real work was in thinking about the order of the four lines.

## Testing / Reflection

Let's watch the code on the first sample. Each frame is one arrow turned around; the last frame of each route shows the new head that the function returns.

[[visual:dabba-dry-run]]

### What is the time complexity?

The loop runs once for each stop, and each round is four `O(1)` lines. So reversing a route of `n` stops is `O(n)`. Reading the input and printing the answer also walk all `n` stops once. So the time complexity is `O(n)` per route, and `O(sum of n)`, at most `5 · 10^4`, for the whole input.

### What is the space complexity?

Three variables, `prev`, `cur` and `after`: `O(1)` extra space. The input arrays themselves take `O(n)`, but we add nothing to them. The brute force and the stack idea both needed an extra list of `n` items.

### Interesting observations

- Reversing twice gives back the morning route. If you call `reverseRoute` on the evening head, you get the morning head back. This is how the palindrome trick later in this chapter restores the list after a check.
- The loop never needs `n`. It stops when it meets `0`. So the same function works on a chain whose length you do not know.
- At every moment the chain is in two pieces: the reversed part from `prev` and the untouched part from `cur`. No stop is ever lost, because `after` holds the untouched part during the one line where `cur` is cut off from it.
- With real pointers the loop reads `after = cur->next; cur->next = prev; prev = cur; cur = after;`. In Java it is the same with `.next`.
- Reversing the first `k` nodes, from the earlier chapter, is this loop stopped after `k` rounds, plus one join. Here there is no rest to join, because the loop runs to the end.

### Common mistakes

- Turning the arrow before saving `after`.
- Moving `cur` before `prev`, so `prev` jumps ahead.
- Returning `head` instead of `prev`.
- Printing stop numbers instead of dabbas, or dabbas by index instead of by the chain.
- Calling the function but not storing the returned head in `main`.
- Writing a recursive version for this task. It works, but the depth is `n`, up to `5 · 10^4` frames. That is close to the limit in some languages, and the statement asks for a loop.

### Testing against the brute force

The copy-and-print-backwards brute force is the natural partner for a stress test. Generate shuffled routes, so the numbering gives no hints, and small values like `1` to `3`, so many values repeat. Put many tiny routes in one input. The flip-before-save bug and the old-head bug show on any route with two or more stops. The ignore-the-links bug shows on every route that is not straight, so straight routes alone are not enough.

### Edge cases our tests check

One stop, two stops in both directions, two stops with equal values, a straight route, a backwards route, a route whose head is the last stop number, all values equal, values that read the same both ways, the largest values `10^6`, `10^4` tiny routes in one input, and single routes of `5 · 10^4` stops, shuffled, straight and backwards.

### Interview follow-ups

- "Now do it recursively." `reverse(cur)` reverses the rest first and returns its head; then `nxt[nxt[cur]] = cur` and `nxt[cur] = 0`. Say the cost: the recursion depth is `n`, so the call stack uses `O(n)` memory.
- "Reverse only from position `l` to `r`." Walk to the stop before `l` with a dummy node in front, run this loop for `r − l + 1` rounds, and stitch both ends.
- "Print the evening route without changing the list." Reverse, print, and reverse again. The list ends as it began, and you still used `O(1)` extra memory.

**Reflection: reversing a chain is turning one arrow at a time, so save the next stop first, move `prev` before `cur`, and return `prev`, the last stop you touched.**
