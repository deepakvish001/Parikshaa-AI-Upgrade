## Problem

**We get `n` roll numbers. They should be `1` to `n`, each once, but one number appears twice and another number is missing. We must return the repeated number and then the missing number, inside a function `repeatedAndMissing(a)`.**

```text
Input          Output
6              3 4
3 1 6 3 5 2
```

The number `3` appears twice. The numbers `1`, `2`, `5` and `6` appear once. The number `4` never appears. So we print `3 4`: the repeated one first, then the missing one.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. This problem looks like the "missing ticket" from the lesson, and that is exactly why it is worth slowing down: a small change in the story can break a trick that worked before.

Let's break the statement into its **key parts**:

- We get exactly **`n` numbers**, and every number is between `1` and `n`.
- **One** number appears **twice**. We call it the **repeated** number.
- **One** number appears **zero times**. We call it the **missing** number.
- Every other number from `1` to `n` appears **exactly once**.
- We return **two numbers, in a fixed order**: the repeated one first, then the missing one. Printing them the other way round is a wrong answer, even if both numbers are right.

Before any logic, let's write the shape of the code we will fill in:

```cpp
RepeatedMissing repeatedAndMissing(const vector<int>& a) {
    int n = a.size();
    // find the number that appears twice
    // find the number that appears zero times
    return {repeated, missing};
}
```

We don't know the body yet. But we know what goes in (the array), what comes out (two numbers in a small record), and that `n` is simply the length of the array.

### Questions about the array

- Can it be empty? **No**. There are at least 2 numbers, because we need one repeated and one missing.
- How long can it be? **Up to 10^5 numbers.**
- Is it sorted? **No**. The sheets come in any order.
- Can more than one number repeat? **No**. Exactly one repeats, exactly once more than it should.

### Questions about the values

- What is the smallest value? **1.** Roll numbers start at `1`, not `0`.
- What is the biggest value? **n.** This matters for the size of our array.
- Can the repeated number be `n`? **Yes**.
- Can the missing number be `n`? **Yes**. Then `n` appears zero times, and the biggest value in the list is smaller than `n`.
- Can the missing number be `1`? **Yes**.
- Can the repeated and the missing number be the same? **No**. They are always different.

> **Note:** "What is the biggest value?" decides the size of the count array. Values go up to `n`, so box `n` must exist. That means `n + 1` boxes, from `0` to `n`. Box `0` is simply never used.

### Questions about the output

- One line, two numbers, the repeated one first.
- Is there always an answer? **Yes**. The story guarantees one repeated and one missing number.

### Questions about size

- How big can sums get? If we add all the numbers, the total is about `n(n + 1) / 2`, which is about `5·10^9` for `n = 10^5`. That does **not** fit in a 32-bit `int`. If we add squares, it is about `3.3·10^14`. Any sum here needs `long long` in C++ and `long` in Java.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 6:  3 1 6 3 5 2   ->  3 4
```

**Why this example?** It is a normal case: the repeated number and the missing number are both in the middle, and the list is mixed up. We can check it by eye.

```text
n = 5:  4 1 2 4 3     ->  4 5
```

**Why this example?** The missing number is `n` itself. The biggest value in the list is only `4`, so code that sizes its array from the biggest value it sees, or stops its walk too early, will never find `5`.

```text
n = 2:  2 2           ->  2 1
```

**Why this example?** The smallest possible input. The repeated number is `n`, and the missing number is `1`. Both ends of the range in one tiny test.

```text
n = 4:  1 2 3 1       ->  1 4
```

**Why this example?** The repeated number is `1` and the missing number is `n`. Together with the last example, it checks that we never swap the two answers: in one the bigger number is repeated, in the other the smaller one.

We will use the first example for our hand run. It has six numbers: enough to see the pattern, and small enough to keep in our head.

Some observations:

- Both answers are about **how many times** a number appears: twice for one, zero times for the other.
- The order of the sheets does not matter. Only the counts do.
- Every value is between `1` and `n`, and `n` is at most `10^5`. That is small enough for one box per value.
- We must look at every number at least once, because the repeated one could be anywhere. So we cannot do better than `O(n)`.

### Brute force

The most direct idea: for each roll number `v` from `1` to `n`, walk the whole list and count how many times `v` appears. If the count is `2`, `v` is repeated. If the count is `0`, `v` is missing.

```python
for v in range(1, n + 1):
    c = a.count(v)
    if c == 2:
        repeated = v
    if c == 0:
        missing = v
```

This is correct, and it is a good first answer because it is easy to trust. But `a.count(v)` walks all `n` numbers, and we do it `n` times. For `n = 10^5`, that is `10^10` steps. Far too slow.

The slow part is clear: we count the same list again and again, once for every `v`. What if we counted **everything in one walk**?

### A first idea: the sum

The lesson had a neat trick for the missing ticket: `1 + 2 + ... + n = n(n + 1) / 2`, and the missing number is that total minus the sum of the list. Let's try it here.

On our example, `n = 6`, the total is `21`, and the sum of `3 1 6 3 5 2` is `20`. So `20 - 21 = -1`. What does `-1` mean?

Think about what happened to the sum. Compared to the perfect list `1 2 3 4 5 6`, our list **gained** an extra `3` and **lost** the `4`. So:

`sum - total = repeated - missing = 3 - 4 = -1`

That is one equation with **two** unknowns. The pair `(3, 4)` fits, but so do `(1, 2)`, `(5, 6)` and many others. **But one sum is not enough to tell the two numbers apart.** A common slip is to find the missing number some other way and then write `repeated = sum - total`. On our example that prints `-1 4`, because the sum lost the missing value too.

**Lesson: the sum trick works when only one thing is wrong. When two things are wrong, one equation cannot find two numbers. You need a second equation, or a different tool.**

Keep that in mind; we will come back to it. First, the simple tool.

### Optimal

We use the **count array** from the lesson. Values go up to `n`, so we make `n + 1` boxes, all `0`. For each number `x` in the list, we do `cnt[x] += 1`. Then we walk the boxes from `1` to `n`:

- a box that holds `2` is the **repeated** number;
- a box that holds `0` is the **missing** number.

```python
cnt = [0] * (n + 1)
for x in a:
    cnt[x] += 1
for v in range(1, n + 1):
    if cnt[v] == 2:
        repeated = v
    elif cnt[v] == 0:
        missing = v
```

Let's run it by hand on `3 1 6 3 5 2`, starting from index `0`. We have 7 boxes, `0` to `6`.

- `i = 0`, `x = 3`: `cnt[3] = 1`.
- `i = 1`, `x = 1`: `cnt[1] = 1`.
- `i = 2`, `x = 6`: `cnt[6] = 1`. Box `6` exists only because we made `n + 1` boxes.
- `i = 3`, `x = 3`: `cnt[3] = 2`.
- `i = 4`, `x = 5`: `cnt[5] = 1`.
- `i = 5`, `x = 2`: `cnt[2] = 1`.

Now the boxes `1` to `6` hold `1 1 2 0 1 1`. The walk:

- `v = 1`, `v = 2`: count `1`. Nothing.
- `v = 3`: count `2`. So `repeated = 3`.
- `v = 4`: count `0`. So `missing = 4`.
- `v = 5`, `v = 6`: count `1`. Nothing.

We return `3` and `4`, and the harness prints `3 4`. That is the expected output.

> **Note:** Look at the second example, `4 1 2 4 3` with `n = 5`. The walk must go all the way to `v = 5` to find that box `5` holds `0`. The walk goes to `n`, not to the biggest value we happened to see.

Let's recap what we have so far:

1. The brute force counts the whole list again for every `v`. Correct, but `O(n^2)`.
2. One sum gives only `repeated - missing`. Not enough to find either number.
3. One count array, filled in one walk and read in one walk, gives both numbers in `O(n)`.

A wrong turn worth seeing: in Java it is easy to write `new int[n]`, because "there are `n` numbers". But then the boxes are `0` to `n - 1`, and box `n` does not exist. The first time the list contains `n`, or the walk reaches `v = n`, Java throws `ArrayIndexOutOfBoundsException`. In C++ the same mistake quietly reads and writes memory that is not ours. **Lesson: the size of a count array is the biggest value + 1, not the number of values.**

### Another way: two sums

The count array uses `O(n)` extra memory. Can we do it with `O(1)`? Let's go back to the sum idea and **add a second equation**.

Call the repeated number `r` and the missing number `m`. Compared to the perfect list `1, 2, ..., n`:

1. **The sum.** Let `S` be the sum of the list and `T = n(n + 1) / 2`. The list gained `r` and lost `m`, so `S - T = r - m`. Call this `d`.
2. **The sum of squares.** Let `Q` be the sum of `x * x` over the list, and `TQ = 1*1 + 2*2 + ... + n*n = n(n + 1)(2n + 1) / 6`. The same reasoning gives `Q - TQ = r*r - m*m`.

Now a small piece of school algebra: `r*r - m*m = (r - m)(r + m)`. We already know `r - m = d`. And `d` is never `0`, because `r` and `m` are different. So we can divide:

`r + m = (Q - TQ) / d`

Now we know `r - m` and `r + m`. Adding them gives `2r`, so:

- `r = (d + (Q - TQ) / d) / 2`
- `m = r - d`

Let's check it on `3 1 6 3 5 2`, `n = 6`:

- `S = 20`, `T = 21`, so `d = -1`.
- `Q = 9 + 1 + 36 + 9 + 25 + 4 = 84`, `TQ = 91`, so `Q - TQ = -7`.
- `r + m = -7 / -1 = 7`.
- `r = (-1 + 7) / 2 = 3`, and `m = 3 - (-1) = 4`.

Again `3 4`. This way uses only a few variables, but every sum must be 64-bit: for `n = 10^5`, `TQ` is about `3.3·10^14`. It is also easier to get wrong: a sign slip, an `int` overflow, or a division in the wrong order. In an interview it is a great follow-up; for a first solution, the count array is clearer and safer, and that is the one we write below.

> **Note:** Notice how the two-sums way grew out of the wrong turn. The first idea failed because one equation could not find two numbers. The fix was not to throw the idea away, but to ask: "what second equation can I get?" Many good solutions are a failed idea plus one more piece.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the count array have `n + 1` boxes, so box `n` exists? Yes.
- Does the walk go from `1` to `n`, both ends included? Yes, `v <= n`.
- Do we test for `2` and for `0`, and not for "more than `0`"? Yes.
- Do we return the repeated number **first**? Yes; the harness prints the record in that order.
- If we used sums, would they be 64-bit? Here we use only counts, which are at most `2`, so `int` is enough.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each number dropping into its box, then the walk finding the box with `2` and the box with `0`.

[[visual:missing-and-repeated-dry-run]]

### What is the time complexity?

One walk over the `n` numbers to count, and one walk over `n` boxes to find the two answers. So the time complexity is `O(n)`. The two-sums way is also `O(n)`.

### What is the space complexity?

`O(n)` extra for the count array of `n + 1` boxes. The two-sums way needs only `O(1)` extra, which is its one real advantage.

### Interesting observations

- The same count array answers two questions at once: the box with `2` and the box with `0`. We did not need two different tools.
- The sum trick from the lesson silently stopped working when the story changed from "one missing" to "one missing and one repeated". A trick has conditions; check them every time.
- Adding a second equation, the sum of squares, rescued the sum idea. Two unknowns need two equations.
- The walk over the boxes finds the answers in increasing order of value, so the order of the sheets never matters, and a sorted list is no easier or harder than a mixed one.
- The size of the count array came from the **range of values** (`1` to `n`), not from the number of values. Here both happen to be `n`, which is exactly why it is easy to get wrong.

### Common mistakes

- Making `n` boxes instead of `n + 1`, so the value `n` has no box.
- Walking the boxes only up to `n - 1`, or only up to the biggest value seen, and missing `n` when it is the missing number.
- Printing the missing number first. Both numbers are right and the answer is still wrong.
- Using the single-sum trick: `sum - n(n + 1)/2` is `repeated - missing`, not either number on its own.
- In the two-sums way, using 32-bit `int` for the sums, which overflows long before `n = 10^5`.

### Edge cases our tests check

The smallest list `n = 2` (both `2 2` and `1 1`), the missing number equal to `n`, the missing number equal to `1`, the repeated number equal to `n`, a repeated and a missing number next to each other, sorted lists, and long lists of `100000` numbers.

### Interview follow-ups

- "Can you do it in `O(1)` extra memory?" Yes, with the sum and the sum of squares, in 64-bit. Explain why one sum is not enough.
- "What if you may change the array?" You can mark a value `x` as seen by making `a[x - 1]` negative; the box that is already negative when you visit it again is the repeated one, and the box that stays positive is the missing one.
- "What if two numbers are missing and none repeat?" The count array still works: walk and collect every box with `0`. With sums, you again need two equations.

**Reflection links a new idea to an old one: the missing-ticket problem used a seen array or a sum, and this problem shows when each one still works. The count array keeps working when the story changes; the sum needs one equation for every unknown.**
