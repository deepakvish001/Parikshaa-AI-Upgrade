## Problem

**Numbers come on one line until a 0. Nobody tells us how many. Print how many numbers came before the 0, and then those numbers from the last to the first.**

```text
Input                  Output
8 -15 42 7 -3 11 0     6
                       11 -3 7 42 -15 8
```

Six entries come before the 0. The last one, `11`, is printed first. The 0 is only the end marker: it is not counted and not printed.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one question changes everything: "Is the count given?" The answer is no, and that decides which kind of list we use.

Let's break the statement into its **key parts**:

- The input is **one line of numbers**, and the **last one is 0**.
- The 0 is a **marker**, not an entry. It is **not counted** and **not printed**.
- The **count is not given**. We learn it only when we reach the 0.
- We print **two lines**: the count, then the entries **from the last to the first**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<long long> readUntilZero() {
    // read until 0, return the numbers before it
}

vector<long long> reversedList(const vector<long long>& v) {
    // return a new list: v from the last to the first
}
```

We don't know the bodies yet. But we know what comes out of each function: a list whose size we did not know when we started.

### Questions about the entries

- Is the count given? **No.**
- Can there be no entries at all? **Yes**: the input can be just `0`.
- How many entries at most? **10^5.**
- Can an entry be negative? **Yes**: money paid out.
- Can an entry be 0? **No.** Only the marker is 0.
- How big? **Between -10^9 and 10^9**, so we use `long long` in C++ and `long` in Java.

> **Note:** "How many at most?" matters even when the count is not given. A guess like "1000 is surely enough" is a real bug: our tests have up to 10^5 entries.

### Questions about the output

- Line 1 is the count. Line 2 is the reversed list.
- With no entries, line 1 is `0` and line 2 is **empty**.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
8 -15 42 7 -3 11 0   ->  6 / 11 -3 7 42 -15 8
```

**Why this example?** It is a normal day: six entries, both signs, all different. It is small enough to run by hand.

```text
0   ->  0 / (empty line)
```

**Why this example?** It is the empty case. The marker comes first, so the list stays empty, and our code must still print two lines.

```text
5 0   ->  1 / 5
```

**Why this example?** One entry. If our loop stores the 0 by mistake, the count becomes 2 and the list becomes `0 5`, so this tiny case shows the bug at once.

We will use the first example for our hand run.

Some observations:

- We must **stop at the 0**, and the check must happen **before** we store the number.
- The size is known only **at the end**, so we need a list that **grows** by one each time.
- Reversing is easy **after** all the numbers are stored: read the list from its last box to box 0.

### Brute force

The most direct idea: read the whole input as words, find where the `0` is, and cut there.

```python
data = input().split()
k = data.index("0")
numbers = data[:k]
print(k)
print(" ".join(numbers[::-1]))
```

This is correct. But it hides the skill this chapter teaches. In C++ or Java there is no `index` and no `[::-1]` on raw input, and many inputs cannot be read "all at once" in a simple way. We want to build the list one entry at a time.

### Optimal

A fixed array needs its size **before** we start. We do not have it. A **dynamic array** solves this: `vector<long long>` in C++, `ArrayList<Long>` in Java. It starts empty and `push_back` / `add` puts one more value at the end.

```cpp
vector<long long> v;
long long x;
while (cin >> x && x != 0) v.push_back(x);
```

Read this loop slowly. `cin >> x` reads one number. `x != 0` is checked **before** `push_back`, so the marker never enters `v`. When the loop ends, `v.size()` is the count.

Then the reverse, into a **new** list:

```cpp
vector<long long> r;
for (int i = (int)v.size() - 1; i >= 0; i--) r.push_back(v[i]);
```

Let's run it by hand on the first example. After reading, `v = [8, -15, 42, 7, -3, 11]` and the size is `6`. Now `i` starts at `5`:

- `i = 5`: `v[5] = 11`, so `r = [11]`.
- `i = 4`: `v[4] = -3`, so `r = [11, -3]`.
- `i = 3`, `2`, `1`: we add `7`, `42`, `-15`.
- `i = 0`: `v[0] = 8`, so `r = [11, -3, 7, 42, -15, 8]`. Then `i = -1` and the loop stops.

> **Note:** Write `(int)v.size() - 1` in C++. `size()` is unsigned, so for an empty vector `v.size() - 1` is not `-1` but a huge number. The cast keeps the empty case safe.

A wrong turn worth seeing: a common first try is "add the number, then check if it was 0". On `5 0` that gives `v = [5, 0]`, count `2`. **Lesson: when a marker ends the input, check for the marker first and store second.** Another wrong turn is `long long a[1000]`: it works on small tests and breaks on a busy day with 5000 entries.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the 0 checked **before** it is added? Yes.
- Does the reverse loop reach **box 0**? Yes: it runs while `i >= 0`.
- Is the empty case safe? Yes: `r` stays empty and line 2 is empty.
- Do we use `long long` / `long`? Yes, since entries reach 10^9.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the reverse on the first sample, step by step: which box of `v` is read and where it goes in `r`.

[[visual:read-until-zero-dry-run]]

### What is the time complexity?

Each entry is read once and copied once, so the time complexity is `O(k)`, where `k` is the number of entries. Adding at the end of a vector is fast **on average**, even when it grows inside.

### What is the space complexity?

`O(k)`: the list `v` and the reversed list `r`.

### Interesting observations

- The count came for free: it is just `v.size()` after the loop.
- The marker decides when to stop, and the order of "check" and "store" decides if the marker sneaks in.
- A dynamic array lets us read first and decide later. Reversing needs all the values, so we must store them.

### Common mistakes

- Storing the 0 and printing a count one too big.
- A fixed array of a guessed size, such as 1000. In Java it throws `ArrayIndexOutOfBoundsException`; in C++ it writes past the end and the result is unpredictable.
- `v.size() - 1` without the `(int)` cast in C++, which breaks the empty case.
- Forgetting the empty line 2 when there are no entries.

### Edge cases our tests check

Only the marker, one entry, all equal entries, all negative entries, exactly 1000 entries, 1001 entries, the biggest and smallest values, and long inputs with up to 10^5 entries.

### Interview follow-ups

- "Can you print the reverse without a second list?" Yes: loop `i` from `size - 1` down to `0` and print `v[i]` directly.
- "What if the input ends at the end of the file instead of a 0?" Use `while (cin >> x)`: the read itself fails at the end.

**Reflection links a new idea to an old one: the reverse loop is the same one we used on fixed arrays; only the way we fill the list is new.**
