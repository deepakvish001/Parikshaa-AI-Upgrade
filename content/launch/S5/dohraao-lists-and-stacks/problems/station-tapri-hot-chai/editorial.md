## Problem

**Glasses of chai are poured over the day and customers come. A glass poured at minute `g` is hot at minute `t` when `t − g ≤ h`. Each customer gets the oldest hot glass, and cold glasses are thrown away. Print the minute of each customer's glass, or `-1`.**

```text
Input      Output
9 5        1
G 1        3
G 2        12
G 3        -1
C 4
C 8
G 10
G 12
C 17
C 17
```

At minute 4 all three glasses are hot, and the oldest, minute 1, is sold. At minute 8 the glass of minute 2 is 6 minutes old: cold, thrown away. The glass of minute 3 is exactly 5 minutes old: hot, sold. At minute 17 the glass of minute 10 is cold and the glass of minute 12 is sold. The last customer finds an empty tray.

## Understand The Problem

This is a revision problem, so before any code let's name the tools. The story has two signals.

The first signal is **"the oldest glass that is still hot"**. "Oldest" means the order in which the glasses were poured: first poured, first sold. That is first in, first out: a **queue**. The lesson's signal table says it directly: "the first one still valid" points to a **queue with lazy removal**.

The second signal is **"cold glasses are thrown away"** together with **"minutes never go down"**. A glass that is cold now will be cold at every later minute. So once we throw it away, we never need it again. Each glass leaves the queue **at most once**, sold or thrown. That is the **amortized** count: one customer may throw away many glasses, but all customers together throw away at most `n`.

> **Note:** Do the order check from the lesson before you code. Who is served next: the newest glass or the oldest? Bhola sells the **oldest** hot glass, so this is a queue, not a stack.

Let's break the statement into its **key parts**:

- `G t` adds a glass at the **back** of the tray line.
- `C t` first throws away **every cold glass at the front**, then sells the **front** glass if there is one.
- "Hot" is **`t − g ≤ h`**: a glass exactly `h` minutes old is still hot.
- Minutes **never go down**, and events of the same minute keep their order. So a glass poured at minute `t` **before** a customer of minute `t` is on the tray for him.
- With no hot glass, print **`-1`**.

Why do cold glasses always sit at the front? Because the tray line is in order of pouring. The front glass is the oldest. If any glass is cold, the oldest one is cold too, since it is at least as old. So the cold glasses are always a block at the front, and we can throw them away from the front, one by one, until the front glass is hot.

Before any logic, let's write the shape of what we will fill in:

```cpp
void glassReady(long long t);          // push t at the back
long long serveCustomer(long long t);  // pop cold glasses from the front,
                                       // then pop and return the front, or -1
// main: read n and h, then n events; print serveCustomer's answer for each C
```

### Questions about the input

- Can a customer come before any glass? **Yes.** Then he gets `-1`.
- Can `h` be 0? **Yes.** Then a glass is hot only in the very minute it is poured.
- Can a glass and a customer share a minute? **Yes.** Their order in the list decides.
- How big are the minutes? **From 0 to `10^9`.** The difference `t − g` fits in an `int`, but we use 64 bits to be safe in every language.
- How many events? **Up to 60000.** At least one is a customer.

### Questions about the output

- How many lines? **One per customer**, in order.
- What does a line hold? The **minute the glass was poured**, not the customer's minute, or `-1`.

> **Note:** A sold glass leaves the tray too. A queue that only throws away cold glasses, and only reads the front for a sale, would sell the same glass twice.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
h = 5: G 1, G 2, G 3, C 4, C 8, G 10, G 12, C 17, C 17   ->  1, 3, 12, -1
```

**Why this example?** It is the first sample. The customer at minute 8 meets one cold glass and then a glass that is **exactly** `h` minutes old, which is still hot. The customer at minute 17 meets a cold glass that was poured after an earlier sale. The last customer finds the tray empty.

```text
h = 0: C 5, G 5, C 5, G 6, G 6, C 7   ->  -1, 5, -1
```

**Why this example?** It is the second sample. The first customer comes before any glass. The glass of minute 5 is poured before the second customer of minute 5, so it is 0 minutes old and hot. At minute 7 **two** glasses have gone cold at once, so the code must throw away more than one glass for one customer.

```text
h = 10: G 1, G 2, G 3, C 3, C 3, C 3, C 3   ->  1, 2, 3, -1
```

**Why this example?** No glass ever goes cold. Each customer must get a different glass, oldest first, and the fourth finds none. It checks that a sold glass really leaves the tray.

Some observations:

- The tray line is in pouring order, so it is sorted by minute from front to back.
- The cold glasses are always at the front, because the oldest glasses go cold first.
- A cold glass stays cold for ever, because time only moves forward.
- So every glass is pushed once and popped once at most: sold, thrown away, or left on the tray at the end.

### Brute force

The direct idea: keep all glasses in a list. For each customer, remove every cold glass from the list, then find the oldest glass left and sell it.

```python
tray = [g for g in tray if t - g <= h]
if tray:
    best = min(range(len(tray)), key=lambda i: (tray[i], i))
    out.append(tray.pop(best))
else:
    out.append(-1)
```

It is correct, and it is our judge for testing. But each customer looks at the whole tray. With 30000 glasses still hot and 30000 customers, that is about `9 · 10^8` steps, and `tray.pop(best)` from the middle of a list costs more on top. Far too slow for 60000 events.

### Optimal

Let's keep the tray as a **queue** of pouring minutes: an array `glasses` and an index `head` of the front glass. The glasses still on the tray are `glasses[head], glasses[head + 1], …`.

- **`G t`**: append `t` at the back.
- **`C t`**: while the queue is not empty and the front glass is cold (`t − glasses[head] > h`), throw it away: `head += 1`. Then, if the queue is empty, the answer is `-1`. Else the answer is `glasses[head]`, and we sell it: `head += 1`.

```python
def serve_customer(t):
    global head
    while head < len(glasses) and t - glasses[head] > h:
        head += 1
    if head == len(glasses):
        return -1
    got = glasses[head]
    head += 1
    return got
```

Why is it right? The front glass is the oldest on the tray. If it is cold, it can never be sold again, so throwing it away loses nothing. When the front glass is hot, every glass behind it is younger, so also hot, and the front one is the oldest hot glass: exactly the one Bhola sells.

Why is it fast? Each glass enters once, with `G`. It leaves once at most, either by the `while` (thrown away) or by the sale. So all the `while` loops in the whole day turn at most `n` times in total. Every event costs `O(1)` amortized, and the day costs `O(n)`.

Now let's hand run the first sample with `h = 5`. We write the queue (the glasses from `head` on) after each event:

```text
event   queue after      note
G 1     [1]
G 2     [1, 2]
G 3     [1, 2, 3]
C 4     [2, 3]           front 1 is 3 old: hot, sold -> 1
C 8     []               front 2 is 6 old: thrown; front 3 is 5 old: hot, sold -> 3
G 10    [10]
G 12    [10, 12]
C 17    []               front 10 is 7 old: thrown; front 12 is 5 old: hot, sold -> 12
C 17    []               empty -> -1
```

Five glasses were pushed, three were sold and two thrown away: 5 pops for 5 pushes. The answers are `1 3 12 -1`.

And the second sample with `h = 0`:

```text
event   queue after      note
C 5     []               empty -> -1
G 5     [5]
C 5     []               front 5 is 0 old: hot, sold -> 5
G 6     [6]
G 6     [6, 6]
C 7     []               front 6 is 1 old: thrown; next 6 also thrown; empty -> -1
```

The last customer throws away two glasses in one `while` loop. That is the case where a single `if` instead of `while` goes wrong.

Let's also count the work in the worst case, to see the amortized argument with numbers. Say Bhola pours 30000 glasses in the morning and then nobody comes for an hour, so all of them go cold. The first customer after the break runs the `while` loop 30000 times: one very expensive event. But after that the tray is empty. The next 29999 customers each do one or two steps. In total the loop turned 30000 times for 30000 glasses, not 30000 times for every customer. That is exactly what "each glass leaves at most once" promises.

Two other plans come to mind. The first is to **sort** or use a **heap** of the glasses by minute. But the glasses already arrive in minute order, so the queue is sorted for free. A heap would only add a `log n` factor.

The second plan is a **stack**: sell the newest glass, which is always the hottest. It never sells a cold glass, so it looks safe. But it breaks the rule in the story. In the first sample the customer of minute 4 would get the glass of minute 3, not 1. The order check catches this: the story says "oldest", so it is a queue.

> **Note:** Throwing items away from the front "while they are stale" is the same move as in a monotonic deque, which drops indices that left the window. Here nothing is ever dropped from the back, so a plain queue is enough.

Now the wrong turns. Each one is a mistake learners really make.

**Wrong turn 1: newest first.** Someone keeps the glasses in a stack and sells the top. In the first sample the first answer becomes 3 instead of 1. **Lesson: "oldest", "first come" and "in the order they came" all mean a queue. Do the order check before you code.**

**Wrong turn 2: `<` instead of `≤`.** Someone writes the hot test as `t − g < h`, or throws away when `t − g >= h`. Then a glass exactly `h` minutes old is thrown away. In the first sample the customer of minute 8 gets `-1` instead of 3. **Lesson: copy the comparison from the statement exactly, and test the case where the difference equals `h`.**

**Wrong turn 3: `if` instead of `while`.** Someone throws away at most one cold glass per customer. When two glasses went cold at once, the second cold glass is sold. In the second sample the last customer gets 6 instead of `-1`. **Lesson: "throw away every cold glass" is a loop. One stale item at the front says nothing about the next one.**

**Wrong turn 4: the sold glass stays.** Someone throws cold glasses away correctly but only **reads** the front glass for a sale. Then the next customer gets the same glass again. In the third example above, all four customers get the glass of minute 1. **Lesson: a sale is a pop, not a peek.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is a new glass added at the **back**? Yes.
- Does the cold loop check that the queue is not empty **before** reading the front? Yes.
- Is "cold" exactly `t − g > h`, the opposite of `t − g ≤ h`? Yes.
- Is it a `while`, not an `if`? Yes.
- Does a sale move `head` forward? Yes.
- Does an empty queue give `-1`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Look at how each glass is pushed once and leaves once, either thrown away or sold.

[[visual:tapri-chai-dry-run]]

### What is the time complexity?

`G` is `O(1)`. A customer's `while` loop can run many times, but each turn throws away one glass, and each glass is thrown away at most once in the whole day. So all events together cost `O(n)`. The time complexity is `O(n)`. The brute force is `O(n²)` in the worst case.

### What is the space complexity?

The array holds every glass poured: `O(n)`. With a ring buffer or a deque that frees the front, the memory is only the glasses on the tray, but `O(n)` is fine here.

### Interesting observations

- The queue is sorted by pouring minute for free, because the input comes in time order. That is why the cold glasses are exactly a prefix of the queue.
- Using an index `head` instead of really deleting from the front keeps every step `O(1)` in every language. In Python, `list.pop(0)` would be `O(n)` each time.
- If minutes could go down, a cold glass could be hot again for an earlier customer, and throwing it away would be wrong. The rule "minutes never go down" is what makes lazy removal safe.
- The answer to a customer depends only on the glasses poured before him and the customers before him. The whole day is one left-to-right pass.
- With `h = 0`, a glass can only be sold in the minute it was poured, and only to a customer who comes after it in the list.
- When `h` is huge, no glass ever goes cold, and the problem becomes a plain queue: customers get the glasses in pouring order until the tray runs out. When `h` is tiny, most glasses are thrown away. The same code handles both ends without any special case.

### How to test it yourself

Use the brute force as a judge and compare on many small random cases: up to 30 events, small `h`, and minutes that repeat often, so that glasses go cold in batches and some are exactly `h` minutes old. Add cases with customers before any glass, many customers in one minute, and `h = 0`. Finally run one big rush test, with thousands of glasses going cold at once, and time it: a correct but slow version shows up there.

### Common mistakes

- Selling the newest glass instead of the oldest.
- `<` instead of `≤` in the hot test.
- `if` instead of `while` when throwing cold glasses away.
- Reading the front for a sale without removing it.
- Reading the front of an empty queue.
- `list.pop(0)` in Python inside the loop.

### Edge cases our tests check

A customer before any glass; `h = 0`; a glass exactly `h` minutes old; a glass and a customer in the same minute, in both orders; many glasses going cold for one customer; more customers than glasses; no glass ever cold; and 60000 events in long rush hours.

### Interview follow-ups

- "Also print how many glasses Bhola threw away in the whole day." Count the turns of the `while` loop. The count is at most the number of glasses.
- "A customer may ask for `k` glasses at once." Throw away the cold ones, then pop up to `k` from the front. Every glass behind the front is younger, so all of them are hot. The amortized count still holds.
- "There are two kinds of chai, and a customer asks for one kind." Keep one queue per kind. Each queue is still in time order, so the same loop works on it.
- "Bhola wants to know, at each customer, how many hot glasses are on the tray." After the `while` loop, every glass from `head` to the back is hot, so the answer is just the length of the queue.
- "Customers come in any order of minutes." Then a cold glass may be needed again for an earlier customer. Sort the events by minute first, keeping the list order for ties, and then run the same code.

**Reflection: when a story serves "the oldest one that is still good", keep a queue in arrival order and throw stale items off the front while they are stale. Since time only moves forward, each item leaves once, and the whole day is `O(n)`.**
