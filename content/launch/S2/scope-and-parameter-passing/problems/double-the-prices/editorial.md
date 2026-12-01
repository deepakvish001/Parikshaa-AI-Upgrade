## Problem

**We get a list of prices. A function `doubleAll(a)` must double every price inside the caller's own array, and return nothing. Then `main` prints the array.**

```text
Input                Output
5                    24 90 14 200 6
12 45 7 100 3
```

Every price is doubled in its own box. The order stays the same.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one question matters more than the rest: "Does the function return a new list, or change the one it gets?"

Let's break the statement into its **key parts**:

- We get `n`, the **number of items**, and then `n` **prices**.
- The function **returns nothing**. This is important: the only way `main` can see the new prices is if the function **changes the caller's boxes**.
- `main` prints the **same array** it passed in. It does not print anything the function returns.
- A doubled price can reach `4000000000`, which is **bigger than any 32-bit `int`**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void doubleAll(vector<long long>& a) {
    // change a[0], a[1], ..., a[n - 1] where they stand
}
```

We don't know the loop yet. But we know two things already: there is **no return value**, and the `&` makes `a` **another name for `main`'s vector**, not a copy of it.

### Questions about the list

- Can the list be empty? **No**. There is at least 1 item.
- How long can it be? **Up to 5·10^4 items.**
- Can two prices be equal? **Yes**. Each is still its own box.

### Questions about the prices

- Can a price be 0 or negative? **No**. From 1 to 2·10^9.
- Does the double fit in `int`? **No**. `1073741824 * 2 = 2147483648`, one more than the biggest `int`, `2147483647`.

> **Note:** "How big can the answer get?" is a different question from "How big is the input?". Here the input fits in `int`, but the answer does not.

### Questions about the output

- One line, `n` numbers, single spaces. The harness prints it for us.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
12 45 7 100 3   ->  24 90 14 200 6
```

**Why this example?** A normal list of different prices. We can check every box by eye.

```text
5 5 5           ->  10 10 10
```

**Why this example?** Equal prices. Each box must be doubled once, not "the value 5 doubled once for the whole list".

```text
1073741823 1073741824   ->  2147483646 2147483648
```

**Why this example?** It sits on the edge of `int`. The first double still fits, the second does not. An `int` program prints `-2147483648` for the second one.

We will use the first example for our hand run. Five boxes are enough to see the pattern and small enough to keep in our head.

Some observations:

- Each new price depends only on the old price **in the same box**. No box needs its neighbours.
- So we can write each answer **over** the old value. We never need the old price again.
- The real question is not the maths. It is **whose boxes** the function is writing into.

### Brute force

The most direct idea: make a new list, put the double of every price into it, and print the new list.

```python
doubled = []
for p in prices:
    doubled.append(p + p)
print(" ".join(map(str, doubled)))
```

This prints the right numbers. But it does not do what the shop asked: Sharma ji's list itself never changes, and we keep two lists of `n` numbers. In our problem the function returns nothing, so a new list inside it is simply lost.

### Optimal

We change the caller's array **in place**. One loop, one line per box:

```python
def double_all(a):
    for i in range(len(a)):
        a[i] = a[i] * 2
```

In C++ the parameter is `vector<long long>& a`; in Java it is `long[] a`. Java copies the **reference**, but both references point to the **same boxes**, so `a[i] = ...` reaches `main`.

Let's run it by hand on `12 45 7 100 3`, starting from index 0:

- `i = 0`: `a[0] = 12 * 2 = 24`.
- `i = 1`: `a[1] = 45 * 2 = 90`.
- `i = 2`: `a[2] = 7 * 2 = 14`.
- `i = 3`: `a[3] = 100 * 2 = 200`.
- `i = 4`: `a[4] = 3 * 2 = 6`. The loop ends.

Back in `main`, the array is `24 90 14 200 6`, and that is what gets printed.

A wrong turn worth seeing: in C++, many people write `void doubleAll(vector<long long> a)`, without `&`. The code inside looks perfect and the loop really doubles five numbers, but they are a **copy**. When the function ends, the copy is thrown away and `main` prints `12 45 7 100 3`. In Python and Java the same trap looks different: `a = [x * 2 for x in a]` or `a = new long[n]` points the **local name** at a new list, and the caller's list is never touched. **Lesson: to change the caller's array, write into its boxes with `a[i] = ...`; never point the parameter at a new array.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the C++ parameter have `&`? Yes.
- Do we write `a[i] = ...`, and never `a = ...`? Yes.
- Are the boxes 64-bit (`long long`, `long`)? Yes.
- Does the loop cover box `0` and box `n - 1`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, box by box. Look at the array: it is the caller's array, and it changes while we watch.

[[visual:double-prices-dry-run]]

### What is the time complexity?

One loop over `n` boxes, one multiplication each, so the time complexity is `O(n)`. Reading and printing are also `O(n)`.

### What is the space complexity?

`O(1)` extra. We write over the old prices, so no second array is needed. The brute force used `O(n)` extra.

### Interesting observations

- A function that returns nothing can still give an answer, by **changing what it was given**.
- In C++, forgetting `&` is silent: the program compiles, runs and prints the old list.
- In Java, `a[i] = ...` reaches the caller, but `a = ...` does not. The first changes a box, the second changes only the local arrow.

### Common mistakes

- No `&` in C++, so a copy is doubled.
- `a = new ...` (Java) or `a = [...]` (Python) inside the function.
- `int` boxes, so `1073741824` doubles to a negative number.

### Edge cases our tests check

One item, equal prices, the prices `1073741823` and `1073741824` on the edge of `int`, every price at `2000000000`, and long lists of `50000` items.

### Interview follow-ups

- "Multiply every price by any `k`, not just 2." Pass `k` as a second parameter: `void scaleAll(vector<long long>& a, long long k)`.
- "Keep the old list too." Then the function must not change `a`: take `const vector<long long>& a` and return a new vector.

**Reflection links a new idea to an old one: the loop is the same loop as always, and the new idea is only whose boxes it writes into.**
