## Problem

**For each `n`, print the bell numbers `n, n - 1, ..., 2, 1, 2, ..., n - 1, n` on one line: down to 1 and back up, with the middle 1 only once.**

```text
Input          Output
2              3 2 1 2 3
3              1
1
```

For `n = 3` the priest rings 3, 2, 1 on the way down and 2, 3 on the way back. For `n = 1` there is only bell 1.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. This chapter asks for Polya's four steps on every problem: understand, plan, code, check. This is step one.

> **Note:** This is a revision problem, so the statement does not name the tool. The words "down the row, turn, back up" are the clue. Read them slowly and ask which earlier pattern has the same shape.

Let's break the statement into its **key parts**:

- We get `t` **separate** values of `n`. Each one gets **its own line**.
- On the way down we print `n` to 1. On the way up we print 2 to `n`.
- **Bell 1 rings once.** This is the one detail that is easy to get wrong.
- Numbers on a line are separated by **single spaces**, with nothing after the last one.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read t
    // for each test: read n
    //     build the line: n down to 1, then 2 up to n
    //     print the line
    return 0;
}
```

### Questions about the input

- How many tests? **Up to 100.**
- How big is `n`? **From 1 to 5000.** The sum of all `n` is at most `5·10^4`.
- Can `n` be 1? **Yes**, and then the line is just `1`.

### Questions about the output

- How long is one line? **`2n - 1` numbers**: `n` on the way down and `n - 1` on the way back.
- Is there always a line? **Yes**, even for `n = 1`.

> **Note:** "How many numbers are on a line?" is a cheap sanity check. If your output for `n = 3` has 6 numbers, you already know the middle is doubled.

## Coming Up With The Solution

This is step two of Polya: the plan. Let's look at a few examples first.

```text
n = 3  ->  3 2 1 2 3
```

**Why this example?** It is the smallest case with a real "down and up", and it shows that 1 appears once.

```text
n = 1  ->  1
```

**Why this example?** There is no walk at all. A plan that prints "n on the way down, n on the way up" would print `1 1` here.

```text
n = 2  ->  2 1 2
```

**Why this example?** The middle is 1 and both ends are 2. It checks the case right next to the edge case.

Some observations:

- The line is a **mirror**: it reads the same from both ends.
- The pattern for `n` is `n`, then **the whole pattern for `n - 1`**, then `n` again. For `n = 3`: `3`, then `2 1 2`, then `3`.
- That holds until `n = 1`, where the pattern is just `1`.

### Brute force

The most direct plan is two loops: one from `n` down to 1, and one from 2 up to `n`.

```python
bells = []
for k in range(n, 0, -1):
    bells.append(k)
for k in range(2, n + 1):
    bells.append(k)
```

This is correct and fast. The second loop starts at 2, not 1, and that one number is the whole difficulty of the problem.

### Optimal

The second observation says the pattern contains a smaller copy of itself. That is the tool from the recursion chapter: **a function that prints before and after its own call**. What is printed before the call comes out on the way down, and what is printed after the call comes out on the way back, in reverse order.

```python
def ring(k, line):
    if k == 1:
        line.append(1)
        return
    line.append(k)
    ring(k - 1, line)
    line.append(k)
```

The **base case** is `k == 1`: write 1 once and stop. Every other call writes `k`, trusts `ring(k - 1)` to do the whole smaller walk, and writes `k` again.

Let's run it by hand for `n = 3`, starting from the first call:

- `ring(3)`: `k` is not 1. Write 3. The line is `3`. Call `ring(2)`.
- `ring(2)`: write 2. The line is `3 2`. Call `ring(1)`.
- `ring(1)`: base case. Write 1. The line is `3 2 1`. Return.
- Back in `ring(2)`: write 2. The line is `3 2 1 2`. Return.
- Back in `ring(3)`: write 3. The line is `3 2 1 2 3`. Done.

A wrong turn worth seeing: in the recursion chapter, the staircase walk had its base case at `k == 0`, where nothing is written. If we copy that here, `ring(1)` writes 1, calls `ring(0)`, and writes 1 again, so `n = 3` prints `3 2 1 1 2 3`. **Lesson: the base case decides what happens in the middle. Write it from the statement, not from memory.**

The depth is at most 5000 calls, which is safe. In Python we still raise the limit with `sys.setrecursionlimit(20000)`, because the default is about 1000.

## Writing The Solution

This is step three: code. If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `k == 1`, and does it write exactly one number? Yes.
- Does every test get a **fresh, empty** line? Yes, so a test never carries the bells of the last test.
- Are there spaces only **between** numbers? Yes: in C++ and Java the down step writes `k` and a space, the up step writes a space and `k`.
- Is the whole output built first and printed once? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

This is step four: check. Let's watch the code on the first sample, call by call.

[[visual:temple-bell-dry-run]]

### What is the time complexity?

Each call writes at most two numbers and makes one call, so one test costs `O(n)`. The time complexity is `O(sum of n)` over all tests.

### What is the space complexity?

`O(n)` for the line and `O(n)` for the call stack, which is at most 5000 frames deep.

### Interesting observations

- Work done **before** the call happens in order `n, n - 1, ..., 2`. Work done **after** the call happens in reverse, `2, ..., n`. The stack reverses the order for free.
- The two-loop brute force and the recursion print the same thing. The recursion just says the mirror idea out loud.

### Common mistakes

- Base case at `k == 0`, so 1 is printed twice.
- Printing only before the call, so the walk back is missing.
- Reusing one line for every test, so later lines repeat earlier bells.
- A space after the last number. Build the line so spaces go only between numbers.

> **Note:** Each of these is a good line for your mistake diary: one line saying what went wrong, and one saying how you will check for it next time.

### Edge cases our tests check

`n = 1`, `n = 2`, the largest `n = 5000`, many tests with mixed sizes, tests with `n = 1` between big ones, and inputs where the sum of `n` is at its limit.

### Interview follow-ups

- "Print the pattern without recursion." Two loops, as in the brute force.
- "Ring bell 1 twice as he turns." Move the base case to `k == 0`.
- "Print only every second bell." Pass a step size and call `ring(k - 2)`.

**Reflection links a new idea to an old one: printing before and after the call is the staircase walk from the recursion chapter, and here the base case moves by one step to ring the middle bell once.**
