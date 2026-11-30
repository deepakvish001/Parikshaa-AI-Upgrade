## Problem

**We get `n` match margins. Put the positive ones (wins) in one list and the negative ones (losses) in another, both in input order. A 0 is a draw and goes in neither. Print each list on its own line, or `EMPTY`.**

```text
Input              Output
7                  3 5 1
3 -2 0 5 -8 0 1    -2 -8
```

The wins are `3`, `5` and `1`. The losses are `-2` and `-8`. The two draws are left out.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the key question is about the value that is neither: "Where does 0 go?" The answer is **nowhere**, and one wrong sign (`>=` instead of `>`) breaks it.

Let's break the statement into its **key parts**:

- We get **one list** of margins.
- We build **two lists**: wins (`> 0`) and losses (`< 0`), each in **input order**.
- A **0** goes in **neither** list.
- An empty list prints the word **`EMPTY`**, not an empty line.
- The function fills **lists that the caller gives it**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void splitBySign(const vector<long long>& v,
                 vector<long long>& pos, vector<long long>& neg) {
    // add each value to pos or neg
}

string lineOf(const vector<long long>& w) {
    // values with single spaces, or EMPTY
}
```

The function returns nothing. Its answer travels back through `pos` and `neg`, which is why they carry the `&`.

### Questions about the margins

- Can a margin be 0? **Yes**: a draw.
- Can all margins be 0? **Yes**, and then both lines are `EMPTY`.
- How many margins? **From 1 to 10^5.**
- How big? **Between -10^9 and 10^9**, so `long long` / `long`.

> **Note:** "Do I know the size of each list?" **No.** We know `n`, the total, but not how it splits. That is exactly when a dynamic array is the right tool.

### Questions about the output

- Line 1 is the wins, line 2 is the losses, always two lines.
- An empty list prints `EMPTY`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 -2 0 5 -8 0 1   ->  3 5 1 / -2 -8
```

**Why this example?** It has wins, losses and two draws mixed together. It is small enough to run by hand.

```text
4 0 9   ->  4 9 / EMPTY
```

**Why this example?** There is no loss, so line 2 must be `EMPTY`. The draw also checks that 0 does not slip into the wins.

```text
0 0 0 0   ->  EMPTY / EMPTY
```

**Why this example?** Every match is a draw. Both lists stay empty, and our code must still print two lines.

We will use the first example for our hand run.

Some observations:

- Every margin is exactly **one of three kinds**: positive, negative or zero.
- The sizes of the two lists add up to `n` minus the number of draws, but we cannot know them before the pass.
- Adding at the end keeps the input order in **both** lists at once.

### Brute force

The simplest correct idea: walk the list twice.

```python
wins = [x for x in v if x > 0]
losses = [x for x in v if x < 0]
```

This is correct and easy to read. But it reads every value two times, and it does not practise the skill of this chapter: one function that fills lists the caller owns.

### Optimal

One pass is enough. For each value we ask one question with **three answers**:

```cpp
for (int i = 0; i < (int)v.size(); i++) {
    long long x = v[i];
    if (x > 0) pos.push_back(x);
    else if (x < 0) neg.push_back(x);
    else continue;
}
```

Let's run it by hand on `3 -2 0 5 -8 0 1`, starting from box 0:

- `i = 0`: `x = 3 > 0`, so `pos = [3]`.
- `i = 1`: `x = -2 < 0`, so `neg = [-2]`.
- `i = 2`: `x = 0`, a draw: skip.
- `i = 3`: `x = 5`, so `pos = [3, 5]`.
- `i = 4`: `x = -8`, so `neg = [-2, -8]`.
- `i = 5`: draw, skip. `i = 6`: `x = 1`, so `pos = [3, 5, 1]`.

Then `lineOf(pos)` gives `3 5 1` and `lineOf(neg)` gives `-2 -8`.

> **Note:** In C++, `vector<long long> pos` without `&` makes the function work on a **copy**. It fills the copy, the copy is thrown away at the end, and the caller's `pos` stays empty. In Java, passing an `ArrayList` gives the method the same list, so `pos.add(x)` reaches the caller.

A wrong turn worth seeing: a common first try is `if (x >= 0) pos.push_back(x); else neg.push_back(x);`. It is shorter, but on `4 0 9` it prints `4 0 9`: the draw became a win. **Lesson: when a problem has three kinds, write three branches.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the tests strict, `>` and `<`? Yes, so 0 goes nowhere.
- Do `pos` and `neg` have the `&` in C++? Yes.
- Does `lineOf` check for an empty list **first**? Yes, it returns `EMPTY`.
- Are there always two output lines? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the function on the first sample, step by step: each margin and the list it goes to.

[[visual:split-by-sign-dry-run]]

### What is the time complexity?

One pass with `O(1)` work per margin, so the time complexity is `O(n)`.

### What is the space complexity?

`O(n)` extra for the two lists together: each value is stored at most once.

### Interesting observations

- The function returns nothing, yet it gives back two lists. Passing by reference is how one function hands back **more than one** result.
- The three-way `if` / `else if` / `else` mirrors the three kinds of margin exactly.
- `EMPTY` is an output rule, so it lives in `lineOf`, apart from the splitting.

### Common mistakes

- `x >= 0` for the wins, which puts draws in the wrong list.
- Forgetting the `&`, so the lists filled inside the function never reach `main`.
- Printing an empty line instead of `EMPTY`.
- Making `pos = new ArrayList<>()` inside the Java method: the caller still holds the old list.

### Edge cases our tests check

Every margin a draw, only wins, only losses, draws around one win and one loss, repeated margins, the extreme values, and long inputs of up to 10^5 margins with many zeros.

### Interview follow-ups

- "Can you also count the draws?" Yes: a counter in the `else` branch, or `n - pos.size() - neg.size()`.
- "What if there were five groups instead of two?" Use a list of lists and pick the group with an index.

**Reflection links a new idea to an old one: passing `pos` and `neg` by reference is the same rule we learnt for single variables, now used for whole lists.**
