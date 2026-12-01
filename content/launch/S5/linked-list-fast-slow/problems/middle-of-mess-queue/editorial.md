## Problem

**A queue of `n` students is a chain: `h` is at the front and `next[i]` is the student behind `i` (`0` = none). Find the student in the middle of the queue, the second middle when `n` is even, in one walk and with `O(1)` extra memory. Print that student's token.**

```text
Input                       Output
2                           70
5 3                         21
14 52 9 33 70
5 4 1 0 2
6 6
21 8 40 17 63 5
3 4 5 1 0 2
```

The first queue is `3 1 5 2 4`, with tokens `9 14 70 52 33`, so the middle is place 3 and the token is `70`. The second queue is `6 2 4 1 3 5`, with tokens `5 8 17 21 40 63`. Its two middles are places 3 and 4, and the answer is place 4: token `21`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the first question to ask here is "which middle, when the length is even?" Some problems want the first, some the second. This one says it clearly: the **second** middle, the one nearer the back. The whole difficulty of the problem hides in that one word.

Let's break the statement into its **key parts**:

- Each queue is a **chain of links**: `h` is the front student, `next[i]` is the student behind `i`, and `0` means "nobody".
- A **place** is counted along the chain from the front, starting at 1. The student number `i` is only a label.
- The middle of `n` students is place `n / 2 + 1` with integer division. For `n = 5` that is place 3. For `n = 6` it is place 4, the second of the two middles.
- We walk the queue **once** and keep only a few variables. No copy of the queue.
- We print the **token**, not the student number.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int middleNode(const vector<int>& nxt, int head) {
    // two markers start at the front
    // move them along the queue at different speeds
    // return the student the slow one stands on
}
```

We don't know every line yet. But we know what goes in (the links and the front student) and what comes out (one student number). The caller turns that number into a token with `val[...]`.

### Questions about the input

- Can a queue have one student? **Yes.** Then that student is the middle.
- Can a queue have two students? **Yes.** The two middles are places 1 and 2, and the answer is place 2, the last student.
- Is the queue stored as `1, 2, 3, …`? **Not always.** The chain decides the order.
- Can tokens repeat? **Yes.** It does not matter: we find a student, then print his token.
- How big? **Up to `10^4` queues, with at most `5 · 10^4` students in total.**

### Questions about the output

- What do we print? **One token** per queue, one per line.
- Can two answers be right? **No.** The statement fixes the second middle, so the answer is one student.

### Choosing what to store

The input already gives an **array pool**: student `i` is node `i`, `token[i]` is its value and `nxt[i]` is its `next`, with `0` as null. A marker is just an index into the pool. With real nodes, a marker is a pointer or a reference, and `0` becomes `nullptr` or `null`. The code looks the same either way.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write each queue by token, in queue order, and mark the answer.

```text
9 14 [70] 52 33           n = 5, place 3
```

**Why this example?** It is the plain odd case. There is exactly one middle: two students before it and two after it. Any sensible method gets this right, so it is a good first check, not a good test.

```text
5 8 17 [21] 40 63         n = 6, place 4 (not place 3)
```

**Why this example?** The length is even, so there are two middles, `17` and `21`. The statement wants the second, `21`. A method that returns `17` passes every odd test and fails here. This is the case that decides the problem.

```text
22 [11]                   n = 2, place 2
```

**Why this example?** It is the smallest even case. The "middle" is the **last** student. Any loop that tries to look two students ahead from the front must be careful here: the student two places ahead does not exist.

We will use the first sample for the hand run. It has one odd queue and one even queue, so it shows both ways the loop can end.

Some observations:

- The answer is at place `n / 2 + 1`. If we knew `n`, we could walk there.
- We do not know `n` until we reach the end. Counting first and walking again is two passes.
- Something that moves twice as fast as another thing covers twice the distance in the same time. When the fast one has walked the whole queue, the slow one has walked half of it.

### Brute force

The most direct idea copies the queue into a list. Walk from `h`, append each token, and then the answer is the element at index `n / 2` (0-based), which is place `n / 2 + 1`.

```python
order = []
cur = head
while cur != 0:
    order.append(val[cur])
    cur = nxt[cur]
print(order[len(order) // 2])
```

Check the index on our examples. For `n = 5`, index `2` is place 3. For `n = 6`, index `3` is place 4. For `n = 2`, index `1` is place 2. All three match.

This is correct and `O(n)`, and it is the **checker** we use for small tests. But it stores all `n` tokens. A second brute force counts `n` in one walk and then walks `n / 2` steps from the front in a second walk. That needs no list, only two passes. Both are fine for this input size. The method the chapter teaches does it in **one** pass with **two** variables, and the same two-speed idea later finds cycles, where counting is impossible because a cycle has no end.

### Optimal

Put two markers on the front student: `slow` and `fast`. In each round, `slow` moves one student back and `fast` moves two:

```text
slow = nxt[slow]
fast = nxt[nxt[fast]]
```

After `r` rounds, `slow` is at place `1 + r` and `fast` is at place `1 + 2r`. We stop when `fast` cannot make another jump of two.

**When exactly may `fast` jump?** The jump reads `nxt[fast]` and then `nxt[nxt[fast]]`. With real nodes that is `fast.next.next`. For that to be safe, `fast` itself must exist, and the student right behind `fast` must exist. So the loop is:

```python
while fast != 0 and nxt[fast] != 0:
    slow = nxt[slow]
    fast = nxt[nxt[fast]]
```

The order of the two checks matters. With nodes, `fast != null && fast.next != null` reads `fast.next` only when `fast` is not null, because `&&` stops at the first false part. Swap them and an even queue crashes.

Now let's see where the loop stops. It keeps going while place `1 + 2r` and place `2 + 2r` both exist, that is, while `2 + 2r ≤ n`.

- **Odd `n`, say 5.** Rounds run for `r = 0` and `r = 1` (since `2 ≤ 5` and `4 ≤ 5`). For `r = 2`, `6 > 5`, so it stops. `fast` stands on place 5, the last student, and `slow` stands on place 3. Correct.
- **Even `n`, say 6.** Rounds run for `r = 0, 1, 2`. After the third round `fast` is at place 7, which does not exist, so `fast` is `0`. `slow` is at place 4, the second middle. Correct.

In general the loop stops at the first `r` with `2 + 2r > n`, which is `r = n / 2` (integer division). So `slow` ends at place `1 + n / 2`, exactly the place we want, for every `n ≥ 1`.

```python
def middle_node(nxt, head):
    slow = head
    fast = head
    while fast != 0 and nxt[fast] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    return slow
```

Let's run the first sample by hand. The first queue is `3 1 5 2 4`, so `nxt[3] = 1`, `nxt[1] = 5`, `nxt[5] = 2`, `nxt[2] = 4`, `nxt[4] = 0`.

```text
queue 1: 3 1 5 2 4
round  slow  fast  fast exists?  nxt[fast]  go on?
start  3     3     yes           1          yes
1      1     5     yes           2          yes
2      5     4     yes           0          no   -> middle = 5, token 70
```

The second queue is `6 2 4 1 3 5`.

```text
queue 2: 6 2 4 1 3 5
round  slow  fast  fast exists?  nxt[fast]  go on?
start  6     6     yes           2          yes
1      2     4     yes           1          yes
2      4     3     yes           5          yes
3      1     0     no            -          no   -> middle = 1, token 21
```

Both match. In the odd queue `fast` stopped **on** the last student. In the even queue `fast` went **past** the end, to `0`. Both endings are normal, and the loop condition handles both.

Now the second sample's small cases. One student: `fast` is `1` and `nxt[1] = 0`, so the loop never runs, and `slow = 1` is the answer. Two students `2 → 1`: start `slow = fast = 2`; `nxt[2] = 1`, so one round runs: `slow = 1`, `fast = nxt[1] = 0`. The loop stops, and `slow = 1`, the second and last student, with token `11`. Correct.

> **Note:** The array pool hides a crash. Here `nxt[0]` is a real slot that holds `0`, so reading `nxt[nxt[fast]]` when `nxt[fast] = 0` quietly gives `0`. With real nodes the same read is `null.next`, which throws a `NullPointerException` in Java and is undefined behaviour in C++. Write the full condition anyway: the habit is what you carry to node code.

Why is this always right? Keep this true at the top of every round: **"`slow` is at place `1 + r` and `fast` is at place `1 + 2r`, where `r` is the number of rounds done."** At the start `r = 0` and both are at place 1: true. A round moves `slow` by one and `fast` by two: still true. The loop ends at `r = n / 2`, as we showed, so `slow` is at place `n / 2 + 1`.

Now three wrong turns worth seeing.

**Wrong turn 1: the other loop condition.**

```python
while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
```

This is a real loop from the lesson, but it finds the **first** middle. It asks "can `fast` land on a real student after the jump?", so it stops one round earlier on an even queue. On the second queue it stops with `slow` on student `4` and prints `17`. On odd queues it gives the same answer, so it can pass a quick test of odd lengths. **Lesson: on an even length the loop condition picks the middle. Run your loop on `n = 2` and `n = 4` before you trust it.**

**Wrong turn 2: checking only `fast.next`.**

```java
while (fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
}
```

On an odd queue `fast` lands on the last student and stops. On an even queue the last jump takes `fast` past the end, so `fast` is `null`, and the next test `fast.next` throws. **Lesson: before a jump of two, both `fast` and `fast.next` must exist, and you check `fast` first.**

**Wrong turn 3: the middle of the numbers.** Printing `val[n / 2 + 1]` gives the token of student number `n / 2 + 1`. When the queue happens to be stored as `1, 2, …, n`, that is the right student, so the bug survives a test written in order. On the first sample, student `3` (the number in the middle of `1 … 5`) holds token `9`, which is the **front** of the queue. **Lesson: in a linked list, a node's number says nothing about its place. Places come from walking.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do `slow` and `fast` both start on `head`? Yes.
- Does the loop check `fast` before `nxt[fast]`? Yes.
- Does each round move `slow` once and `fast` twice? Yes.
- Is the return value a **student**, and does the caller print `val[...]` of it? Yes.
- Is the pool sized `n + 1`, with slot 0 as the null student? Yes.

[[code-tabs]]

All five versions read the whole input, keep one pool per queue, and build the output in one string. Notice how short the function is. The real work was in choosing the loop condition.

## Testing / Reflection

Let's watch the code on the first sample: each frame is one round of the two markers, and the last frame of each queue shows where `slow` stopped.

[[visual:mess-middle-dry-run]]

### What is the time complexity?

Each round moves `fast` two students, and `fast` never walks past the end, so there are at most `n / 2` rounds, each with a constant amount of work. So the time complexity is `O(n)` per queue, and `O(sum of n)`, at most `5 · 10^4` students, for the whole input. Reading the input is also `O(sum of n)`, and it is the slowest part.

### What is the space complexity?

Apart from the input arrays we keep two variables, `slow` and `fast`. That is `O(1)` extra space. The list brute force needed `O(n)`.

### Interesting observations

- The two-pass method (count, then walk `n / 2`) and the one-pass method both read about `1.5 n` links. The fast-slow method is not faster in big-O terms. Its value is that it needs **one** pass, and the same two speeds detect a cycle, where counting never ends.
- The loop condition is the only thing that changes between the two middles. `fast != null && fast.next != null` gives the second middle; `fast.next != null && fast.next.next != null` gives the first, and it also needs the list to be non-empty.
- Another way to get the first middle: start `fast` one student ahead, at `nxt[head]`, and keep the same condition. Try it on `n = 4`.
- On an odd queue `fast` ends **on** the last student; on an even queue it ends at null. So after the loop, `fast == 0` tells you the length was even, for free.
- The middle of `1 … n` and the middle of the queue are the same student only when the queue is stored in order. Our tests store many queues in reverse and shuffled.
- With real nodes in C++, the loop is often written `while (fast && fast->next)`. A null pointer turns into `false`, so this is the same two checks in the same order. In Java you write `!= null` in full, and in Python `while fast and fast.next` reads the same way.

### Common mistakes

- Using the first-middle loop when the problem wants the second middle, or the other way round.
- Checking only `fast.next`, so an even queue crashes with real nodes.
- Checking `fast.next` before `fast`, which crashes the moment `fast` is null.
- Moving `fast` two steps with two separate checks but forgetting to stop when the first step lands on null.
- Using the student number (the pool index) as the place.
- Printing the student number instead of the token.

### Testing against the brute force

The list brute force is a perfect partner for a stress test. Generate many short queues, half of them even, with the student numbers shuffled. The first-middle bug needs an even length; the "only `fast.next`" bug needs an even length and real nodes; the "middle of the numbers" bug needs a shuffled queue. Lengths 1 to 6 cover every shape of ending.

A stress test that only makes odd lengths would pass all three wrong programs. That is the main lesson of this problem for testing too: when an answer has two shapes (odd and even, here), make sure your random tests produce both, and look at the smallest example of each shape by hand.

### Edge cases our tests check

One student, two students (the answer is the last), three students stored in reverse, queues of length 1 to 6 in one input, queues stored in order and in reverse, repeated tokens, the smallest and largest tokens, `10^4` queues of length 2 or 4, and single queues of `49999` and `5 · 10^4` students.

### Interview follow-ups

- "Return the first middle instead." Change the condition to `fast.next != null && fast.next.next != null`, or start `fast` at `head.next`.
- "Delete the middle node." You need the node **before** the middle; start `slow` on a dummy node in front of the head. The next problem does exactly that.
- "Split the list into two halves." Stop `slow` at the end of the first half and cut there.
- "Is the list a palindrome, in `O(1)` extra space?" Find the middle, reverse the second half, compare. Reversal is the next chapter.

**Reflection: two markers at speeds one and two put the slow one at the middle when the fast one runs out; the loop condition decides which middle, and `fast` must be checked before `fast.next`.**
