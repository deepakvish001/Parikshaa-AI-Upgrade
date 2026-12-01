## Problem

**There are `t` rounds, and each round is a list of question numbers from `1` to `1000`. For each round, print `YES` if all its numbers are different and `NO` otherwise. Write `allDistinct(a)`, using one count array for all rounds.**

```text
Input          Output
3              YES
4              NO
5 12 7 1       YES
3
9 9 4
2
5 12
```

Round 2 uses `9` twice. Round 3 reuses `5` and `12` from round 1, but that is a different round, so it is still `YES`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** When a problem has many test cases, ask: "Does anything carry over from one test to the next?" Here the answer should be **nothing**, and keeping it that way is the real lesson.

Let's break the statement into its **key parts**:

- We get **`t` rounds**, and each is checked **on its own**.
- A round is `NO` if **any** number appears **two or more** times.
- Numbers are small: **`1` to `1000`**.
- The function shares **one count array** across rounds, so it must **clean up** after itself. This is important.

Before any logic, let's write the shape of the code we will fill in:

```cpp
const int MAXV = 1000;
int cnt[MAXV + 1];  // shared by all rounds

bool allDistinct(const vector<int>& a) {
    // true if all values of a are different; leave cnt all 0 again
}
```

We don't know the body yet. But we know what goes in (one round), what comes out (true or false), and the promise we must keep (`cnt` is all `0` when we return).

### Questions about the rounds

- Can a round have one number? **Yes**, and it is always `YES`.
- Can a round have more than `1000` numbers? **Yes**, up to `2000`. Then a repeat is certain.
- Can the same number appear in two rounds? **Yes**, and that is allowed.
- How much input in total? **At most `10^5` numbers** over all rounds, and up to `10^4` rounds.

### Questions about the output

- One word per round: `YES` or `NO`, in order.
- Is "three times" different from "two times"? **No**, both are `NO`.

> **Note:** "Sum of `n` is at most `10^5`" is a hint about speed. It says the total work over all rounds should depend on the numbers you read, not on `t` times something big.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
6 6          ->  NO
```

**Why this example?** The smallest repeat: two equal numbers.

```text
2 7 2 9 7    ->  NO
```

**Why this example?** Two numbers repeat, and each appears **exactly twice**. Code that waits for a count of `3` says `YES` here, which is wrong.

```text
round 1: 5 12 7 1   ->  YES
round 2: 9 9 4      ->  NO
round 3: 5 12       ->  YES
```

**Why this example?** Round 3 reuses numbers from round 1. If the counts from round 1 are still in the array, round 3 wrongly says `NO`. We will use it for the hand run.

Some observations:

- Inside a round, the question is "has this number been seen **in this round**?"
- A count array with `1001` boxes answers it in one step.
- Between rounds, every box must go back to `0`.

### Brute force

For each round, compare every pair of positions.

```python
ok = True
for i in range(n):
    for j in range(i + 1, n):
        if a[i] == a[j]:
            ok = False
```

This is correct, and it needs no shared array, so nothing can leak. But a round of `2000` numbers makes about `2·10^6` pair checks, and there can be many such rounds.

### Optimal

**Count.** For each `x` in the round, do `cnt[x]++`. If the box just reached `2`, the round has a repeat: set `ok = false`.

**Reset.** Before returning, the boxes this round touched must go back to `0`. There are two ways:

- Clear all `1001` boxes. With `10^4` rounds that is about `10^7` steps. That works here, but the habit does not scale: with values up to `10^6` it would be `10^10`.
- **Walk the same round again and set `cnt[x] = 0` for each of its values.** That is `n` steps, the same as the counting. **Reset only what you used.**

```python
cnt = [0] * (MAXV + 1)

def all_distinct(a):
    ok = True
    for i in range(len(a)):
        x = a[i]
        cnt[x] += 1
        times = cnt[x]
        if times == 2:
            ok = False
    for x in a:
        cnt[x] = 0
    return ok
```

We do not stop early at the first repeat, on purpose: the reset loop needs every box we touched, and finishing the count keeps the code simple.

Let's run it by hand on the first sample, starting from index 0 of each round:

- Round 1, `5 12 7 1`: boxes `5`, `12`, `7`, `1` each become `1`. No `2`, so `ok` stays true. Reset: all four go back to `0`. Print `YES`.
- Round 2, `9 9 4`: `cnt[9] = 1`, then `cnt[9] = 2`, so `ok = false`; `cnt[4] = 1`. Reset boxes `9`, `9`, `4`. Print `NO`.
- Round 3, `5 12`: `cnt[5] = 1`, `cnt[12] = 1`, because round 1 cleaned them. Print `YES`.

A wrong turn worth seeing: skip the reset. Then in round 3, `cnt[5]` goes from `1` to `2`, and we print `NO` for a fair round. Worse, the error grows: every later round inherits all earlier counts. **Lesson: shared state between test cases must be cleaned, and the cheap way is to undo exactly what you did.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `cnt` have `1001` boxes, so `cnt[1000]` is legal? Yes.
- Is the repeat test `cnt[x] == 2` (or `>= 2`), not `> 2`? Yes.
- Does the reset run on **every** path, `YES` and `NO`? Yes, it runs before the only `return`.
- Is the big shared array global in C++ and static in Java? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the counts inside each round, and the reset at the end of each round.

[[visual:all-distinct-dry-run]]

### What is the time complexity?

Each round costs `O(n)` for counting plus `O(n)` for the reset. Over all rounds the time complexity is `O(sum of n)`, at most about `2·10^5` steps.

### What is the space complexity?

`O(1000)` for the shared count array, made once.

### Interesting observations

- The reset loop is the counting loop run "backwards": it undoes exactly what was done.
- The cost of a reset should match the size of the test, not the size of the array.
- A round with more than `1000` numbers must repeat, by the pigeonhole idea: more numbers than boxes.

### Common mistakes

- Never resetting, so later rounds see old counts.
- Testing `cnt[x] > 2`, which misses a number seen exactly twice.
- Returning early at the first repeat and skipping the reset.
- Clearing the whole array in every round when values are large.

### Edge cases our tests check

A round of one number, the same round twice, a `NO` round followed by rounds that reuse its numbers, numbers seen exactly twice, one number six times, `1000` different numbers in one round, `2000` numbers in one round, and `10^4` short rounds from the same few numbers.

### Interview follow-ups

- "Print how many different numbers each round has." Add `1` whenever a box goes from `0` to `1`.
- "Values up to `10^9`?" Use a hash set per round, or sort the round in a later stage and compare neighbours.

**Reflection links a new idea to an old one: resetting only the used boxes is the same "count, then undo" pair you would use with any shared counter.**
