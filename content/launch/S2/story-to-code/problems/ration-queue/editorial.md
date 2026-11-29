## Problem

**People reach a single ration counter at times `a_1 ≤ a_2 ≤ ... ≤ a_n`, and each person takes `s` minutes. We must return every person's finish time from `finishTimes(arrive, s)`, and the longest wait (`finish − arrival − s`) from `longestWait(arrive, finish, s)`.**

```text
Input              Output
6 4                4 8 12 16 20 29
0 1 2 10 11 25     6
```

The first five people keep the counter busy without a break until `20`. Person 3 arrived at `2` but started only at `8`, a wait of `6`. Person 6 arrives at `25`, after the counter is already free, so they start at `25`, not at `20`.

## Understand The Problem

Let's not jump to code. This is a story about time passing, and in such stories the easy-looking rule ("everyone waits for the one before") is only half true. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- **Input:** `n` and `s`, then `n` arrival times in line order. The times **never go down**.
- **Output, line 1:** `n` finish times, one per person, in line order.
- **Output, line 2:** **one** number, the longest wait.
- **Rule 1:** one counter, one person at a time, in line order.
- **Rule 2:** a person starts only when **both** things are true: they are there, and the counter is free. This is important: the start time is not always the arrival time, and it is not always the previous finish time.
- **Rule 3:** the counter can sit **idle** if nobody is there.
- **Rule 4:** wait = `finish − arrival − s`, which is the same as `start − arrival`.

The village, the wheat and the token machine are decoration. The maths is: times, one server, a fixed service time.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<long long> finishTimes(const vector<long long>& arrive, long long s) {
    // for each person in order: when do they start? then finish = start + s
}

long long longestWait(const vector<long long>& arrive, const vector<long long>& finish, long long s) {
    // the biggest finish[i] - arrive[i] - s
}
```

We don't know how to find the start time yet. But we know there are two jobs, the first job builds an array, and the second job reads it.

### Questions about the people

- Can the line be empty? **No**. At least 1 person.
- How many? **Up to 5 · 10^4.**
- Can two people arrive at the same minute? **Yes**. They are served in input order.
- Are the arrivals sorted? **Yes**. The times never go down, so the input order is the line order.

### Questions about the times

- Can an arrival be `0`? **Yes**. The machine starts at `0`.
- How big can an arrival be? **Up to 10^9.**
- How big can `s` be? **Up to 10^9**, and at least `1`.
- How big can a finish time get? If all `5 · 10^4` people arrive at `10^9` and each takes `10^9`, the last one finishes at `10^9 + 5 · 10^4 × 10^9`, about **`5 · 10^13`**.

> **Note:** Every single input number fits in a 32-bit `int`. Only the **sum** does not. This is the most common overflow trap: reading the input works, the code looks fine, and the numbers break only once they add up. Look at what you compute, not only at what you read.

### Questions about the output

- Can the longest wait be `0`? **Yes**, when every person finds the counter free.
- Can a wait be negative? **No**. Nobody starts before they arrive. If our code ever makes a negative wait, it has a bug.

### More questions

- Does the counter ever stop early, or skip a person? **No**. Everyone is served.
- Is `s` the same for everyone? **Yes**. One number for the whole day.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. Each line shows `arrival -> start -> finish` for one person.

```text
s = 5, arrivals 10 10 10
  10 -> 10 -> 15
  10 -> 15 -> 20
  10 -> 20 -> 25      finish 15 20 25, longest wait 10
```

**Why this example?** Everyone comes together, so the line is as long as it can be. Each person starts when the one before finishes. This is the "pure queue" case.

```text
s = 5, arrivals 0 6 20
   0 ->  0 ->  5
   6 ->  6 -> 11
  20 -> 20 -> 25      finish 5 11 25, longest wait 0
```

**Why this example?** The opposite case: every person comes after the counter is free. Nobody waits, and the counter is idle between people. The start is always the arrival.

```text
s = 10, arrivals 0 1 50 51
   0 ->  0 -> 10
   1 -> 10 -> 20
  50 -> 50 -> 60
  51 -> 60 -> 70      finish 10 20 60 70, longest wait 9
```

**Why this example?** Two bursts with an idle gap between them. Inside a burst people queue; after the gap the counter has to wait for the next person. One rule has to handle both.

```text
s = 10, arrivals 0 0 0 100 105
waits 0 10 20 0 5      longest wait 20 (person 3, not the last)
```

**Why this example?** The longest wait is in the middle. A solution that only checks the last person, or the last burst, gets it wrong.

> **Note:** For any story about time, draw a timeline on paper: one line for the clock, a tick for each arrival, and a bar of length `s` for each person at the counter. Writing and drawing by hand is slower than reading, and that is why it sticks: the gaps and the overlaps become something you can see.

We will use the first sample, `s = 4` and arrivals `0 1 2 10 11 25`, for our hand run. It has a queue that builds up, a person who joins the queue late (`10`, `11`), and one person who comes after an idle gap (`25`). It has only six people, small enough to keep in our head.

Some observations:

- A person's start is **the later of two times**: their arrival, and the moment the counter gets free.
- The counter gets free when the **previous** person finishes. Because people are served in order, nobody earlier can still be at the counter.
- So the start of person `i` depends only on `a[i]` and `finish[i − 1]`. We never need to look further back.
- The finish times always go up: each one is at least `s` more than the one before.
- The answer must read every arrival once, so we cannot do better than `O(n)`.

### Brute force

Let's start from the most direct reasoning. For person `i`, ask: "When is the counter busy until?" It is busy until the latest finish time among everyone before `i`. So look back at all of them.

Starting from index 0 on our example:

- Person 0: nobody before, so the counter is free at `0`. Start `max(0, 0) = 0`, finish `4`.
- Person 1: the latest finish before is `4`. Start `max(1, 4) = 4`, finish `8`.
- Person 2: the latest finish among `4, 8` is `8`. Start `max(2, 8) = 8`, finish `12`.
- Person 3: the latest among `4, 8, 12` is `12`. Start `12`, finish `16`.
- Person 4: latest `16`. Start `16`, finish `20`.
- Person 5: latest `20`. Start `max(25, 20) = 25`, finish `29`.

```python
for i in range(n):
    busy_until = 0
    for j in range(i):
        if finish[j] > busy_until:
            busy_until = finish[j]
    start = arrive[i] if arrive[i] > busy_until else busy_until
    finish.append(start + s)
```

This gives the right answer. But for each person it scans everyone before them, so the time is `O(n^2)`. With `n = 5 · 10^4` that is about `1.25 · 10^9` steps, which is too slow for a one-second limit.

### Optimal

What is the target? The lesson's table says: for `n` up to about `10^5`, aim for one pass, `O(n)`. So which boxes could help?

- `O(n log n)`: sorting. But the arrivals are already in order, and sorting will not tell us when the counter is free.
- `O(n)`: one pass where each step is `O(1)`. This needs a small piece of **state** that we carry from one person to the next.

Our observations already point at that state. The brute force searched for "the latest finish so far", but the finish times always go up, so the latest one is simply the **previous** one. Let's keep it in one variable, `free`: the time the counter is next free.

So the rule in one line is an equation:

```text
start[i]  = max(a[i], free)
finish[i] = start[i] + s
free      = finish[i]
```

Let's run it by hand on our example, starting from index 0, with `free = 0`:

- `i = 0`: `a[0] = 0`, `free = 0`. `start = max(0, 0) = 0`, `finish[0] = 4`, now `free = 4`. Wait `0`.
- `i = 1`: `a[1] = 1`, `free = 4`. `start = 4`, `finish[1] = 8`, `free = 8`. Wait `4 − 1 = 3`.
- `i = 2`: `a[2] = 2`, `free = 8`. `start = 8`, `finish[2] = 12`, `free = 12`. Wait `6`.
- `i = 3`: `a[3] = 10`, `free = 12`. `start = 12`, `finish[3] = 16`, `free = 16`. Wait `2`.
- `i = 4`: `a[4] = 11`, `free = 16`. `start = 16`, `finish[4] = 20`, `free = 20`. Wait `5`.
- `i = 5`: `a[5] = 25`, `free = 20`. `start = max(25, 20) = 25`, `finish[5] = 29`. Wait `0`.

Finish times `4 8 12 16 20 29`, and the biggest wait is `6`. That matches the expected output.

Why start `free` at `0`? Because every arrival is at least `0`, `max(a[0], 0)` is always `a[0]`: the first person never waits. We could also handle person 0 on its own, but one starting value keeps the loop the same for everyone.

Now the second function. Each wait is `finish[i] − a[i] − s`. We keep the biggest, starting from `0` (a wait is never negative, and with at least one person the answer is at least `0`).

```python
def finish_times(arrive, s):
    n = len(arrive)
    finish = [0] * n
    free = 0
    for i in range(n):
        start = max(arrive[i], free)
        finish[i] = start + s
        free = finish[i]
    return finish
```

Now let's look at the wrong turns. There are three, and each one is a real first try.

**Wrong turn 1: start at the arrival.** The first idea many people write is `finish[i] = a[i] + s`. On our example it gives `4 5 6 14 15 29`. Person 2 "finishes" at `5`, but the counter was busy with person 1 until `4` and then with person 2 until `8`, so this person is being served by a second counter that does not exist. The longest wait comes out `0`. **Lesson: one counter means the people depend on each other; a formula that treats each person alone has lost a rule.**

**Wrong turn 2: start at the previous finish.** The fix many people try next is `start = finish[i − 1]` for everyone after the first. On our example this works for persons 1 to 4, and then gives person 5 a start of `20`. But person 5 arrives at `25`! The code serves them five minutes before they come. The finish times come out `4 8 12 16 20 24`. **Lesson: a rule found on a busy example must be checked on a quiet one. "Both must be true" means `max`, not just one side.**

**Wrong turn 3: right logic, `int` times.** With `s = 10^9` and three people at `0`, the finish times are `10^9`, `2 × 10^9`, `3 × 10^9`. The first two fit in an `int`; the third wraps around to `−1294967296` in Java. The code is correct on paper and wrong on the machine. **Lesson: check the size of every value you compute. Here each input fits, but `free` and `finish` grow with every person.**

Let's recap what we found:

1. A person starts at the later of their arrival and the time the counter is free.
2. The counter is free when the previous person finishes, so one variable `free` is enough.
3. Every time variable is 64-bit.

Here is the plan as pseudocode:

```text
free = 0
for i = 0 .. n - 1:
    start = max(a[i], free)
    finish[i] = start + s
    free = finish[i]
best = 0
for i = 0 .. n - 1:
    best = max(best, finish[i] - a[i] - s)
```

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is `free` updated **after** `finish[i]` is set, inside the loop? Yes.
- Does the start use `max`, so both "arrived" and "free" are true? Yes.
- Are `free`, `start`, `finish` and the wait all 64-bit? Yes, `long long` in C++, `long` in Java.
- Does `best` start at `0`, not at the first wait or at a huge negative number? Yes. Both work, but `0` is clearer.
- Do we print the finish times on one line and the wait on the next? Yes, the harness does it.

[[code-tabs]]

Notice how short this part is. The real work was in finding the one rule that handles both a busy counter and an idle one.

## Testing / Reflection

Let's watch the code on the first sample, step by step: for each person we see the arrival, the time the counter is free, the start, the wait and the finish.

[[visual:ration-queue-dry-run]]

### What is the time complexity?

`finishTimes` makes one pass, and each step is a `max`, an addition and two stores, so it is `O(n)`. `longestWait` is another pass, also `O(n)`. Together the time complexity is `O(n)`, compared with `O(n^2)` for the brute force.

### What is the space complexity?

`O(n)` for the array of finish times we return. Apart from that, only a few variables: `free`, `start`, `best`.

### Quick checks on any output

Before we trust an output, a few checks catch most bugs, even without knowing the right answer:

- `finish[0]` must be `a[0] + s`, because the first person never waits.
- Each finish time must be **at least `s` more** than the one before, because the counter does one person at a time.
- Each finish time must be **at least `a[i] + s`**, because nobody starts before they arrive.
- If the gap between two arrivals is always `s` or more, every wait must be `0`.
- If everyone arrives at the same minute, the longest wait must be `(n − 1) × s`.

The second wrong turn breaks the third check, and the first wrong turn breaks the second one. Checks like these are cheap, and they are also a good way to test your own code on random inputs.

### Interesting observations

- The brute force searched for "the latest finish so far". Because the finish times only go up, that latest one is always the previous one. **An order in the data can turn a search into a single variable.**
- `max(a, b)` is how code says "wait until both are ready". The same shape appears in many timing problems.
- The wait could also be computed inside the first loop as `start − a[i]`. We kept two functions so each one does one job, and because the story defines the wait as `finish − arrival − s`.
- The counter's idle time is the other side of the same coin: before person `i` it is `max(0, a[i] − free)`.

### Common mistakes

- Starting every person at their arrival (no queue).
- Starting every person at the previous finish (no idle gaps).
- Keeping the times in an `int`.
- Updating `free` before computing `start`, which makes every start use the wrong value.
- Checking only the last person's wait.

### Edge cases our tests check

One person; two people at the same minute; everyone at the same minute; people who arrive exactly when the counter gets free; idle gaps before every person; two bursts with a gap; the longest wait in the middle of the line; `s = 10^9` with finish times far past `2^31 − 1`; and `5 · 10^4` people.

### Related problems

In this chapter, `parking-fee` also works with times that are turned into one number before any maths, and `phone-plan-choice` uses the same habit of multiplying the biggest values before choosing a type.

### Interview follow-ups

- "Each person needs a different time `s_i`." The same loop works with `finish[i] = start + s[i]`.
- "There are two counters." Now the next free counter is the one that frees up first, so you keep two `free` values and pick the smaller one each time.
- "Print the total idle time of the counter." Add `max(0, a[i] − free)` before each start.

**Reflection links a new idea to an old one: the running maximum from earlier chapters becomes a running "free at" time here, and one variable that remembers the past replaces a loop that searched it again and again.**
