## Problem

**Days are numbered 0 (Monday) to 6 (Sunday). For each question, today is day `d` and we go `k` days forward, with `k` up to 10^18. Print the name of that day, using a function `dayAfter(d, k)` for the number and a function `dayName(d)` that returns the name as text.**

```text
Input                    Output
3                        Monday
0 0                      Sunday
4 9                      Monday
6 1000000000000000000
```

Monday plus 0 days is Monday. Friday plus 9 days is Sunday. Sunday plus 10^18 days is Monday.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here three questions matter: "Which day is 0?", "How big can `k` be?" and "What comes after the last day?"

Let's break the statement into its **key parts**:

- We get `t` **questions**, one per line, each with two numbers `d` and `k`.
- `d` is a **day number from 0 to 6**, and **0 is Monday**, not Sunday.
- `k` can be **0** and can be **as big as 10^18**.
- For each question we print **a name, not a number**: `Monday`, `Tuesday` and so on.
- The problem asks for **two working functions**. `dayAfter` does the counting and returns a number. `dayName` turns that number into text. This is new: until now our functions returned numbers or true/false; `dayName` **returns a piece of text**.

Before any logic, let's write the shape of the code:

```cpp
int dayAfter(int d, long long k) {
    // return the day number (0 to 6) k days after day d
}

string dayName(int d) {
    // return "Monday" for 0, ..., "Sunday" for 6
}
```

We don't know the bodies yet. But we know what goes in and what comes out, and that `solve()` will print `dayName(dayAfter(d, k))`.

### Questions about the input

- Can `d` be 6? **Yes**, Sunday.
- Can `k` be 0? **Yes**, and the answer is today.
- Can `k` be bigger than 7? **Yes**, much bigger: up to 10^18.
- Does `k` fit in a 32-bit `int`? **No.** An `int` stops at 2147483647. We need `long long` in C++ and `long` in Java.

> **Note:** The type of `k` is not a detail. In Java, `Integer.parseInt` on 10^18 throws an error and the program stops. In C++, reading 10^18 into an `int` fails and the rest of the input is lost.

### Questions about the output

- One name per line, in the order of the questions.
- Capital first letter, the rest small: `Wednesday`, not `wednesday`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4 9   ->  Sunday
```

**Why this example?** It is a simple random case. Friday plus 9 days: one full week brings us back to Friday, and 2 more days give Sunday.

```text
6 1   ->  Monday
```

**Why this example?** It is the edge of the week. Sunday is 6, and `6 + 1 = 7`, which is not a day number. The week must **wrap** back to 0, Monday.

```text
0 0   ->  Monday
```

**Why this example?** No days pass. It checks that `k = 0` gives today, and that our name table really starts with Monday.

We will use the first sample for our hand run: it has `k = 0`, a normal case, and a huge `k` that wraps.

Some observations:

- After **7** days we are back on the same weekday. So 7 days, 14 days or 700 days change nothing.
- That means only **what is left after full weeks** matters: `k % 7`, a number from 0 to 6.
- `d + k % 7` is at most `6 + 6 = 12`. One more `% 7` brings it back into 0 to 6.

### Brute force

The most direct idea: walk forward one day at a time, `k` times.

```python
day = d
for _ in range(k):
    day += 1
    if day == 7:
        day = 0
```

This is correct, and it is how we count on a calendar. But `k` can be 10^18. Even a billion steps per second would take more than 30 years. We need to skip the full weeks.

### Optimal

**The key insight: the week repeats every 7 days, so `k` days forward is the same as `k % 7` days forward.**

```python
def day_after(d, k):
    step = k % 7
    target = (d + step) % 7
    return target
```

Now the name. A function can return text as easily as a number. A chain of `if` and `return` is enough:

```python
def day_name(d):
    if d == 0:
        return "Monday"
    if d == 1:
        return "Tuesday"
    # ... and so on up to 5 ...
    return "Sunday"
```

Each `return` ends the function at once, so only one name comes back.

Let's run it by hand on the first sample, starting from the first question:

- `0 0`: `step = 0 % 7 = 0`, `target = (0 + 0) % 7 = 0`, `dayName(0)` is `Monday`.
- `4 9`: `step = 9 % 7 = 2`, `target = (4 + 2) % 7 = 6`, `dayName(6)` is `Sunday`.
- `6 1000000000000000000`: `step = 10^18 % 7 = 1`, `target = (6 + 1) % 7 = 0`, `dayName(0)` is `Monday`.

> **Note:** Taking `k % 7` first also keeps the numbers small. `d + k` with `k = 10^18` still fits in 64 bits, but `d + k % 7` is never more than 12, so we never have to think about it.

A wrong turn worth seeing: a common first try writes `d + k % 7` and stops there. Try `6 1`: it gives 7. With an `if` chain that ends in `return "Sunday"`, 7 falls through to the last line and prints `Sunday`, but the right answer is `Monday`. **Lesson: when a value must stay inside a range, check the biggest case. Here `6 + 6 = 12` shows that one more `% 7` is needed.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `k` read into `long long` / `long`? Yes.
- Is there a final `% 7`, so `target` is always 0 to 6? Yes.
- Does `dayName(0)` return `Monday`, and `dayName(6)` return `Sunday`? Yes.
- Does every path of `dayName` return a name? Yes: the last line returns `Sunday`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: how `k` shrinks, how the day wraps, and which name comes back.

[[visual:weekday-after-days-dry-run]]

### What is the time complexity?

Each question does two `%` operations and at most seven comparisons in `dayName`. So each question is `O(1)` and the time complexity is `O(t)` overall. The brute force is `O(k)` per question, which is hopeless for 10^18.

### What is the space complexity?

`O(1)` extra. The output text is `O(t)` names.

### Interesting observations

- `%` turns a straight line of days into a **circle** of 7. The same trick works for hours on a clock (`% 12`) or seats around a table.
- `dayName` shows that a function's return value can be **text**. The caller prints it like any other value.
- Splitting the job in two (the number, then the name) means each function can be tested on its own.

### Common mistakes

- Reading `k` into an `int`. Java crashes, C++ reads garbage.
- Starting the name table at Sunday because many calendars do. Every answer is then one day early.
- Forgetting the final `% 7`. Sunday plus one day prints `Sunday`.
- Typing a name wrong, like `Wedensday`. The judge compares letter by letter.

### Edge cases our tests check

Every day with `k = 0`, Sunday plus one day, whole weeks, every case where `d + k % 7` reaches 7 or more, `k` just past 2147483647, the largest `k = 10^18`, and 2·10^4 questions at a time.

### Interview follow-ups

- "Can you go backwards, `k` days before today?" Use `(d - k % 7 + 7) % 7`, so the result never goes below 0.
- "What if today is given as a name, not a number?" Write the opposite tool, `dayNumber(name)`, with the same kind of `if` chain.

**Reflection links a new idea to an old one: going around the week is just S1's `%`, and returning a name is just returning a value, only this time the value is text.**
