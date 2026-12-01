## Problem

**For each `n`, print `n` in binary, using a recursive function that adds the last digit after its call.**

```text
Input    Output
3        110
6        0
0        1001
9
```

`6 = 4 + 2`, so it is `110`. `9 = 8 + 1`, so it is `1001`. And `0` is written as `0`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask about the smallest input first. "What should 0 print?" has a one-word answer here, `0`, and it is the input that breaks the most binary code.

Let's break the statement into its **key parts**:

- We get `t` **numbers**, one per line.
- For each, we print its **binary form**, with **no leading zeros**.
- `0` prints **`0`**, not an empty line. This is important.
- The digits come from a **recursive function**, and the last digit is added **after** the call.

Before any logic, let's write the shape of the code:

```cpp
void toBinary(long long n, string& bits) {
    // if n >= 2: first the bits of n / 2
    // then add the last bit, n % 2
}
```

We know the idea from the lesson's worked example. Here we turn it into a full program that reads many numbers.

### Questions about the input

- Can `n` be 0? **Yes.** It prints `0`.
- How big can `n` be? **10^18**, so it needs **64-bit**.
- How many numbers? **Up to 10^4.**

### Questions about the output

- How long is one line? **At most 60 digits**, because `2^60` is just above `10^18`.
- How deep is the recursion? **At most 60 calls**: every call halves `n`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1   ->  1
```

**Why this example?** It is the simplest: one call, no recursion, the digit is `1 % 2 = 1`.

```text
6   ->  110
```

**Why this example?** Its binary form is not the same backwards (`011`), so it shows at once if the digits come out in the wrong order.

```text
0   ->  0
```

**Why this example?** The edge case. Code whose base case is "`n == 0`, print nothing" prints an empty line here.

We will use `n = 6` for our hand run.

Some observations:

- `n % 2` is the **last** digit, `n / 2` drops it. So dividing finds the digits **from right to left**.
- We must print them **from left to right**. Something has to turn the order around.
- When a function prints **after** its recursive call, the deepest call prints first. The deepest call holds the first digit.

### Brute force

The loop way: find the digits right to left, store them, then print them reversed.

```python
digits = []
while True:
    digits.append(n % 2)
    n //= 2
    if n == 0:
        break
print("".join(str(d) for d in reversed(digits)))
```

This works, but it needs the extra reverse step, and the `while True` with a `break` is there only so that `0` still gives one digit.

### Optimal

Let's use recursion and the **leap of faith**. Trust that `toBinary(n / 2, bits)` adds all the digits of `n / 2`, in the right order. Then the digits of `n` are those, followed by one more digit, `n % 2`.

```python
def to_binary(n, bits):
    if n >= 2:
        to_binary(n // 2, bits)
    bit = n % 2
    bits.append(str(bit))
```

The **base case** is `n < 2`, that is `0` or `1`: there is no call, and the single digit `n % 2` is the number itself. So `0` gives `0` with no special code. The **recursive case** is `n ≥ 2`: call first, add after.

Let's run it by hand on `n = 6`, starting from the first call:

```text
toBinary(6) calls toBinary(3)          then adds 6 % 2 = 0  -> 110
  toBinary(3) calls toBinary(1)        then adds 3 % 2 = 1  -> 11
    toBinary(1): base case, adds 1 % 2 = 1                  -> 1
```

- `toBinary(6)` waits for `toBinary(3)`, which waits for `toBinary(1)`.
- `toBinary(1)` is the base case. It adds `1`. The bits are `1`.
- Back in `toBinary(3)`: it adds `1`. The bits are `11`.
- Back in `toBinary(6)`: it adds `0`. The bits are `110`. We print `110`.

> **Note:** The digits were found as `0, 1, 1` (right to left) on the way down, but added as `1, 1, 0` on the way back. The call stack did the reversing for us, the same "print after the call" trick as counting back up.

A wrong turn worth seeing: add the digit **before** the call. The code looks almost the same, but for `6` it builds `011`. Numbers like `5 = 101` or `9 = 1001` read the same both ways, so a quick test can miss it. **Lesson: test with a number whose answer is not the same backwards.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the digit added **after** the recursive call? Yes.
- Does `0` reach the line that adds a digit? Yes, it skips the call and adds `0`.
- Is `n` 64-bit? Yes: `long long`, `long`, and `BigInt` in JavaScript, because a normal JS number cannot hold every integer above `2^53`.

[[code-tabs]]

Notice how short this part is. The real work was in the order of two lines.

## Testing / Reflection

Let's watch the code on the first sample: the digits of `6` added on the way back, then `0`, then `9`.

[[visual:binary-of-number-dry-run]]

### What is the time complexity?

Each call halves `n`, so one number makes about `log2(n) + 1` calls, at most 60. The time complexity is `O(t · log n)`.

### What is the space complexity?

The stack holds at most 60 frames, so `O(log n)`, and the line itself has as many digits.

### Interesting observations

- The depth of this recursion is the number of digits, not the number itself. That is why `10^18` is safe.
- The same code prints any base `b`: use `n % b` and `n / b`.
- Printing before the call gives the digits right to left. Sometimes that is exactly what you want, for example to reverse a number.

### Common mistakes

- Adding the digit before the call: the answer comes out backwards.
- Base case `n == 0` with nothing printed: `0` gives an empty line.
- A 32-bit `int` for `n`, or a JS `Number`: big inputs are lost or rounded.

### Edge cases our tests check

`0` and `1`, powers of two such as `1024` (one `1` and many `0`s), numbers like `2^k - 1` (all `1`s), `10^18`, numbers just below `10^18` that a JS `Number` rounds, and many numbers whose binary form is not a palindrome.

### Interview follow-ups

- "Print it in base 8 or base 16." Same recursion with `% 8` or `% 16`, and the letters `a` to `f` for 10 to 15.
- "Count the `1` digits instead of printing them." Return `n % 2 + count(n / 2)`, with 0 for `n = 0`.

**Reflection links a new idea to an old one: the stack that made a countdown come back up in the last chapter now puts the binary digits in the right order, with no reversing.**
