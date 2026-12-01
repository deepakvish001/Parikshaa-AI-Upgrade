## Problem

**We get list `a` and list `b`. Write a function that adds every value of `b`, in order, to the end of `a`, changing `a` itself. Print the new size of `a` and `a`.**

```text
Input          Output
3              8
4 -2 9         4 -2 9 1 -6 3 8 -1
5
1 -6 3 8 -1
```

`a` keeps its own `3` values at the front. The `5` values of `b` follow in their order, so the new size is `3 + 5 = 8`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Should the function change `a`, or return a new list?" Here it must **change `a`**, and that one answer decides how `a` is passed.

Let's break the statement into its **key parts**:

- Two lists: `a` with `n` values and `b` with `m` values.
- The values of `b` go to the **end** of `a`, in **b's own order**.
- The function **returns nothing**. The change must be visible in the **caller's** `a`.
- We print the new size, `n + m`, and then `a`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void appendAll(vector<long long>& a, const vector<long long>& b) {
    // add every value of b to the end of a
}
```

Look at the two parameters. `a` has `&` without `const`: the function may change it, and the change reaches the caller. `b` has `const &`: no copy, and no change.

### Questions about the lists

- Can `a` be empty? **Yes** (`n = 0`, an empty line).
- Can `b` be empty? **Yes**, and then `a` does not change.
- Can both be empty? **Yes**: print `0` and an empty line.
- How long? **Up to 3·10^4 each.**
- How big are the values? **Between -10^9 and 10^9**, so `long long` / `long`.

> **Note:** In Java, an `ArrayList` parameter is a copy of the **reference**, so `a.add(x)` inside the method changes the caller's list. But `a = new ArrayList<>()` inside the method only points the local name somewhere else. Python lists behave the same way.

### Questions about the output

- Line 1 is `n + m`. Line 2 is all of `a`, then all of `b`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a = 4 -2 9,  b = 1 -6 3 8 -1   ->  8 / 4 -2 9 1 -6 3 8 -1
```

**Why this example?** Both lists have values, both signs appear, and `b` is not in any special order, so a reversed `b` would show.

```text
a = (empty),  b = 7 -7 7   ->  3 / 7 -7 7
```

**Why this example?** `a` starts empty, so after the join it is exactly `b`. It checks that our code works when `a` has size `0`.

```text
a = 1 2 3,  b = (empty)   ->  3 / 1 2 3
```

**Why this example?** Nothing to add. The loop runs zero times and `a` is printed unchanged.

We will use the first example for our hand run.

Some observations:

- `a` grows by exactly `m` values. Its old values never move.
- The order inside `b` must be kept, so we walk `b` **forward**, from box 0.
- The work is `O(m)`: we touch each value of `b` once and never touch the old values of `a`.

### Brute force

The first idea many people have: build a **new** list.

```python
joined = []
for x in a:
    joined.append(x)
for x in b:
    joined.append(x)
```

If we print `joined`, the output is right. But the task asks the function to **change `a`**, and this does not. It also copies all of `a` for no reason.

### Optimal

Add to `a` directly. A dynamic array grows at the end, which is exactly what we need:

```cpp
for (int i = 0; i < (int)b.size(); i++) {
    a.push_back(b[i]);
}
```

In Java it is `a.add(b.get(i))`. Because `a` is the caller's list, `main` sees every value we add.

Let's run it by hand on the first example. `a = [4, -2, 9]`, size `3`. Now `i` walks `b` from box 0:

- `i = 0`: `b[0] = 1`, so `a = [4, -2, 9, 1]`, size `4`.
- `i = 1`: `b[1] = -6`, size `5`.
- `i = 2`: `b[2] = 3`, size `6`.
- `i = 3`: `b[3] = 8`, size `7`.
- `i = 4`: `b[4] = -1`, so `a = [4, -2, 9, 1, -6, 3, 8, -1]`, size `8`.

> **Note:** In C++, `void appendAll(vector<long long> a, ...)` without `&` compiles and runs without any warning. It adds to a **copy**, the copy is thrown away when the function ends, and `main` prints the old `a`. A missing `&` is a silent bug.

A wrong turn worth seeing: in Python, a common first try is `a = a + b` inside the function. It looks like it joins the lists, but `a + b` builds a **new** list, and `a = ...` only changes the function's own name. The caller's list is untouched. **Lesson: to change the caller's list, call a method on it (`append`, `push_back`, `add`); do not assign a new list to the parameter.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `a` have the `&` in C++? Yes.
- Is `b` walked **forward**, from box 0? Yes.
- Does the function avoid assigning a new list to `a`? Yes: it only calls `push_back` / `add`.
- Is the empty case safe? Yes: with `m = 0` the loop does nothing.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the function on the first sample, step by step: each box of `b` and the end of `a` it lands on.

[[visual:join-two-lists-dry-run]]

### What is the time complexity?

Each value of `b` is added once with `O(1)` work on average, so the time complexity is `O(m)`. Reading and printing take `O(n + m)`.

### What is the space complexity?

`a` grows by `m` values, so `O(m)` more memory.

### Interesting observations

- The function returns nothing and still does its whole job, through the reference.
- `const &` on `b` and plain `&` on `a` say in the signature who is read and who is changed.
- C++ also has `a.insert(a.end(), b.begin(), b.end())`, and Java has `a.addAll(b)`. They do the same loop for you.

### Common mistakes

- Taking `a` by value in C++, so `main` never sees the change.
- `a = a + b` in Python or `a = new ArrayList<>(...)` in Java inside the function.
- Walking `b` backwards, which reverses it.
- Forgetting that either list can be empty.

### Edge cases our tests check

Both lists empty, `a` empty, `b` empty, one value in each, all values equal, a `b` in rising order (so a reversed `b` is easy to spot), the extreme values, and lists of up to `3·10^4` values each.

### Interview follow-ups

- "What happens if you call `appendAll(a, a)`?" Then `b` is the same list as `a`, so `b.size()` grows with every `push_back` and our loop never ends. Save `int m = b.size()` before the loop.
- "How would you join `k` lists?" Call `appendAll` once for each list, in order.

**Reflection links a new idea to an old one: passing a list by reference works exactly like passing one `int&`, only now the thing that changes is a whole list.**
