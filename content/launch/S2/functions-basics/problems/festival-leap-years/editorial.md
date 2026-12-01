## Problem

**For each year `y`, print YES if it is a leap year and NO if it is not. A year is leap if it is divisible by 4, except centuries, except multiples of 400. Write the rule as a function `isLeap(y)` that returns true or false.**

```text
Input          Output
3              YES
2024           NO
1900           YES
2000
```

2024 is divisible by 4 and is not a century, so YES. 1900 is a century and not a multiple of 400, so NO. 2000 is a multiple of 400, so YES after all.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. When a rule has "except" in it, ask for an example of each exception. Those examples become your first tests.

Let's break the statement into its **key parts**:

- We get `t` **years**, one per line.
- For each year we print **YES or NO**, in capital letters.
- The rule has **three layers**: divisible by **4** means leap, divisible by **100** takes that away, divisible by **400** gives it back.
- The problem asks for a function that **returns a true/false value** (a boolean). The function decides; `main` prints. This keeps the rule in one place.

Before any logic, let's write the shape of the code:

```cpp
bool isLeap(int y) {
    // return true if y is a leap year, else false
}
```

We don't know the body yet. But we know what goes in (one year), what comes out (true or false), and who uses the answer (`main`, to print YES or NO).

### Questions about the years

- Can a year be small, like 1 or 4? **Yes**. Year 4 is a leap year, year 1 is not.
- How big can it be? **Up to 10^9.** This fits in a 32-bit `int`.
- Can it be zero or negative? **No**.
- Is every multiple of 100 a non-leap year? **No**. Multiples of 400 are leap years.

> **Note:** "Divisible by" means the remainder is zero. In code, "`y` is divisible by 4" is `y % 4 == 0`. You learnt `%` in stage S1, and here it is the whole tool.

### Questions about the output

- One line per year, in the order of the input.
- Exactly `YES` or `NO`, never `Yes` or `true`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2024   ->  YES
```

**Why this example?** It is the simplest leap year: divisible by 4, not a century. Most leap years look like this.

```text
1900   ->  NO
```

**Why this example?** It is divisible by 4, so a solution that only checks `% 4` says YES. The century rule makes it NO.

```text
2000   ->  YES
```

**Why this example?** It is a century, so a solution that knows only the century rule says NO. The 400 rule makes it YES.

We will use `1900` for our hand run, because it is the year where the first two rules disagree.

Some observations:

- Every multiple of 400 is also a multiple of 100, and every multiple of 100 is also a multiple of 4. So the three groups sit **inside each other**, like boxes.
- That means the **most special** rule (400) must win over the less special ones.
- Each check is one `%` and one comparison, so one year is `O(1)`.

### Brute force

The most direct idea is an if-else ladder that asks the questions one by one. The trick is the order: ask the **most special** question first.

```python
if y % 400 == 0:
    print("YES")
elif y % 100 == 0:
    print("NO")
elif y % 4 == 0:
    print("YES")
else:
    print("NO")
```

This is correct. But it is correct only **because of the order**. Swap the first two lines and 2000 prints NO. The rule is hidden in the order, and the order is easy to break later.

### Optimal

Let's say the rule as one sentence instead: **a year is leap if it is divisible by 4 and not by 100, or if it is divisible by 400.** First we give each fact a name, then we join the names:

```python
def is_leap(y):
    by4 = y % 4 == 0
    by100 = y % 100 == 0
    by400 = y % 400 == 0
    return (by4 and not by100) or by400
```

Let's run it by hand on `1900`, line by line:

- `1900 % 4 = 0`, so `by4 = True`.
- `1900 % 100 = 0`, so `by100 = True`.
- `1900 % 400 = 300`, so `by400 = False`.
- `(True and not True) or False` is `(True and False) or False`, which is `False`.

`is_leap(1900)` returns `False`, and `main` prints `NO`. Now `2000`: `by4`, `by100` and `by400` are all `True`, so the `or by400` part makes the answer `True`, and `main` prints `YES`.

> **Note:** A function that returns a boolean reads like a question: `if is_leap(y)`. Give such functions a name that starts with `is` or `has`, so the `if` reads like English.

A wrong turn worth seeing: the first rule everyone remembers is "every 4 years", so the first try is `return y % 4 == 0`. It passes 2024 and 2000 and even 2023. It fails only on centuries like 1900 and 2100, which are rare, so a few random tests may not catch it. **Lesson: when a rule has exceptions, test each exception on purpose. A rare case is still a case.**

A second wrong turn is to get the 400 rule backwards and think that multiples of 400 are the "not leap" ones. Then 1900 says YES and 2000 says NO, the exact opposite of the truth. **Lesson: check each layer of the rule on one real example before you code it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `isLeap` return a value on **every** path? Yes, one `return` at the end.
- Is "divisible" written as `% d == 0`, not `/ d`? Yes.
- Is `by100` used with `not`, and `by400` joined with `or`? Yes.
- Does `main` print `YES` and `NO` in capitals? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the three checks inside `isLeap`, then the printed answer.

[[visual:leap-dry-run]]

### What is the time complexity?

Each year does three `%` operations and a few comparisons, so it is `O(1)` per year and the time complexity is `O(t)` overall.

### What is the space complexity?

`O(1)` extra: three boolean values for the current year.

### Interesting observations

- Naming the three facts (`by4`, `by100`, `by400`) turned a tricky ladder into one line you can read aloud.
- Because the groups sit inside each other, the ladder needs the special case first. The boolean version does not care about order.
- A boolean function can be reused: a calendar program, a "days in February" function, or a "days in a year" function can all call `isLeap`.

### Common mistakes

- Checking only `y % 4 == 0`, so 1900 is called leap.
- Forgetting the 400 rule, so 2000 is called not leap.
- In an if-else ladder, asking about 100 before 400.
- Writing `y / 4 == 0` instead of `y % 4 == 0`.
- Printing `Yes` or `True` instead of `YES`.

### Edge cases our tests check

The first years (1, 2, 3, 4), the first four centuries, centuries in a row (1700 to 2000), a century between two leap years (2096, 2100, 2104), only multiples of 400, the largest years near `10^9`, and long inputs of `5·10^4` years.

### Interview follow-ups

- "How many days does February have in year `y`?" Return `29` if `isLeap(y)`, else `28`.
- "How many leap years are there from 1 to `y`?" Count with division: `y / 4 - y / 100 + y / 400`.

**Reflection links a new idea to an old one: the `%` checks from stage S1 are now inside a function that answers a yes or no question, and the rest of the program just asks it.**
