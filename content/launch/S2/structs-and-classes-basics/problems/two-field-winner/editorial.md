## Problem

**Runners are records: a name, points and a time. The winner has the most points; on equal points, the smallest time; still equal, the first in the input. Print the winner's name. Write `beats` and `winnerIndex`.**

```text
Input          Output
5              Tanya
Ritu 8 540
Sahil 10 600
Tanya 10 575
Uday 9 500
Vani 10 575
```

Sahil, Tanya and Vani share the most points, `10`. Tanya and Vani have the smallest time, `575`. They are still equal, so the first of them, Tanya, wins.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. With two fields, ask "which field decides first, and which way is better for each?"

Let's break the statement into its **key parts**:

- We get `n` **runners**. Each runner is **one record** with three fields: `name`, `points` and `time`.
- **Points** decide first, and **more** is better.
- **Time** decides only when the points are equal, and **less** is better. This is important: the two fields point in opposite directions.
- A **full tie** (same points, same time) goes to the runner who comes **first**.
- We print only the **name**, and the function returns an **index**.

Before any logic, let's write the shape of the code:

```cpp
struct Runner {
    string name;
    int points;
    int time;
};

bool beats(const Runner& a, const Runner& b);
int winnerIndex(const vector<Runner>& runners);
```

We don't know the bodies yet. But the plan is clear: `beats` holds **all** the rules for comparing two records, and `winnerIndex` is the topper loop that calls it.

### Questions about the list

- Can the list be empty? **No**. There is at least `1` runner.
- How long can it be? **Up to 2·10^4 runners.**
- Is it sorted? **No**. The winner can be anywhere.

### Questions about the fields

- Can points be `0`? **Yes**. Points go from `0` to `1000`.
- Can time be `0`? **No**. Time goes from `1` to `10^5` seconds.
- Can two runners have the same points and the same time? **Yes**. That is the full tie.

> **Note:** Write the rule for two records first, as a function. A loop over the list is easy once "a is better than b" is exact.

### Questions about the output

- One line: the winner's name. There is always a winner.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Priya 9 500, Sonu 8 100, Tara 7 50   ->  Priya
```

**Why this example?** Priya is the slowest, but she has the most points. Time matters only when the points are equal.

```text
Gopal 5 300, Hema 5 200, Indu 5 100   ->  Indu
```

**Why this example?** Everyone has the same points, so time decides, and the fastest runner is the last one. A code that looks only at points prints Gopal.

```text
Ritu 8 540, Sahil 10 600, Tanya 10 575, Uday 9 500, Vani 10 575   ->  Tanya
```

**Why this example?** It has all three rules in one list: points decide between Ritu and Sahil, time decides between Sahil and Tanya, and the input order decides between Tanya and Vani. We will use it for the hand run.

Some observations:

- We must look at **every** runner.
- Comparing two runners needs **two** checks in a fixed order: points, then time.
- If `beats` is strict on both fields, a full tie gives `false`, and the first runner stays by itself.

### Brute force

The most direct idea: a runner is the winner if **nobody beats them**. Check every runner against every other runner, and print the first one that no one beats.

```python
for i in range(n):
    beaten = False
    for j in range(n):
        if beats(runners[j], runners[i]):
            beaten = True
    if not beaten:
        print(runners[i].name)
        break
```

This is correct: the first unbeaten runner is exactly the first of the fully tied best runners. But it compares every pair, `O(n^2)`, which is about `4·10^8` steps for `2·10^4` runners.

### Optimal

Let's do it in one pass, like the topper. First the comparison:

```python
def beats(a, b):
    if a.points != b.points:
        return a.points > b.points
    return a.time < b.time
```

Then keep `best`, the **index of the best runner so far**, starting at `0`, and move it only when the new runner beats the best one.

```python
def winner_index(runners):
    best = 0
    for i in range(1, len(runners)):
        if beats(runners[i], runners[best]):
            best = i
    return best
```

Let's run it by hand on the third example, starting from index `0`:

- `best = 0`: Ritu, `8` points, `540` seconds.
- `i = 1`: Sahil, `10` and `600`. Points differ: is `10 > 8`? Yes. `best = 1`. His bigger time does not matter.
- `i = 2`: Tanya, `10` and `575`. Points are equal, so look at time: is `575 < 600`? Yes. `best = 2`.
- `i = 3`: Uday, `9` and `500`. Points differ: is `9 > 10`? No. `best` stays `2`, even though Uday is the fastest.
- `i = 4`: Vani, `10` and `575`. Points equal, is `575 < 575`? No. `best` stays `2`. This is the full tie.
- The function returns `2`, and we print `Tanya`.

A wrong turn worth seeing: a first try often writes `if (!beats(runners[best], runners[i])) best = i;`, which reads like "if the best is not better, take the new one". But on a full tie the best is not better, so `best` moves to Vani. **Lesson: "not worse" is not the same as "better". Move only on strictly better.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `beats` check points first, and time only when the points are equal? Yes.
- Is it `a.points > b.points` but `a.time < b.time`? Yes: more points, less time.
- Are both comparisons strict? Yes, so a full tie returns `false`.
- Does the loop start at `i = 1` with `best = 0`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each runner, whether it beats the best one, and the moves of `best`.

[[visual:two-field-dry-run]]

### What is the time complexity?

We call `beats` once for each runner after the first, and `beats` does at most two comparisons. So the time complexity is `O(n)`.

### What is the space complexity?

The list of records takes `O(n)`. The search needs only `O(1)` extra: the index `best` and the loop index.

### Interesting observations

- All the rules live in one small function. To change the rules, we change only `beats`.
- The same shape works for any number of fields: compare the first field; if equal, the second; if equal, the third.
- The input order rule needs no code at all: it comes free from strict comparisons.

### Common mistakes

- Comparing only the points.
- Writing `a.time > b.time`, as if time were a score to maximise.
- Using `!beats(best, i)` or `>=`, so the last fully tied runner wins.

### Edge cases our tests check

One runner, a full tie of everyone, more points against a much faster time, the fastest runner last, `20`-letter names, and `2·10^4` runners.

### Interview follow-ups

- "Rank all the runners." Use `beats` as the comparison of a sort; you will meet custom sorting in the next stage.
- "Add a third field, the age, smaller wins." Add one more `if` in `beats` before the last line.

**Reflection links a new idea to an old one: this is the topper loop again, and the only new part is that "better" now needs a small function of its own.**
