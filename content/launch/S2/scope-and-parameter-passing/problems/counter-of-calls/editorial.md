## Problem

**For every day, count the vehicles faster than the speed limit. The count lives in one global counter `rings`: `newDay()` sets it to `0`, and `ring(speed, limit)` adds `1` when `speed > limit`.**

```text
Input                Output
2                    2
5 60                 3
72 55 60 81 40
4 40
41 39 50 45
```

On day 1 only `72` and `81` are above `60`; the vehicle at exactly `60` does not count. On day 2 the counter starts again from `0`, and `41`, `50` and `45` are above `40`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Do the test cases share any state?" is a question many people forget, and it is exactly the bug this problem is about.

Let's break the statement into its **key parts**:

- The input has **`t` days**. Each day is a separate question with its own answer.
- One variable, **`rings`**, is declared **outside every function**. That makes it a **global**: every function can see it, and it lives for the whole program.
- We write **two small functions** that change that one global box. `main` is already written: it calls them and prints `rings`.

Before any logic, let's write the shape of the code:

```cpp
int rings = 0;

void newDay() {
    // set the counter back to 0
}

void ring(int speed, int limit) {
    // add 1 to the counter when speed > limit
}
```

We don't know the bodies yet. But we know the most important thing: **neither function declares a new `rings`**. Both use the one that already exists.

### Questions about the input

- Can a day have no vehicles? **No**, every day has at least `1`.
- Can `speed` equal `limit`? **Yes**, and then the alarm does **not** ring.
- How many vehicles in all? **At most `10^5`**, over all days together.
- Can the count pass 2^31 − 1? **No**, it is at most `10^5`, so `int` is fine.

### Questions about the output

- One line per day, in order.
- A quiet day prints `0`. It is a real answer, not an empty line.

> **Note:** "Exactly at the limit" is the small detail that decides `>` versus `>=`. Read the statement for the word "faster": `72 > 60` rings, `60 > 60` does not.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 50
51        ->  1
```

**Why this example?** It is the smallest day with an alarm: one vehicle, just above the limit.

```text
1 5
6
1 5
6         ->  1 then 1
```

**Why this example?** The same day twice. The answer must be `1` both times. If the counter is not reset, the second day prints `2`, because it still holds day 1's alarm.

```text
5 60
72 55 60 81 40   ->  2
```

**Why this example?** It has vehicles above, below and exactly at the limit, so it checks the comparison. We use the full first sample, with both days, for the hand run.

Some observations:

- Each call of `ring` sees **one** vehicle. It cannot count by itself; it needs a box that **survives between calls**. A local variable is born and destroyed in every call, so it cannot be that box. A global can.
- The global lives for the whole program, across days. So something must clear it when a new day starts. That is the job of `newDay`.

### Brute force

Forget the functions for a moment. For each day, collect the speeds above the limit and count them:

```python
over = [s for s in speeds if s > limit]
print(len(over))
```

This is correct. But the camera software is built around `newDay` and `ring`: one call per vehicle, as the vehicles arrive. The brute force needs the whole day's list first, so it does not fit how the program works.

### Optimal

Let the two functions share the global counter:

```python
rings = 0

def new_day():
    global rings
    rings = 0

def ring(speed, limit):
    global rings
    if speed > limit:
        rings += 1
```

Let's run it by hand on the first sample, starting from day 1:

- `new_day()`: `rings = 0`.
- `ring(72, 60)`: `72 > 60`, so `rings = 1`.
- `ring(55, 60)`: no.
- `ring(60, 60)`: `60 > 60` is false, no.
- `ring(81, 60)`: yes, `rings = 2`.
- `ring(40, 60)`: no. `main` prints `2`.
- `new_day()`: `rings = 0` again.
- `ring(41, 40)`, `ring(50, 40)`, `ring(45, 40)` ring; `ring(39, 40)` does not. `main` prints `3`.

A wrong turn worth seeing: a common first try writes `int rings = 0;` as the first line of `ring`. It compiles. But now `rings` inside `ring` is a **new local variable** that **hides** the global one. It starts at `0` on every call, becomes `1`, and dies when the call ends. The global never changes, and `main` prints `0` every day. **Lesson: writing a type in front of a name makes a new box. To use a box that already exists, write only its name.**

Python has its own version of this trap. If a function **assigns** to `rings` without the line `global rings`, Python decides that `rings` is local to that function. Then `rings += 1` tries to read a local that has no value yet, and the program crashes with `UnboundLocalError`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is there **no** type in front of `rings` inside the functions? Yes.
- Does `newDay` reset to `0`? Yes, and `main` calls it at the start of every day.
- Is the test `speed > limit`, not `>=`? Yes.
- In Python, do both functions start with `global rings`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the global counter on the first sample: every reset, every alarm and every print.

[[visual:counter-calls-dry-run]]

### What is the time complexity?

Each vehicle costs one call with one comparison, `O(1)`. Over all days the time complexity is `O(sum of n)`.

### What is the space complexity?

`O(1)` extra: one global counter, whatever the input size.

### Interesting observations

- A global is the right tool when **many calls must share one value**, like this counter. For everything else, parameters and return values are clearer.
- Global state carries over **between test cases**. Whenever a program handles `t` cases, ask: what must be reset before the next one?
- C++ and Java let a function change a global just by naming it. Python asks you to say `global` first, so that a change to a global is never an accident.

### Common mistakes

- Declaring `int rings = 0;` inside `ring`. The global stays `0`.
- Forgetting to reset in `newDay`. Day 2 adds to day 1.
- Using `>=`. Vehicles exactly at the limit ring by mistake.
- In Python, forgetting `global rings`. The program crashes.

### Edge cases our tests check

Vehicles exactly at the limit, a quiet day between busy days, the same day repeated, a first day with many alarms followed by quiet days, `10^4` short days, and one long day of `10^5` vehicles where every vehicle rings or none does.

### Interview follow-ups

- "Count the alarms for each speed band (above `60`, above `80`)." Keep one global counter per band, and reset them all in `newDay`.
- "Can you do it without a global?" Yes: pass the counter by reference, `void ring(int speed, int limit, int& rings)`, or let `ring` return `1` or `0` and add it up in `main`.

**Reflection links a new idea to an old one: scope is just the rule of who can see which box, and a global is the one box everybody can see.**
