## Problem

**A bus starts at stop `h` and always goes to `next[i]` after stop `i` (`0` = the depot). The boards can point anywhere. Decide whether the bus goes round forever (`YES`) or reaches the depot (`NO`), using `O(1)` extra memory.**

```text
Input                       Output
2                           YES
5 2                         NO
5 4 2 1 4
4 3
4 3 1 0
```

The first bus goes `2 → 4 → 1 → 5 → 4 → 1 → 5 → …` and never stops: `YES`. Stop `3` points back to `2`, but the bus never visits stop `3`. The second bus goes `3 → 1 → 4 → depot`: `NO`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is the classic "does this linked list have a cycle?" question in a bus costume. The array `next` is the list; `0` is null. The easy answer uses a "seen" mark on every node. The question the chapter cares about is the one interviewers ask next: **can you do it with two variables and no extra array?**

Let's break the statement into its **key parts**:

- From `h`, the route is fixed: each stop has exactly one next stop.
- Either the route reaches `0` (it **ends**), or it reaches some stop a second time, and from then on it repeats forever (a **loop**).
- The loop does not have to pass through `h`. The route can be a **tail** of `mu` stops followed by a loop of `lambda` stops, like the digit "6" drawn from the top.
- Stops the bus never reaches do not matter, even if they form loops of their own.
- We answer `YES` or `NO`, with `O(1)` extra memory.

Before any logic, let's write the shape of the function we will fill in:

```cpp
bool hasLoop(const vector<int>& nxt, int head) {
    // two markers start at head
    // move them at speeds one and two
    // if fast reaches the depot: no loop; if they meet: loop
}
```

We don't know every line yet. But we know what goes in (the boards and the start) and what comes out (`true` or `false`).

### Questions about the input

- Can a board point to its own stop? **Yes.** That is a loop of one stop.
- Can a board point backwards, to a smaller number? **Yes.** Backwards does not mean a loop; the route `3 → 2 → 1 → 0` points backwards every time and still ends.
- Must every stop be on the route? **No.** Some stops are never visited.
- How long can the route be? **At most `n` different stops**, then it ends or repeats.
- How big? **Up to `10^4` maps, with at most `10^5` stops in total.**

### Questions about the output

- What do we print? `YES` or `NO`, one per map.
- Is there a tie or a choice? **No.** A route either ends or it does not.

### Choosing what to store

The input gives `nxt[1..n]` and we keep `nxt[0] = 0`, so stop `0` is the null node. Our two markers are stop numbers. With real nodes they are pointers or references, and the depot is `nullptr` or `null`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write each route as the stops the bus visits.

```text
2 -> 4 -> 1 -> 5 -> 4 -> 1 -> 5 -> ...      tail 1 stop (2), loop 3 stops (4 1 5)
```

**Why this example?** The loop does not include the start. A method that waits for the bus to come back to `h` waits forever, or, if it gives up after `n` steps, says `NO` by mistake. This is the "6" shape: `mu = 1`, `lambda = 3`.

```text
3 -> 2 -> 1 -> depot                        every board points backwards
```

**Why this example?** It looks suspicious, but it ends. "A link to a smaller number" is not the same as "a loop". Only visiting a stop **twice** is a loop.

```text
1 -> 1 -> 1 -> ...                          a loop of one stop
```

**Why this example?** It is the smallest loop. Any method must answer `YES` here, and it shows that "fast jumps two" can land on the same stop it started from.

We will use the first sample for the hand run. It has one loop with a tail and one route that ends.

Some observations:

- If the route ends, it ends within `n` steps, because it cannot visit more than `n` different stops without repeating.
- If we just follow the bus and count to `n + 1`, we know the answer. That uses `O(1)` memory, but it needs `n`, and its idea does not tell us where the loop is.
- Two walkers at different speeds on a circle must meet: the faster one laps the slower one. On a route that ends, the faster one simply reaches the end first.

### Brute force

The most direct idea marks every stop the bus visits.

```python
seen = [False] * (n + 1)
cur = head
while cur != 0:
    if seen[cur]:
        return True       # this stop again: a loop
    seen[cur] = True
    cur = nxt[cur]
return False              # reached the depot
```

It visits each stop at most once before it stops, so it is `O(n)` time. It is the **checker** for our tests, and it is perfectly fast: with `10^5` stops the `seen` array is tiny. An earlier chapter solved a problem like this with exactly this array. Its only cost is `O(n)` extra memory. With real nodes the same idea needs a hash set of node addresses, which is slower and heavier. The question here is how to drop that memory completely.

A second idea also needs no array: follow the bus for `n` steps. A route that ends reaches the depot within `n` steps, because it cannot visit more than `n` different stops. So if the bus is still driving after `n` steps, it has repeated a stop, and the answer is `YES`. This is correct and `O(1)` in memory, but it needs `n`, it always walks the full `n` steps on a loop, and it tells us nothing about where the loop is.

### Optimal

Floyd's method uses the two speeds from the middle-node problems. `slow` and `fast` start at `h`. In each round `slow` moves one stop and `fast` moves two:

```python
slow = head
fast = head
while fast != 0 and nxt[fast] != 0:
    slow = nxt[slow]
    fast = nxt[nxt[fast]]
    if slow == fast:
        return True
return False
```

**If the route ends**, `fast` is ahead of `slow` the whole time, so `fast` reaches the end first: either `fast` lands on the last stop (and `nxt[fast]` is `0`) or it jumps to `0`. The loop condition sees that and we return `False`. Could `slow == fast` happen by mistake before that? No: on a route with no loop every stop is visited at most once, and `fast` is always strictly ahead after the first round, so they are never on the same stop.

**If the route loops**, `fast` never reaches `0`, so the `while` never stops by itself. We must show that `slow` and `fast` meet. After `mu` rounds, `slow` steps onto the first stop of the loop. `fast` is already somewhere on the loop. Now measure the **gap**: how many stops `fast` must walk forward around the loop to reach `slow`. It is between `0` and `lambda - 1`. Each round, `slow` moves 1 forward and `fast` moves 2 forward, so the gap **shrinks by exactly 1**. A number that goes down by one each time cannot jump over 0. So within at most `lambda - 1` more rounds the gap is 0, and they stand on the same stop. In total they meet within `mu + lambda` rounds, and `mu + lambda` is at most the number of stops on the route, at most `n`.

A picture helps. Two friends run on the circular track of the school ground, one at double the speed of the other. However far apart they start, the fast one closes the distance by one step every round, so at some moment he is exactly beside the slow one. He cannot jump past without being beside him, because he closes the gap one step at a time. On a straight road with an end, the fast one simply reaches the end first and never sees the slow one again.

Notice where the comparison sits: **after** the moves. Both markers start on `h`, so comparing before the first move would always say "they meet".

Let's run the first sample by hand. Map 1 has `nxt[1] = 5`, `nxt[2] = 4`, `nxt[3] = 2`, `nxt[4] = 1`, `nxt[5] = 4`, and the bus starts at `2`.

```text
map 1: start 2,  route 2 4 1 5 4 1 5 ...
round  slow  fast  same?
start  2     2     (not compared)
1      4     1     no
2      1     4     no
3      5     5     yes   -> YES
```

`slow` reaches the loop (stop `4`) after `mu = 1` round. At that moment `fast` is on stop `1`. Going forward around the loop `4 → 1 → 5 → 4`, `fast` on `1` needs 2 steps (`1 → 5 → 4`) to reach `slow` on `4`: the gap is 2. After round 2 the gap is 1, and after round 3 it is 0. They meet on stop `5`.

Map 2 has `nxt[1] = 4`, `nxt[2] = 3`, `nxt[3] = 1`, `nxt[4] = 0`, and the bus starts at `3`.

```text
map 2: start 3,  route 3 1 4 depot
round  slow  fast  nxt[fast]  go on?
start  3     3     1          yes
1      1     4     0          no     -> NO
```

`fast` stands on stop `4`, the last stop before the depot. It cannot jump two more, so the route ends.

Now the second sample. One stop pointing to itself: `nxt[1] = 1`, so the first round moves `slow` to `1` and `fast` to `nxt[nxt[1]] = 1`; they are equal: `YES`. One stop pointing to `0`: the loop never runs: `NO`. The ring `1 → 2 → 3 → 1`: after round 1 `slow = 2, fast = 3`; after round 2 `slow = 3, fast = nxt[nxt[3]] = 2`; after round 3 `slow = 1, fast = nxt[nxt[2]] = 1`: `YES`. The route `3 → 2 → 1 → 0`: round 1 gives `slow = 2, fast = 1`, and `nxt[1] = 0` stops the loop: `NO`.

> **Note:** Floyd's method only says **whether** there is a loop. The same meeting point is the key to two more questions: where the loop starts (put one marker back at `h` and move both at speed one; they meet at the start) and how long it is (walk around from the meeting point until you return). Those are the next problems in this chapter.

Now three wrong turns worth seeing.

**Wrong turn 1: waiting for the bus to come back to `h`.**

```python
cur = nxt[head]
for _ in range(n):
    if cur == 0:
        return False
    if cur == head:
        return True
    cur = nxt[cur]
return False
```

This is right for a ring through `h`, and that is the picture most of us have of a "loop". But on map 1 the bus never returns to stop `2`; it circles `4 1 5`. After `n` steps this code gives up and says `NO`. **Lesson: a cycle can start after a tail. Test with the "6" shape, not only the "0" shape.**

**Wrong turn 2: checking only `fast`.**

```java
while (fast != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) return true;
}
```

When the route ends and `fast` lands on the last stop, `fast` is not null but `fast.next` is, and `fast.next.next` throws a `NullPointerException`. On map 2, `fast` lands on stop `4` and the next round crashes. **Lesson: before a jump of two, check `fast` and then `fast.next`, the same rule as for the middle node.**

**Wrong turn 3: comparing before moving.**

```cpp
while (fast != 0 && nxt[fast] != 0) {
    if (slow == fast) return true;
    slow = nxt[slow];
    fast = nxt[nxt[fast]];
}
```

Both markers start on `h`, so the first comparison is always true, and every route with at least two stops is called a loop. Map 2 prints `YES`. **Lesson: two markers that start together are "equal" for free; only a meeting after moving means something.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do `slow` and `fast` both start on `head`? Yes.
- Does the loop check `fast` before `nxt[fast]`? Yes.
- Is the comparison after the two moves? Yes.
- Does a finished loop return `false`? Yes.
- Is `nxt[0]` equal to `0`, so the pool has a real null slot? Yes.

[[code-tabs]]

All five versions are the same eight lines. The C version returns `1` or `0`, and the caller prints `YES` or `NO`.

## Testing / Reflection

Let's watch the code on the first sample: each frame is one round, and the last frame of each map shows the meeting or the exit.

[[visual:bus-loop-dry-run]]

### What is the time complexity?

On a route that ends, `fast` walks it in about half as many rounds as it has stops. On a route that loops, they meet within `mu + lambda` rounds, and `mu + lambda` is the number of different stops on the route. Each round is constant work. So the time complexity is `O(n)` per map and `O(sum of n)`, at most `10^5`, for the whole input.

### What is the space complexity?

Two variables, `slow` and `fast`: `O(1)` extra space. The visited-array brute force needs `n + 1` flags. On these limits both pass easily; the point of Floyd is the memory, not the speed.

### Interesting observations

- Floyd does not need `n`, and it does not need to change the list. Some "clever" `O(1)` tricks mark visited nodes by changing their links; they break the list for everyone else, and Floyd does not.
- The meeting stop is not always the start of the loop. In map 1 the loop starts at stop `4`, but the markers meet at stop `5`.
- `fast` gains exactly one stop per round. With a speed of 3 it would gain two, the gap could jump from 1 straight past 0, and on a loop of even length the two markers might never stand on the same stop. Speeds 1 and 2 are the simple pair that always works.
- In the array pool, `nxt[0] = 0` means a wrong solution can quietly "step on 0" without crashing. That is why one of our wrong solutions uses real nodes: there the missing check crashes.
- A self-loop (`next[i] = i`) is the smallest cycle, and the first round already finds it: `fast` jumps two steps and lands on the same stop.

### Common mistakes

- Comparing `slow == fast` before the first move.
- Checking only `fast != null` before `fast.next.next`.
- Assuming the loop returns to the start.
- Calling any backward link a loop.
- Looking at every stop `1 … n` for a cycle, instead of only the route from `h`. Our tests include unvisited stops that form loops.
- Forgetting that a self-loop is a loop.

### Testing against the brute force

The visited-array brute force is a perfect partner. Generate small maps of every shape: routes that end with an odd number of stops (the missing-check crash), loops with a tail (the back-to-start bug), routes that end with two or more stops (the compare-first bug), and self-loops. Also add unvisited stops with random boards, so that a solution which looks at the whole array instead of the route is caught.

The slowest case for Floyd is a long tail followed by a long loop, for example `5 · 10^4` stops of tail and `5 · 10^4` of loop. It still meets within `10^5` rounds. Our large tests include one loop of `10^5` stops and loops with random tails, so a solution that walks much more than that, such as one that restarts from `h` after every step, runs out of time there.

### Edge cases our tests check

A single stop pointing to itself or to `0`, two stops in a ring or in a line, a tail of one then a self-loop, a tail of three then a loop of three, a route whose links all point backwards, a route that ends at once while unvisited stops loop, the same four stops with the last link set to each of `0` to `4`, `10^4` small maps of each shape, and single maps of `10^5` stops as one big loop or one long line.

### Interview follow-ups

- "Where does the cycle start?" After the meeting, move one marker to the head and step both by one; they meet at the start.
- "How long is the cycle?" From the meeting point, walk until you come back, counting steps.
- "The list is huge and on disk; you can read each node only by following links." Floyd still works, because it never needs random access or extra memory.
- "Detect a repeated value in an array of `n + 1` numbers from `1 … n`." Read the array as `i → a[i]`; it is the same picture, and the next problems do it.

**Reflection: two markers at speeds one and two either reach the end or meet inside the loop, because the gap closes by exactly one each round; compare only after moving, and check `fast` before `fast.next`.**
