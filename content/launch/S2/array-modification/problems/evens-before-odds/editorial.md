## Problem

**We get a list of floor numbers, and some of them are negative. We must return a new array with every even floor first and every odd floor after them, where each part keeps the order of the requests, using a function `evensFirst(a)`.**

```text
Input                Output
7                    -4 0 8 2 3 7 -5
3 -4 7 0 -5 8 2
```

The even floors `-4 0 8 2` come first, in the order they came. Then the odd floors `3 7 -5`, also in their order.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Two small questions decide this problem: "can a value be negative?" and "must the order stay?"

Let's break the statement into its **key parts**:

- We get `n` **floor numbers**, in the order the requests came.
- The answer has **two parts**: every even number, then every odd number.
- Inside each part the **old order stays**. This is the part that is easy to break.
- We **return a new array**. The statement allows it, so we do not have to work in place.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> evensFirst(const vector<int>& a) {
    int n = a.size();
    vector<int> b(n);
    int j = 0;
    // copy the even values into b, then the odd values
    return b;
}
```

We don't know the loops yet. But we know what comes in (`a`, which we only read, so `const&`), what goes out (a new array `b` of size `n`), and that `j` will be the next free box of `b`.

### Questions about the floors

- Can a floor be negative? **Yes**, down to `-1000`.
- Can it be zero? **Yes**, and `0` is even.
- Can two requests have the same floor? **Yes**. Both are printed.
- How many requests? **From 1 to 10^5.**

> **Note:** "Is `-5` odd?" Yes. But in C++, Java and JavaScript, `-5 % 2` is `-1`, not `1`. In Python it is `1`. So a test like `x % 2 == 1` works in Python and silently fails in the other languages.

### Questions about the output

- One line, `n` numbers, single spaces. Nothing is added or removed, only the order changes.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 -4 7 0 -5 8 2   ->  -4 0 8 2 3 7 -5
```

**Why this example?** It mixes positive, negative and zero, even and odd. It has a negative odd floor `-5`, which catches the `% 2 == 1` mistake. We will use it for our hand run.

```text
-3 5 -1   ->  -3 5 -1
```

**Why this example?** There is no even floor at all. The first part is empty, and the line must not change.

```text
1 3 2   ->  2 1 3
```

**Why this example?** It is tiny, but it breaks the in-place swap idea: swapping `2` to the front gives `2 3 1`, and the odd floors `1 3` come out as `3 1`.

Some observations:

- Every value goes to exactly one part, so the answer has `n` values.
- The even part is just the even values **read from left to right**. The odd part is the same with odd values.
- So two left-to-right passes over `a` give the answer directly.

### Brute force

The most direct idea: make two lists, one for even values and one for odd values, and join them.

```python
evens = [x for x in a if x % 2 == 0]
odds = [x for x in a if x % 2 != 0]
answer = evens + odds
```

This is correct. It is already `O(n)`, but it builds two extra lists before the answer, and in C++ or Java it means three arrays. We can fill the answer directly.

### Optimal

We fill one new array `b` with an index `j`. The first pass copies the even values, the second pass copies the odd values after them.

```python
def evens_first(a):
    n = len(a)
    b = [0] * n
    j = 0
    for x in a:
        if x % 2 == 0:
            b[j] = x
            j += 1
    for x in a:
        if x % 2 != 0:
            b[j] = x
            j += 1
    return b
```

Let's run it by hand on `3 -4 7 0 -5 8 2`, starting from index `0`:

- Pass 1: `3` is odd, skip. `-4` is even: `b[0] = -4`. `7` skip. `0` is even: `b[1] = 0`. `-5` skip. `8`: `b[2] = 8`. `2`: `b[3] = 2`. Now `j = 4`.
- Pass 2: `3` is odd: `b[4] = 3`. `-4` skip. `7`: `b[5] = 7`. `0` skip. `-5`: `-5 % 2` is not `0`, so `b[6] = -5`. `8` and `2` skip.

The answer is `-4 0 8 2 3 7 -5`, and `j = 7 = n`, so every box was filled.

A wrong turn worth seeing: the lesson showed an in-place loop with a write index, so it is tempting to swap each even value to the front. That keeps the even values in order, but each swap throws an odd value to the place of the even one, so the odd part comes out mixed: on our example it gives `-4 0 8 2 -5 7 3`. Another slip is testing odd with `x % 2 == 1`: in C++ it drops `-5` completely. **Lesson: when the order inside each part must stay, copy in two passes; and test odd with `x % 2 != 0`, which is right for negative numbers in every language.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `j` grow after **every** copy, in both passes? Yes.
- Is the odd test `x % 2 != 0`? Yes.
- At the end, is `j` equal to `n`? Yes, every value is even or odd.
- Do we leave `a` unchanged? Yes, we only read it.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which value is copied and into which box of `b`.

[[visual:evens-odds-dry-run]]

### What is the time complexity?

Two passes over `n` values, each step one test and at most one copy, so the time complexity is `O(n)`.

### What is the space complexity?

`O(n)` extra for the new array `b`. The statement allows a new array, and keeping the order this way is simple.

### Interesting observations

- Keeping the order is called a **stable** split. The swap idea is fast and in place, but it is not stable.
- `x % 2 != 0` and `x % 2 == 0` cover every integer, so no value can be lost.
- The same two-pass idea works for any rule: "small before big", "vowels before consonants".

### Common mistakes

- `x % 2 == 1` for odd, which fails for negative odd values outside Python.
- Swapping in place, which changes the order of the odd values.
- Forgetting `j++` in the second pass, so every odd value lands in the same box.

### Edge cases our tests check

Only even floors, only odd floors, only negative odd floors, zeros, floors that take turns, the lowest and highest floors `-1000` and `1000`, and `100000` requests.

### Interview follow-ups

- "Can you do it in place and keep the order?" Not with simple swaps; you would need extra space or a much slower shifting method.
- "Only the evens must come first, order does not matter." Then the in-place swap with a write index is fine and uses `O(1)` extra.

**Reflection links a new idea to an old one: a copy into a new array is the safe choice when the order matters, and in place is the choice when memory matters.**
