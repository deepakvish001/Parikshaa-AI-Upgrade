## Problem

**Calls arrive in time order. For every call at time `t`, print how many calls so far, this one included, have a time from `t − W + 1` to `t`.**

```
Input:
6 10
2 5 11 12 15 30

Output:
1
2
3
3
3
1
```

The window is 10 seconds long. The call at 2 is alone, and the call at 5 sees 2 calls. The window of the call at 11 runs from 2 to 11, so the call at 2 still counts, and the screen shows 3. At 12 the window starts at 3, so the call at 2 is gone, but 12 joins: still 3. At 15 the window starts at 6, so 5 is gone: 3 again. At 30 the window starts at 21, so only the call itself is left.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The window has both ends included.** For a call at `t`, a call at `t − W + 1` counts and a call at `t` counts. A window of `W` seconds holds exactly `W` different seconds.
- **Only calls so far count.** If 3 calls arrive in the same second, the 1st sees itself, the 2nd sees 2, and the 3rd sees 3. A call never counts calls that come after it in the log.
- **The times never go down.** `t_1 ≤ t_2 ≤ … ≤ t_n`. Equal times are allowed.
- **The answer is never 0.** The call itself is always inside its own window.
- **Every call prints 1 line.** So the output has exactly `n` lines.

The shape of the solution, before we know it:

```
read n and W -> for each call: forget the calls that are too old, count the rest -> print
```

> **Note:** "Too old" depends on `t`, and `t` only grows. So the left edge `t − W + 1` only moves to the right. A call that falls out of 1 window can never come back into a later window. That 1 fact turns this problem into a queue problem.

### Questions about the input

- How many calls? **From 1 to 1.2 · 10^5.**
- How big are the times and the window? **Up to 2 · 10^9.** Each one fits in a 32-bit `int`, whose largest value is 2147483647. But the sum of 2 of them does not always fit. We come back to this, because it is a real trap.
- Can `W` be bigger than every time? **Yes.** Then `t − W + 1` is negative, and every call so far is inside the window.

### Questions about the output

- How many lines? **Exactly `n`**, 1 per call, in order.
- How big can a number be? At most `n`, so a plain `int` is fine for the answer.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** `W = 10`, times `2 5 11 12 15 30` → `1 2 3 3 3 1`.

**Why this example?** The call at 11 has a window that starts at exactly 2, and there is a call at 2. That 1 line separates "from `t − W + 1`" from "after `t − W + 1`". A solution that drops the call at 2 prints 2 there instead of 3. The example also shows 1 call leaving at a time, and at the end all calls leaving at once.

**Example 2:** `W = 1`, times `7 7 7 8 8` → `1 2 3 1 2`.

**Why this example?** It has the smallest window, and many calls in the same second. The window of a call at 7 is just second 7. The count climbs while calls keep arriving in second 7, then starts again at second 8. It checks that "calls so far" is counted, not "all calls in that second".

**Example 3:** `W = 2 · 10^9`, times `1500000000 1900000000 2000000000` → `1 2 3`.

**Why this example?** The window is longer than the whole log, so every call counts. All numbers are close to the largest `int`. A program that adds the oldest time and `W` gets a number above 2147483647, and in an `int` that number wraps around to a negative value. We will see below how that breaks the answer.

What did we do by hand? For each new call we found the left edge `t − W + 1`. Then we looked at the **oldest** calls we still remembered and crossed them off while they were before the edge. We never had to look in the middle of the list, because the list is in time order: if the oldest remembered call is inside the window, every newer call is inside too. Then we counted what was left.

Observations:

- Calls leave the window in the same order they entered it: the oldest first.
- New calls always join at the newest end.
- So we add at 1 end and remove from the other end. First in, first out.
- The answer is simply how many calls we still remember.

### Brute force

Let's first write something we are sure is correct. Keep every call in a list. For each new call, look at every earlier call and count those inside the window.

```
calls = empty list
for each call at time t:
    append t to calls
    count = number of x in calls with t - W + 1 <= x <= t
    print count
```

This is clearly correct, because it checks the rule for every pair. But it is slow. Call number `i` looks at `i` calls, so the total is about `n · n / 2`. With `n = 1.2 · 10^5` that is about 7.2 · 10^9 steps.

A smarter version walks back from the newest call and stops at the first call that is too old. That is much faster when the window is short. But when `W` covers the whole log, nothing is ever too old, so every call still walks all the way back. Our timing of that C++ program on a test with 1.2 · 10^5 calls in the same second was about 3 seconds, against a limit of 1 second. The trouble is that we keep counting the same calls again and again.

### Optimal

Our hands did something better. They remembered only the calls inside the current window, removed old ones from the front, and added new ones at the back. That is a **queue**: first in, first out.

```
q = empty queue
for each call at time t:
    push t at the back of q
    low = t - W + 1
    while the front of q is less than low: pop the front
    print the size of q
```

Why is this correct? We keep 1 rule true after every call: "the queue holds exactly the calls so far whose time is at least the current `low`, in time order". Pushing the new call is right, because `t ≥ low` always. Popping from the front is right, because the front is the oldest call, and if it is below `low`, it is out of this window and of every later window, since `low` never goes down. We stop as soon as the front is at least `low`. Every call behind the front is at least as new, so it is inside too. So the size of the queue is the answer.

Why is it fast? Look at 1 call over the whole run. It is pushed once. It is popped at most once, and after that it is gone for good. So all the pops in all the loops together are at most `n`. The `while` loop can pop many calls for 1 line, but then later lines pop fewer. The whole run is O(n). This kind of argument is called **amortised** cost: some steps are expensive, but the total is small.

The order "push first, then pop" has a nice side effect. The new call is in the queue, and it is never too old for its own window. So the loop always stops before the queue is empty, and we never look at the front of an empty queue.

Now the tempting slip. The rule "the front is too old" means `front < t − W + 1`. It is very easy to type `front <= t − W + 1`. Try that on Example 1 at the call at 11. The edge is `11 − 10 + 1 = 2`. The front is 2, and `2 <= 2` is true, so the call at 2 is popped. The screen shows 2 calls. **But this gives the wrong answer!** The window from 2 to 11 includes second 2, so the right answer is 3. When a window has both ends included, the call **on** the left edge stays.

> **Note:** Before you write a window loop, write the window as an interval and test its 2 ends on paper. Here the window is `[t − W + 1, t]`: a call at `t − W + 1` stays and a call at `t − W` leaves. So the pop condition is `front < t − W + 1`, which is the same as `front <= t − W`.

Now the 2nd trap, about overflow. There are 2 ways to write "too old" that are equal in maths:

- `front < t − W + 1`
- `front + W <= t`

They are not equal in a 32-bit `int`. In the 1st form the smallest value is `t − W + 1 ≥ 1 − 2 · 10^9 + 1 = −1999999998`, and the largest is `t ≤ 2 · 10^9`. Both fit, because an `int` holds from −2147483648 to 2147483647. In the 2nd form, `front + W` can be as large as `2 · 10^9 + 2 · 10^9 = 4 · 10^9`. That does not fit. In Example 3, the front is 1500000000 and `W` is 2000000000. Their sum is 3500000000, which wraps around to −794967296 in a Java `int`. That is `<= t`, so the program throws out a call that is inside the window, even the new call itself. It prints 0 for all 3 calls of Example 3, where the answers are 1, 2 and 3.

> **Note:** In C++ signed overflow is undefined behaviour, so the compiler may even remove your checks. In Java the sum silently wraps around. In both languages, either keep every value of the formula inside the type's range, as `t − W + 1` does here, or do the sum in 64 bits: `(long long)front + W` in C++, `(long) front + w` in Java.

Now let's look closely at each language, because this chapter is about using the library well.

**C++: `queue<int>`.** The calls are `push(t)`, `front()`, `pop()` and `size()`. Like `stack`, `queue::pop()` returns `void`, so you read `front()` first if you need the value. `front()` on an empty queue is undefined behaviour. In our loop that cannot happen, because the new call is always inside. `queue` is an adapter: by default it keeps the values in a `deque<int>` and only lets you use the 2 ends that a queue needs. We could use a `deque<int>` directly with `push_back`, `front` and `pop_front`, but `queue` says what we mean and stops us from touching the middle.

**Java: `ArrayDeque<Integer>` used as a queue.** Java has a `Queue` interface, and `ArrayDeque` is its fast array-based class. There are 2 families of calls, and they differ only on failure:

- `offer`, `poll` and `peek` return a special value: `poll()` and `peek()` return `null` on an empty queue.
- `add`, `remove` and `element` throw an exception instead.

The reference uses the clearer deque names `offerLast`, `peekFirst` and `pollFirst`. Since `peekFirst()` returns an `Integer`, the comparison `q.peekFirst() < low` unboxes it. On an empty queue that would be unboxing `null`, a `NullPointerException`. Again, pushing first keeps the queue non-empty. `ArrayDeque` also refuses `null` itself: `offer(null)` throws, which is exactly why `poll()` can use `null` to mean "empty". `LinkedList` also works as a `Queue`, but it allocates a node per element and is slower, so prefer `ArrayDeque`.

The Java reference reads numbers with a small hand-written reader over a `DataInputStream`, because the input has up to 1.2 · 10^5 numbers on 1 line, and splitting a huge line with `StringTokenizer` is slower.

**Python: `collections.deque`.** `append` adds at the back, `q[0]` is the front, and `popleft()` removes it in O(1). Do not use a plain list with `pop(0)`. That moves every remaining element 1 place to the left, so it is O(n) per pop and can make the whole run O(n^2).

**JavaScript: an array and a head index.** JavaScript has no deque, and `arr.shift()` can be O(n) for the same reason as `pop(0)`. So the reference never removes anything. It keeps all times in an array and moves an index `head` forward instead. The answer is `i − head + 1`. Times up to 2 · 10^9 are exact as plain numbers, which are exact up to 2^53.

**C: the same array and head index**, with `long long` for the times so the edge formula is safe in every form.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the new call pushed **before** the old calls are popped?
- Does the loop pop while `front < t − W + 1`, with a strict `<`?
- Does every value in the formula fit in the type you use?
- Is the answer the size of the queue, taken after the pops?
- Is the queue never read while empty?
- Is every answer added to 1 output buffer that is printed once?

[[code-tabs]]

The C++ and Java code have the same 3 lines inside the loop: push the new time, pop while the front is below `low`, append the size. In C++ `cin` with `ios::sync_with_stdio(false)` reads the numbers fast, and the answers go into 1 `string`. In Java the custom `nextInt` reads digits straight from the byte stream, and a `StringBuilder` collects the output for 1 `print`. The Python version uses `collections.deque` and collects every line in the list `out`.

## Testing / Reflection

Let's run the code on a small log, 4 calls at seconds 1, 3, 5 and 9 with `W = 5`, and watch the queue after every step.

[[visual:helpline-dry-run]]

The call at 1 joins an empty queue, and its window `[−3, 1]` keeps it: the screen shows 1. The call at 3 joins, and the window `[−1, 3]` keeps both: 2. The call at 5 joins, and the window is `[1, 5]`. The front is 1, which is not below 1, so it stays: 3. The call at 9 joins, and the window is `[5, 9]`. The front 1 is below 5, so it leaves. The new front 3 is below 5, so it leaves too. The front is now 5, which is inside, so we stop: 2. The output is 1, 2, 3, 2.

**Time complexity:** O(n). Every call is pushed once and popped at most once, and each of those operations is O(1). Reading and printing are O(n) too.

**Space complexity:** O(n) in the worst case, when the window holds every call.

Interesting observations:

- **A sliding window over sorted times is a queue.** New items join at 1 end and old ones leave from the other.
- **The cost of the `while` loop is shared out over the whole run.** 1 line can pop many calls, but each call is popped only once.
- **Equal in maths is not equal in code.** `front < t − W + 1` and `front + W <= t` give different results when the sum overflows.
- **Push first, then pop.** It keeps the queue non-empty, so there is no empty-queue case to forget.

How we tested it:

- The brute force, which counts every earlier call, checked every small test.
- Tests with calls exactly on the left edge, at gaps of `W − 1`, `W` and `W + 1`, catch the `<=` slip.
- Tests where 1.2 · 10^5 calls share 1 second and `W = 2 · 10^9` make the walk-back solution take about 3 seconds.
- Tests with times near 2 · 10^9 and `W` near 2 · 10^9 catch `front + W` in an `int`.
- Tests with `W = 1` and with gaps longer than `W` check that the queue can shrink to just the new call.

Common mistakes:

- Using `<=` in the pop condition and dropping the call on the left edge.
- Writing the condition as `front + W <= t` in a 32-bit `int`.
- Popping before pushing, and then reading the front of an empty queue.
- Using `list.pop(0)` in Python or `shift()` in JavaScript in a hot loop.
- Recounting the whole window for every call.
- Using `java.util.Stack` or a `LinkedList` where an `ArrayDeque` is faster.

Related problems in this chapter: `ticket-counter-queue` (a plain first-in, first-out line) and `bracket-depth-check` (the other basic container, a stack, where the newest item leaves first).

Interview follow-ups:

- **The times are sorted. Can we answer without a queue?** Yes. Keep all times in an array. For call `i`, a binary search finds the first index `j` with a time of at least `t − W + 1`, and the answer is `i − j + 1`. That is O(log n) per call, so O(n log n) in all. The queue is O(1) per call on average, and it can forget old calls, so it also works on an endless stream with little memory.
- **What if every call has a weight, like its length in minutes, and the screen shows the total weight?** Keep a running `sum`. Add the weight on push and subtract it on pop. The queue now stores pairs of time and weight, and the sum needs 64 bits if the weights are large.
- **What if the screen also shows the oldest call still in the window?** That is just `front()`, already at hand.
- **What if the times may arrive out of order?** Then a call can be older than the front, and the queue idea breaks. Sort first if you can, or keep the times in an ordered structure such as a C++ `multiset` or a Java `TreeMap` and count the range.

**Revision card:** for a window `[t − W + 1, t]` over times that arrive in order, keep a queue (C++ `queue<int>`, Java `ArrayDeque<Integer>`, Python `deque`). Push the new time, pop the front while it is below `t − W + 1`, and print the size. It is O(n) in all, because each time enters and leaves once. Pop with `<`, not `<=`, and never write the test as `front + W <= t` in a 32-bit `int`.

**When old items only ever leave in the order they came, keep them in a queue and let each one leave exactly once.**
