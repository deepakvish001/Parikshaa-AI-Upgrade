## Problem

**We get `n` whole numbers, which can be negative or zero. We must count how many are even and how many are odd, with two counting functions `countEven(a)` and `countOdd(a)`.**

```text
Input                 Output
6                     3 3
12 -7 0 15 -4 9
```

`12`, `0` and `-4` are even. `-7`, `15` and `9` are odd. So the answer is `3 3`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one question, "can a number be negative?", decides whether a very common test is right or wrong.

Let's break the statement into its **key parts**:

- We get `n`, the **count of numbers**, and then the `n` numbers.
- We print **two counts** on one line: **even first, then odd**.
- **Even** means the remainder after dividing by 2 is 0. **Odd** means it is not even.
- Every number gets one point, even when it repeats.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int countEven(const vector<int>& a) {
    int even = 0;
    // add 1 for every even number
    return even;
}

int countOdd(const vector<int>& a) {
    int odd = 0;
    // add 1 for every odd number
    return odd;
}
```

We don't know the tests yet. But we know what goes in (the array), what comes out (one count each), and that each counter starts at 0, because before we look at any number we have counted nothing.

### Questions about the numbers

- Can a number be negative? **Yes**, down to `-10^9`.
- Can a number be zero? **Yes**.
- Do the numbers fit in `int`? **Yes**. They are at most `10^9` in size, and we never add them, we only count them.
- Can numbers repeat? **Yes**. Each one counts.

### Questions about the output

- Can a count be 0? **Yes**. If every number is even, the odd count is `0`.
- Do the two counts add up to `n`? **Yes**, always. Every number is exactly one of the two. This gives us a free check.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
12 -7 0 15 -4 9      ->  3 3
```

**Why this example?** It has everything: positive and negative numbers of both kinds, and a zero. Six numbers are easy to check by eye.

```text
0 0 0 0              ->  4 0
```

**Why this example?** Only zeros. Some people think zero is neither even nor odd. It is even: `0 % 2` is `0`.

```text
-1 -3 -5 -7 -9       ->  0 5
```

**Why this example?** Only negative odd numbers. This is the example that breaks the most common test, as we will see.

We will use the first example for our hand run.

Some observations:

- Every number is even or odd, never both. So `even + odd = n`.
- The test for even is `a[i] % 2 == 0`.
- What is `-7 % 2`? In Python it is `1`. In C++, Java and JavaScript it is `-1`, because the remainder takes the sign of the left number. So **"odd" is not the same as "remainder 1"**.

### Brute force

The most direct idea: put the even numbers in one list and the odd numbers in another list, then print the two lengths.

```python
evens = [x for x in nums if x % 2 == 0]
odds = [x for x in nums if x % 2 != 0]
print(len(evens), len(odds))
```

This is correct. But it stores up to `10^5` numbers only to count them. We do not need the numbers, only how many passed the test.

### Optimal

Counting is a **sum of 1s**. Start a counter at 0 and add 1 for every number that passes the test. `countEven` uses the test `a[i] % 2 == 0`. `countOdd` uses the test `a[i] % 2 != 0`, which means "not even".

```python
def count_even(a):
    even = 0
    for i in range(len(a)):
        if a[i] % 2 == 0:
            even += 1
    return even
```

`count_odd` is the same walk with `!= 0`. Let's run both by hand on `12 -7 0 15 -4 9`, starting from index 0.

`countEven`:

- `i = 0`: `12 % 2 = 0`, even. `even = 1`.
- `i = 1`: `-7 % 2` is not 0. Skip.
- `i = 2`: `0 % 2 = 0`, even. `even = 2`.
- `i = 3`: `15 % 2 = 1`. Skip.
- `i = 4`: `-4 % 2 = 0`, even. `even = 3`.
- `i = 5`: `9 % 2 = 1`. Skip. So `even = 3`.

`countOdd` counts the other three: `-7` at `i = 1`, `15` at `i = 3` and `9` at `i = 5`. So `odd = 3`, and `3 + 3 = 6 = n`. The answer is `3 3`.

A wrong turn worth seeing: many people write the odd test as `a[i] % 2 == 1`. On our example in C++ or Java, `-7 % 2` is `-1`, not `1`, so `-7` is skipped and the odd count comes out `2`. The output `3 2` does not even add up to `6`. **Lesson: test "odd" as `% 2 != 0`, never as `% 2 == 1`, when numbers can be negative.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does each counter start at 0? Yes.
- Is zero counted as even? Yes, `0 % 2 == 0`.
- Is the odd test `!= 0`, so `-7` is counted? Yes.
- Do the two answers add up to `n`? Yes, on every example.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each time a counter goes up, we see which box was tested.

[[visual:even-odd-dry-run]]

### What is the time complexity?

Each function walks the array once and does one `%` per box, so the time complexity is `O(n)`. Two walks are still `O(n)`.

### What is the space complexity?

`O(1)` extra: two counters and a loop index. The array itself is the input.

### Interesting observations

- One test and its opposite split the array into two groups. The sizes always add up to `n`.
- The same remainder idea works for any divisor: "multiple of 3" is `a[i] % 3 == 0`, with no trouble from negatives.
- We could count both in one walk with two counters. Two small functions keep each job clear.

### Common mistakes

- Testing odd with `% 2 == 1`, which misses negative odd numbers in C++, Java and JavaScript.
- Thinking zero is not even, which moves every `0` to the wrong team.
- Writing even as "not `% 2 == 1`", which puts `-7` in the even team.

### Edge cases our tests check

A single `0`, a single `-1`, only zeros, only negative odd numbers, no odd number at all, the extreme values `-10^9` and `10^9`, and long lists of `100000` numbers.

### Interview follow-ups

- "Count the numbers divisible by `k`." The same walk with `a[i] % k == 0`.
- "Can you do it in one walk?" Yes: one loop, an `if` for even and an `else` for odd, because every number is exactly one of the two.

**Reflection: a counting walk is only as good as its test, so check the test on zero and on a negative number before you trust it.**
