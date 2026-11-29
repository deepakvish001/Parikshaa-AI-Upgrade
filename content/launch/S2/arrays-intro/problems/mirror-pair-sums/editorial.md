## Problem

**We get `n` numbers on a paper strip. When the strip is folded in half, box `i` lands on box `n - 1 - i`. We must return the sum of every such pair, from the outside in, and for odd `n` the middle box is added to itself. The function is `mirrorPairSums(a)`.**

```text
Input                       Output
11                          13 8 6 13 6 18
3 8 1 6 2 9 4 7 5 0 10
```

`3 + 10 = 13`, `8 + 0 = 8`, and so on. Box `5` (the sixth box) is the middle, so it gives `9 + 9 = 18`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n`, the **number of boxes**, and then the `n` **numbers**, from left to right.
- Box `i` pairs with its **mirror box `n - 1 - i`**. Box `0` pairs with box `n - 1`.
- We go **from the outside in**, so the answer has one sum per pair.
- For **odd** `n`, the middle box is its own mirror and is **added to itself**. This is important.
- We **return a new array** of `(n + 1) / 2` sums. The harness prints it.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<long long> mirrorPairSums(const vector<int>& a) {
    int n = a.size();
    int m = (n + 1) / 2;
    vector<long long> r(m);
    // fill r: box i gets a[i] plus its mirror box
    return r;
}
```

We don't know the loop yet. But we know what goes in (the array `a`), what comes out (`m` sums), and that the sums are 64-bit.

### Questions about the strip

- Can it be empty? **No**. There is at least 1 box.
- Can `n` be odd? **Yes**. Then there is a middle box.
- Can `n` be 1? **Yes**. The only box is the middle, and the answer is that number twice.
- How long? **Up to 5·10^4 boxes.**

### Questions about the numbers

- Can they be negative? **No**. They are from 0 to 2·10^9.
- How big can a sum get? **`2000000000 + 2000000000 = 4000000000`.** A 32-bit `int` holds at most `2147483647`, so the sum needs `long long` in C++ and `long` in Java.

> **Note:** "How big can the answer get?" is the question that saves you here. Each number fits in an `int`, but the sum of two of them does not. Always check the answer's range, not only the input's.

### Questions about the output

- One line of `(n + 1) / 2` numbers: `3` for `n = 5`, `2` for `n = 4`, `1` for `n = 1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 8 1 6 2 9 4 7 5 0 10   ->  13 8 6 13 6 18
```

**Why this example?** It is odd, so it has a middle box, and the numbers are all different. We can see which box meets which.

```text
5                        ->  10
```

**Why this example?** One box. The loop has exactly one step, and in that step the box meets itself. It is the smallest case of the middle rule.

```text
2000000000 7 1 1500000000  ->  3500000000 8
```

**Why this example?** It is even, so there is no middle. And the first sum is bigger than any 32-bit `int`, so it checks the data type.

We will use the first example for our hand run. Eleven boxes give six steps: five pairs and the middle.

Some observations:

- The mirror of box `i` is `n - 1 - i`. The two indexes always add up to `n - 1`.
- As `i` goes up, the mirror comes down. They meet in the middle.
- After the middle, every pair would come again from the other side. So we stop at the middle.

### Brute force

A direct idea: build the strip **backwards** in a second array, then add the two arrays box by box. Box `i` of the backwards strip is exactly the mirror of box `i`.

```python
backwards = []
pos = n - 1
while pos >= 0:
    backwards.append(a[pos])
    pos -= 1
sums = []
for i in range(n):
    sums.append(a[i] + backwards[i])
```

This is correct, but it makes `n` sums, and the second half repeats the first half in reverse. We then have to cut the list to `(n + 1) // 2` sums. We can skip the extra array and the extra half.

### Optimal

We use the mirror index directly and stop at the middle. The loop makes `m = (n + 1) / 2` steps:

```python
def mirror_pair_sums(a):
    n = len(a)
    m = (n + 1) // 2
    r = [0] * m
    for i in range(m):
        r[i] = a[i] + a[n - 1 - i]
    return r
```

In C++ the line is `r[i] = (long long)a[i] + a[n - 1 - i];`, and in Java `(long) a[i]`. Let's run it by hand on our example, where `n = 11` and `m = 6`, starting from index `0`:

- `i = 0`: mirror `10`. `r[0] = 3 + 10 = 13`.
- `i = 1`: mirror `9`. `r[1] = 8 + 0 = 8`.
- `i = 2`: mirror `8`. `r[2] = 1 + 5 = 6`.
- `i = 3`: mirror `7`. `r[3] = 6 + 7 = 13`.
- `i = 4`: mirror `6`. `r[4] = 2 + 4 = 6`.
- `i = 5`: mirror `5`. The box meets itself. `r[5] = 9 + 9 = 18`. Now `i` becomes `6`, `i < m` is false, and the loop stops.

The answer is `13 8 6 13 6 18`, the expected output.

A wrong turn worth seeing: "Half of `n` is `n / 2`, so let's loop while `i < n / 2`." For `n = 11`, `n / 2` is `5`, so the loop stops after `i = 4`. The middle box is never reached and `r[5]` stays `0`. For even `n` it works, which is why this bug hides so well. **Lesson: when you split something in half, try one odd and one even size by hand. `(n + 1) / 2` counts the middle; `n / 2` does not.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop make `(n + 1) / 2` steps, not `n / 2`? Yes.
- Is the mirror `n - 1 - i`, not `n - i`? Yes: at `i = 0` it is the last box.
- Is the sum computed in 64-bit, by turning `a[i]` into a `long long` before the `+`? Yes.
- Is `r` an array of 64-bit values? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the two boxes that meet and the sum written into `r`.

[[visual:mirror-pair-sums-dry-run]]

### What is the time complexity?

The loop makes `(n + 1) / 2` steps, each one addition, so the time complexity is `O(n)`.

### What is the space complexity?

`O(n)` for the answer array `r`, which has about `n / 2` boxes. Nothing else is stored.

### Interesting observations

- A box and its mirror always add up to `n - 1` in index. That one rule replaces the second, backwards array.
- Odd and even lengths behave differently only at the middle. The formula `(n + 1) / 2` handles both.
- In Java, `long r = a + b;` with two `int` values still overflows: the `+` happens in `int` first. The cast must come **before** the addition.

### Common mistakes

- Looping while `i < n / 2`, which misses the middle box for odd `n`.
- Adding two `int` values and storing the result in a `long`, after it has already overflowed.
- Looping over all `n` boxes, so every pair is printed twice.
- Writing the mirror as `n - i`, which reads one box past the end at `i = 0`.

### Edge cases our tests check

A single box, two boxes, three boxes, odd and even strips, a strip where only the middle is not zero, all zeros, the biggest sums `4000000000` for a pair and for the middle, and long strips of `50000` and `49999` boxes.

### Interview follow-ups

- "Print the pairs as two numbers instead of their sum." Same loop, print `a[i]` and `a[n - 1 - i]`; for the middle, decide with the statement whether to print it once or twice.
- "Is the strip the same after folding, box for box?" Check `a[i] == a[n - 1 - i]` for the first half only: that is a palindrome test.

**Reflection links a new idea to an old one: the reverse loop showed that `i` and `n - 1 - i` move together, and here we read both ends in one step.**
