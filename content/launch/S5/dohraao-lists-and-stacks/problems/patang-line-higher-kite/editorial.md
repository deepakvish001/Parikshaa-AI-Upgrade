## Problem

**`n` kites are tied on one string. The string starts at kite `head`, and `next_k` is the kite tied after kite `k`. For every kite, count the links to the first kite after it on the string that flies strictly higher (0 if none), and print the answers in the order of the kite numbers.**

```text
Input              Output
6 3                1 1 4 0 0 2
6 5 1 0 4 2
2 4 5 1 7 4
```

The string goes 3, 1, 6, 2, 5, 4. Their heights, in that order, are 5, 2, 4, 4, 7, 1. Kite 3 (height 5) has to look 4 links ahead to reach kite 5 (height 7), the first kite on the string that flies above it.

## Understand The Problem

This is a revision problem. The statement talks about kites and a string, not about lists or stacks. But "tied one after another" and "the kite tied right after" are the words of a linked list, and "the first one further on that is higher" is the question of a stack chapter. Let's read slowly and find both.

Let's break the statement into its **key parts**:

- The kites form a **chain**: `head`, then `next[head]`, then `next[next[head]]`, ..., ending at `0`. This is a singly linked list stored in an array, the "array pool" of the pointers chapter.
- The kite **numbers** do not follow the chain. Kite 1 may be tied anywhere.
- For each kite, we look **forward** along the chain, away from the hand.
- We want the **first** kite that is **strictly** higher, and we count **links**, not kite numbers.
- The answers are printed **by kite number**, `1` to `n`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> higherKiteGaps(int head, const vector<int>& nxt, const vector<int>& h) {
    // return gap[1..n]: links from kite k to the first strictly higher kite after it, or 0
}
```

We don't know the body yet. But we know the input, the output and their types.

### Questions about the input

- Are the kites tied in number order? **Not in general.** Some tests tie them in order, some in reverse, most in a random order.
- Does every kite lie on the one string? **Yes.** The links from `head` visit every kite once and end with `0`.
- Can two kites fly at the same height? **Yes**, and heights are at most `10^4`, so equal heights are common.
- Can `n` be 1? **Yes.** The only kite gets 0.
- Is the first kite on the string always kite 1? **No.** It is kite `head`, which can be any number. The last kite is the one whose `next` is `0`.

### Questions about the numbers

- How big can an answer be? **At most `n - 1`**, when the first kite on the string is answered by the last one.
- Do we need 64 bits? **No.**

### Questions about the output

- In what order? **By kite number**, not by position on the string.
- What is printed for a kite with no higher kite after it? **`0`.**

> **Note:** There are two orders in this problem: the order of the kite **numbers** and the order of the **string**. The work happens in string order; the printing happens in number order. Mixing them up is the most common mistake here, and two of our wrong solutions do exactly that, in two different ways.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's take the two orders one at a time.

**Observation 1: first turn the list into a row.** The question "the first higher kite after me" is about positions along the string. Walking the links once from `head` gives the kites in string order:

```text
head = 3 -> next[3] = 1 -> next[1] = 6 -> next[6] = 2 -> next[2] = 5 -> next[5] = 4 -> next[4] = 0
row of kites:   3  1  6  2  5  4
their heights:  5  2  4  4  7  1
```

Now the answer for a kite is "the distance to the next strictly greater element" in the row of heights, and the distance in positions is exactly the number of links.

**Observation 2: a kite that is passed by a higher one is answered for good.** When a higher kite arrives, every lower kite waiting before it gets its answer, and that answer never changes. Kites that are not answered yet are waiting for something higher than themselves.

**Observation 3: the waiting kites form a staircase that does not go up.** If a waiting kite were lower than a later waiting kite, the later one would have answered it. So, from older to newer, the waiting kites' heights never rise. When a new kite arrives, the kites it answers are the newest waiting ones, the ones at the **top**. That is a **stack**: the monotonic stack of the next-greater-element problems.

Let's look at three examples before we look for speed.

```text
string 3 1 6 2 5 4, heights 5 2 4 4 7 1   ->  1 1 4 0 0 2
```

**Why this example?** It is our first sample. Kite 6 (height 4) has kite 2 right after it at the **same** height, which does not count, so its answer is 2, not 1. And the kite numbers are shuffled, so the answers must be put back by number.

```text
string 5 4 3 2 1, heights 1 9 2 2 6   ->  0 1 2 0 1
```

**Why this example?** It is our second sample. The string runs in **reverse** number order. A solution that ignores the links and reads kite 1, 2, 3, ... as the string gets a completely different row and wrong answers.

```text
string 1 2 3 4 5 6, heights 9 1 8 2 7 3   ->  0 1 0 1 0 0
```

**Why this example?** A zigzag: low kites are answered by the very next kite, and high kites wait forever. Here the kites are in number order, so the "ignore the links" mistake passes, which is why one example is never enough. It is one of our edge tests.

### Brute force

The first idea is to walk from every kite:

```python
for k in range(1, n + 1):
    steps, j = 1, nxt[k]
    while j != 0:
        if h[j] > h[k]:
            gap[k] = steps
            break
        steps += 1
        j = nxt[j]
```

It needs no stack and no row, and it is correct: it is our `brute.py`. But think of a string where heights never rise. Then no kite ever finds a higher one, and every walk goes to the end of the string: `(n - 1) + (n - 2) + ... ≈ n^2 / 2` steps. For `n = 6 · 10^4` that is `1.8 · 10^9` link steps.

It is even worse than the number suggests. The links jump around in memory, because kite numbers are shuffled along the string, so each step is a cache miss. On our anti tests the C++ version of this walk needs more than ten seconds. Our anti tests are exactly such strings: heights that only fall, or that are all equal.

**Lesson: walking a linked list is cheap once and expensive `n` times. Walk it once, keep what you saw, and answer everything from that.**

### Optimal

We combine the two tools: **one walk of the linked list** to get the row, and **one pass with a monotonic stack** to answer every kite.

#### Step 1: the row

```python
kites = []
k = head
while k != 0:
    kites.append(k)
    k = nxt[k]
```

After this loop `kites[pos]` is the kite at position `pos` of the string, and `len(kites) = n`. This is the traversal of the linked list chapters, with the array pool for `next`.

#### Step 2: the stack

Walk the positions from left to right. The stack holds **positions** of kites that are still waiting.

```python
for pos in range(n):
    cur = h[kites[pos]]
    while stack and h[kites[stack[-1]]] < cur:
        low = stack.pop()
        gap[kites[low]] = pos - low
    stack.append(pos)
```

- The pop condition is **strictly** lower: `< cur`. A kite at the same height is not higher, so it does not answer anyone; it waits on the stack too.
- The answer is written at `gap[kites[low]]`: the **kite number** of the popped position. This is where the two orders meet.
- The distance `pos - low` is the number of links, because neighbouring positions are one link apart.
- Kites still on the stack at the end are never answered, and their `gap` stays at 0.

Why store positions and not heights? Because we need both the height (to compare) and the position (to compute the distance) and the kite number (to store the answer). The position gives the other two through `kites[pos]` and `h[...]`.

#### Hand run from index 0

Let's run the first sample. `kites = [3, 1, 6, 2, 5, 4]` and the heights in that order are `5, 2, 4, 4, 7, 1`. The stack is written bottom to top as `position(height)`.

```text
pos 0, kite 3, height 5: stack empty, push                     stack [0(5)]
pos 1, kite 1, height 2: 5 < 2? no, push                       stack [0(5), 1(2)]
pos 2, kite 6, height 4: 2 < 4, pop 1: kite 1 gets 2 - 1 = 1
                         5 < 4? no, push                       stack [0(5), 2(4)]
pos 3, kite 2, height 4: 4 < 4? no (equal), push               stack [0(5), 2(4), 3(4)]
pos 4, kite 5, height 7: 4 < 7, pop 3: kite 2 gets 4 - 3 = 1
                         4 < 7, pop 2: kite 6 gets 4 - 2 = 2
                         5 < 7, pop 0: kite 3 gets 4 - 0 = 4
                         push                                  stack [4(7)]
pos 5, kite 4, height 1: 7 < 1? no, push                       stack [4(7), 5(1)]
end: kites 5 and 4 stay at 0
```

By kite number: kite 1 → 1, kite 2 → 1, kite 3 → 4, kite 4 → 0, kite 5 → 0, kite 6 → 2. The output is `1 1 4 0 0 2`, as expected. Notice position 3: the second kite of height 4 did not pop the first one. Both waited, and kite 5 answered both.

#### Hand run on the second sample

`head = 5`, `next = [0, 1, 2, 3, 4]` (kite 1 → 0, kite 2 → 1, ..., kite 5 → 4), heights by number `6 2 2 9 1`.

```text
walk: 5 -> 4 -> 3 -> 2 -> 1 -> 0          kites [5, 4, 3, 2, 1], heights 1 9 2 2 6
pos 0 (kite 5, 1): push                    stack [0(1)]
pos 1 (kite 4, 9): pop 0: kite 5 gets 1;   push   stack [1(9)]
pos 2 (kite 3, 2): push                    stack [1(9), 2(2)]
pos 3 (kite 2, 2): equal, push             stack [1(9), 2(2), 3(2)]
pos 4 (kite 1, 6): pop 3: kite 2 gets 1; pop 2: kite 3 gets 2; 9 > 6 stops; push
end: kites 4 and 1 stay at 0
```

By number: `0 1 2 0 1`. The walk of the links did the real work here: without it, the row would be read as kites 1, 2, 3, 4, 5 with heights `6 2 2 9 1`, and kite 1 would get 3 instead of 0.

#### A run of equal kites

Equal heights are where this problem is most often wrong, so let's trace our edge test with a run of them. `head = 6`, `next = [4, 1, 5, 0, 2, 3]`, heights by number `2 9 2 1 2 2`.

```text
walk: 6 -> 3 -> 5 -> 2 -> 1 -> 4 -> 0      kites [6, 3, 5, 2, 1, 4], heights 2 2 2 9 2 1
pos 0 (kite 6, 2): push                    stack [0(2)]
pos 1 (kite 3, 2): equal, push             stack [0(2), 1(2)]
pos 2 (kite 5, 2): equal, push             stack [0(2), 1(2), 2(2)]
pos 3 (kite 2, 9): pop 2: kite 5 gets 1; pop 1: kite 3 gets 2; pop 0: kite 6 gets 3; push
pos 4 (kite 1, 2): push                    stack [3(9), 4(2)]
pos 5 (kite 4, 1): push                    stack [3(9), 4(2), 5(1)]
```

By number: kite 1 → 0, kite 2 → 0, kite 3 → 2, kite 4 → 0, kite 5 → 1, kite 6 → 3. The three equal kites waited together, and the one high kite answered all of them, each with its own distance. With `<=` the second kite of height 2 would have answered the first with 1, and everything after it would shift.

#### Why the waiting kites never rise

Let's prove Observation 3, because the whole stack idea rests on it. Take two kites that are both still waiting at some moment, an older one at position `a` and a newer one at position `b > a`. If the newer one were strictly higher, then when it arrived at position `b`, the older one was waiting and lower, so the older one would have been answered right then and popped. It was not. So the newer waiting kite is **not higher** than the older one: the heights on the stack never rise from bottom to top.

That gives two things for free. First, when a new kite arrives, the kites it answers are all at the top, one after another, and the first kite that is not lower stops the popping: everything below it is at least as high. Second, the stack never needs to be searched, only popped.

#### Why the walk from every kite is so slow in practice

On paper both `1.8 · 10^9` array steps and `1.8 · 10^9` link steps are the same count. In practice the link steps are much slower. In a shuffled string, `next[k]` points to a random place in the array, so the processor cannot guess the next address, and each step waits for memory. Walking an array from left to right is the opposite: the next address is known, and the hardware fetches it early.

So turning the list into a row is good for two reasons. It lets us use the stack at all, and every step after it walks memory in order. A plain linked list is a fine structure for changes in the middle, and a poor one for walking again and again.

#### Could recursion replace the stack?

One could write a recursive function that walks the list and returns "the next higher kite" for each node, using the answers of the nodes after it. It works, but the recursion is as deep as the string: `6 · 10^4` frames. That is near the limit of a default C++ stack on many judges and far beyond the default Java and Python limits, as the recursion chapters warned. The explicit stack does the same job with an array we control. **When the depth is the length of the input, prefer an explicit stack.**

#### How the tests were built

The generator first chooses the heights along the string (random, rising, falling, flat, runs of equal values, zigzag), and then the kite numbers along the string: shuffled, in number order, or in reverse. Shuffled numbers catch solutions that ignore the links or print in string order. In-order strings make sure a solution that reads the links correctly also gets the easy case right. Falling and flat heights, `6 · 10^4` kites, make the walk from every kite go to the end every time; those are the anti tests.

#### The two orders, side by side

Here is the first sample with both orders in one table. The work happens row by row from top to bottom; the output reads the last column sorted by kite number.

```text
position  kite  height  gap (links)
0         3     5       4
1         1     2       1
2         6     4       2
3         2     4       1
4         5     7       0
5         4     1       0
by kite number: 1 -> 1, 2 -> 1, 3 -> 4, 4 -> 0, 5 -> 0, 6 -> 2   =>   1 1 4 0 0 2
```

Reading the gap column from top to bottom gives `4 1 2 1 0 0`, which is what the "print in string order" mistake prints. Same numbers, wrong places.

#### Is the input really one string?

Our validator checks that the links start at `head`, visit every kite exactly once and end at `0`. It is worth knowing how, because the same check is useful whenever you are given a list as an array. Walk from `head`, mark each kite as seen, and stop at `0`. If you meet a kite that is already marked, the links have a loop. If you stop at `0` having seen fewer than `n` kites, some kites are not on the string. Both checks together are `O(n)`. In this problem the input is promised to be one string, so the references do not check; but when you write your own tests, a validator like this catches mistakes in the generator before they become mistakes in the judge.

#### Wrong turns worth seeing

**Wrong turn 1: equal counts as higher.** Writing `<=` in the pop makes a kite at the same height answer the waiting one. In the first sample, kite 2 (height 4) would answer kite 6 (height 4) with 1. **Lesson: copy "strictly" from the statement into the comparison; for "next greater" it is `<` in the pop, for "next greater or equal" it is `<=`.**

**Wrong turn 2: printing in string order.** The stack naturally produces answers by position. Printing `gapAt[0], gapAt[1], ...` gives the answers of kites 3, 1, 6, ... in the first sample, not of kites 1, 2, 3, .... **Lesson: when the work order and the print order differ, store the answer under the key the output asks for.**

**Wrong turn 3: ignoring the links.** Treating kite `k + 1` as the kite after kite `k` reads the wrong row. It passes when the kites happen to be tied in number order, which is why our tests tie them in random, reverse and normal order. **Lesson: a list stored in an array is still a list; its order is the links, not the array.**

**Wrong turn 4: walking ahead from every kite.** Correct and `O(n^2)`, with cache misses on top. **Lesson: the stack shares one walk among all kites.**

#### Why is the stack pass `O(n)`?

The walk of the links is `n` steps. In the stack pass, each position is pushed once and popped at most once, so the `while` loop runs at most `n` times in total, over the whole pass. That is the **cost check** of the revision lesson: a `while` inside a `for` that is still linear. So the whole solution is `O(n)`.

#### Hearing the signals

- "Tied one after another", "the kite right after kite `k`", "`0` for the last": a **linked list** stored in arrays. First tool: **traversal** from the head.
- "The first one further on that is higher": the **next greater element**. Second tool: the **monotonic stack**.
- "Strictly higher": the comparison in the pop.
- "Print for kites `1` to `n`": answers stored by id.

In the lesson's table these two signals sit in different rows, one for linked lists and one for monotonic stacks. In a revision problem they come together, and the order of the tools matters: the list walk first, because the stack needs positions along the string.

Could a queue work? No. When a higher kite arrives, it answers the **newest** waiting kites first, the ones just before it, and stops at the first one that is not lower. The oldest waiting kite is the highest and is answered last. Newest first is the stack's order.

> **Note:** The two steps can also be done the other way round: walk the row from the **right** and keep a stack of kites that could be "the next higher one" for something on their left. Pop every kite that is not higher than the current one; the top that is left (if any) is the answer. That version needs the row in reverse, which a singly linked list does not give for free, so here the left-to-right version is the natural one. Both are `O(n)`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the walk start at `head` and stop at `0`, giving exactly `n` kites? Yes.
- Does the stack hold positions, not heights? Yes.
- Is the pop condition strictly lower, `h[...] < cur`? Yes.
- Is the answer `pos - low`, stored at the kite number `kites[low]`? Yes.
- Do kites left on the stack keep 0? Yes, `gap` starts at 0.
- Are the answers printed for kites `1` to `n`, in that order? Yes.

[[code-tabs]]

All references keep `next` and `h` as 1-based arrays, with index 0 unused, so that kite `k` is simply `next[k]` and `h[k]`, and `0` can mean "no next kite". C++ and Java keep the stack as an array of positions with a `top` index. The JavaScript reference uses a plain array as the stack, and Python a list; `append` and `pop` at the end are `O(1)` in both, so they are real stacks.

## Testing / Reflection

Let's watch the code on the first sample. After the walk of the links, the kites come in string order. Each one waits on the stack; a higher kite pops the lower waiting ones and gives each its distance in links.

[[visual:kite-dry-run]]

### What is the time complexity?

The walk of the links is `O(n)`, and the stack pass is `O(n)`, because each position is pushed and popped at most once. So the time complexity is `O(n)`. The walk from every kite is `O(n^2)`.

### What is the space complexity?

`O(n)`: the row of kites, the stack and the answers.

### Interesting observations

- Turning a linked list into an array costs one walk and `O(n)` memory, and then any array tool works. When the list does not change, that is usually the right first move.
- The stack holds positions, which carry everything: height, kite number and distance.
- Equal heights stay on the stack together. The stack is non-increasing, not strictly decreasing, and that is exactly what "strictly higher" needs.
- The answers by position and the answers by number are the same numbers in a different order. Keeping them apart is half of this problem.
- The last kite on the string always gets 0, and so does every kite that is the highest from its position to the end. Those are exactly the kites left on the stack at the end: the "leaders" of the lesson's worked example.

### Common mistakes

- `<=` instead of `<` in the pop.
- Printing answers by position instead of by kite number.
- Reading the kites in number order and ignoring `next`.
- Counting kite numbers instead of links, for example printing the number of the higher kite.
- Walking ahead from every kite.
- Building the row but using the kite number as the position, so `pos - low` becomes a difference of kite numbers.

### Edge cases our tests check

One kite; two kites in both orders; kites tied in number order, in reverse order and shuffled; heights that rise, fall, stay equal, zigzag, or come in runs of equal values; the longest possible gap, `n - 1`; strings of `6 · 10^4` kites with falling or equal heights, where the walk from every kite runs out of time.

### Interview follow-ups

- "Print the number of the higher kite instead of the distance." Store `kites[pos]` instead of `pos - low`.
- "Look towards the hand instead: the first higher kite **before** each kite." Same kind of pass, but pop with `<=` and read the top that is left after the pops: that is the nearest strictly higher kite before the arriving one (the previous greater element).
- "The string is a loop: after the last kite comes the first." Walk the row twice, as in circular next-greater problems, and only push positions in the first round.
- "Kites are cut from the string during the day, and we ask again after each cut." Then the row changes; a doubly linked list with a different structure for the questions (or answering offline in reverse, adding kites back) is needed.
- "Also print, for each kite, how many kites behind it (towards the hand) it flies higher than, without a break." That is the stock span of the stack chapter. In the same pass, after the pops and before the push, the arriving kite flies higher than exactly the `pos - top - 1` kites between it and the new top, or all `pos` kites before it if the stack is empty.
- "Several kite trains share the same arrays, each with its own `head`." Walk each train from its own head and run the same pass on its row; every kite is still walked, pushed and popped once, so the total stays `O(n)`.

**Reflection: this problem joined two ideas of the revision. One walk of the linked list turned a chain of kites into a row, and a monotonic stack answered "the first strictly higher kite after me" for every kite in one pass, writing each answer under the kite's own number.**
