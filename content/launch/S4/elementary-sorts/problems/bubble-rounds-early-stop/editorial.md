## Problem

**`n` children stand in a line with heights `h_1 … h_n`. A walk goes from the front to the back and swaps every pair of neighbours where the front child is strictly taller. Walks repeat until a walk makes no swap. Count the walks, the last one without a swap included; with 1 child the answer is 0.**

```
Input:
6
150 140 160 130 155 135

Output:
5
```

Walks 1 to 4 each make at least one swap. After walk 4 the line is `130 135 140 150 155 160`. Walk 5 makes no swap, and that is what tells Mrs. Kaur to stop. So there are 5 walks.

## Understand The Problem

> **Note:** A count with "the last one included" is an off-by-one trap by design. Before writing code, decide the answer for the 3 smallest cases: 1 child, a sorted line, and 2 children out of order.

Break the statement into parts:

- **A walk is one pass of bubble sort.** It looks at all `n − 1` neighbour pairs, front to back.
- **Strictly taller swaps.** Equal heights stay.
- **The stop rule is the early stop.** After a walk with no swap, the line is sorted and she stops.
- **That last walk counts.** So a sorted line of 2 or more children gives 1, not 0.
- **1 child gives 0.** There is no pair, so no walk is made at all.

The shape of the solution:

```
heights -> one number, the walks of bubble sort with an early stop
```

### Questions about the input

- How many children? **1 to 2000.**
- Heights? **1 to 3000 mm**, and equal heights are allowed.

### Questions about the output

- What is the largest answer? We will see that it is `n`, when the shortest child stands last. It is a small number, an `int` is plenty.
- The 3 small cases: 1 child → **0**; a sorted line → **1**; `9 4` → **2** (one walk that swaps, one that checks).

## Coming Up With The Solution

Let's run some lines by hand.

**Example 1:** the sample → 5. Watch the child of height 135, who starts at index 5. Walk 1 carries 160 to the back and swaps 160 with 135, so 135 is now at index 4. Walk 2 carries 155 past it: index 3. Walk 3: index 2. Walk 4: index 1, and the line is sorted. Walk 5 checks.

**Why this example?** It shows the key fact: a short child near the back moves forward only **1 place per walk**. The 135 had 4 taller children in front of it, and it needed exactly 4 walks with swaps.

**Example 2:** `190 120 130 140 150` → 2.

**Why this example?** The tall child at the front makes 4 swaps in walk 1, all in one walk, because a tall child travels backwards as far as it likes in one walk. Many swaps, only 2 walks. So counting walks is not counting swaps.

**Example 3:** `150` → 0.

**Why this example?** The statement defines it: no pair, no walk. Many simple programs print 1 here.

Observations:

- A tall child can move **many** places back in one walk. A short child moves **at most 1** place forward per walk.
- So the walks are decided by the short children who have to come forward, not by the tall ones.
- If the shortest child is last, it has `n − 1` taller children in front, so it needs `n − 1` swapping walks and the answer is `n`, the largest possible.

### Brute force

Simulate exactly what the statement says:

```
if n == 1: print 0
walks = 0
repeat:
    walks = walks + 1
    swapped = false
    for j in 0 .. n - 2:
        if h[j] > h[j + 1]:
            swap h[j], h[j + 1]
            swapped = true
    until not swapped
print walks
```

Each walk is `n − 1` comparisons, and there are at most `n` walks, so at most about 4 million steps for `n = 2000`. That is fast enough, and it is a correct answer on its own.

### Optimal

Can we get the number without moving anyone? Take any child `i` and let `t` be the number of children in front of them who are **strictly taller**.

- In a walk, the tallest child among those in front of `i` is carried back step by step until it reaches `i`. If it is taller than `i`, it swaps with `i` once and goes on. So `i` moves exactly 1 place forward, and exactly 1 taller child has passed it. `t` drops by exactly 1.
- If `t = 0`, nobody in front is taller, and `i` does not move forward.

So child `i` takes part in swaps for exactly `t` walks. The line is sorted when every `t` is 0, which happens after `max t` walks, and 1 more walk sees no swap:

```
answer = (max over all children of t) + 1, or 0 when n = 1
```

Check it on the sample: the counts are 0, 1, 0, 3, 1, 4, the largest is 4, and 4 + 1 = 5. On sample 2 they are 0, 1, 1, 1, 1, so 2.

Counting `t` for each child with two loops is O(n²), the same worst case as the simulation. So, honestly, this is not faster here. Its value is that it **explains** the answer, it is easy to check by hand, and it moves nothing.

Now the tempting wrong turns.

**Wrong turn 1: forgetting the checking walk.** Counting only walks with swaps gives 4 on the sample. **But this gives the wrong answer!** The statement counts the last walk too.

**Wrong turn 2: a `do-while` for every `n`.** It always makes 1 walk, so 1 child prints 1, not 0.

**Wrong turn 3: the textbook loop `for (i = 0; i < n − 1; i++)` with a `break`.** That loop never runs more than `n − 1` walks. On `2 3 4 5 1`, sorting takes 4 swapping walks, the loop ends, and the 5th checking walk never happens: it prints 4 instead of 5.

> **Note:** The textbook loop is fine for sorting, because `n − 1` passes always sort. It is wrong for counting walks under this statement. Read what is counted before you reuse a loop.

## Writing The Solution

Sanity checks first:

- Does `n = 1` print 0?
- Does a sorted line print 1?
- Is the taller test strict, `h[j] > h[i]`?
- Is the final `+ 1` added only when `n > 1`?
- Does `2 3 4 5 1` print 5?

The C++ program:

```cpp
int best = 0;
for (int i = 0; i < n; i++) {
    int t = 0;
    for (int j = 0; j < i; j++)
        if (h[j] > h[i]) t++;
    if (t > best) best = t;
}
int passes = n > 1 ? best + 1 : 0;
cout << passes << '\n';
```

The same in Java:

```java
int best = 0;
for (int i = 0; i < n; i++) {
    int t = 0;
    for (int j = 0; j < i; j++)
        if (h[j] > h[i]) t++;
    if (t > best) best = t;
}
int passes = n > 1 ? best + 1 : 0;
System.out.println(passes);
```

[[code-tabs]]

If you prefer the simulation, it is just as acceptable here. Write the walk counter at the top of the walk loop and test the 3 small cases.

## Testing / Reflection

Let's run the code on sample 1 and watch `t` for each child.

[[visual:assembly-walks-dry-run]]

**Time complexity:** O(n²) for the counts, and O(n²) in the worst case for the simulation too.

**Space complexity:** O(n) for the heights.

Edge cases the tests cover:

- 1 child (0), a sorted line (1), all heights equal (1).
- The shortest child last (the largest answer, `n`), both for 5 children and for 2000.
- The tallest child first: many swaps, 2 walks.
- One pair out of order at the front or at the back: 2 walks.
- `2 2 2 2 2 1`: equal tall children, and the short one must pass all 5.

Common mistakes:

- Leaving out the last walk.
- Printing 1 for a single child.
- Capping the walks at `n − 1`.
- Counting swaps instead of walks.

Related problems in this chapter: `bubble-swap-tally` counts the swaps of the same sort, and `after-k-bubble-rounds` prints the line after a given number of passes.

Interview follow-ups:

- **What does one walk guarantee?** The tallest child of the line is at the back. After `k` walks, the last `k` places are final.
- **Can you find the answer in O(n log n)?** Yes: a stable sort tells each child's final place, and the largest distance any child must move forward is the same number as the largest `t`.

**Revision card:** walks = 1 + max number of strictly taller children in front of a child; 0 for `n = 1`; 1 for a sorted line; `n` when the shortest is last.

**A short child crawls forward one place per pass, so the child with the most taller children in front decides how long bubble sort runs.**
