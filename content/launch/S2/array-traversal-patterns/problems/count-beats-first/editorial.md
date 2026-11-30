## Problem

**We get the scores of a game in the order they were played. Kabir's score is in box 0. We must count how many later scores are strictly bigger than his, inside a function `countBeatsFirst(a)`.**

```text
Input                Output
7                    3
42 38 51 42 60 45 39
```

Kabir scored `42`. Later, `51`, `60` and `45` are bigger than `42`. The second `42` is only a tie, so the answer is `3`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. One answer can change the loop, the comparison or an edge case.

Let's break the statement into its **key parts**:

- We get `n` and then `n` **scores**, in the order the players played.
- The **first score**, `a[0]`, is the one to beat. It stays the same for the whole walk.
- We count only scores **after** box 0. Kabir does not beat himself.
- "Beat" means **strictly bigger**. A tie does not count. This is important.
- We **return a number**, the count. The harness prints it.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int countBeatsFirst(const vector<int>& a) {
    int first = a[0];
    int count = 0;
    // walk the later scores and count the winners
    return count;
}
```

We don't know the loop yet. But we know what goes in (the array), what comes out (one count), and the two variables we need.

### Questions about the list

- Can the list be empty? **No**. There is at least 1 score, so `a[0]` always exists.
- How long can it be? **Up to 10^5 scores.**
- Can two scores be equal? **Yes**. Ties are allowed, and ties do not count.
- Is the list sorted? **No**.

### Questions about the scores

- How big is a score? **From 0 to 10^9.** That fits in a 32-bit `int`, and we never add scores, so `int` is enough.
- Can a score be 0? **Yes**. If Kabir scored 0, every positive score beats him.

### Questions about the output

- What is the smallest answer? **0**: nobody beat Kabir, or he played alone.
- What is the biggest answer? **n - 1**: every other player beat him.

> **Note:** These questions look small, but each one matters. "Does a tie count?" decides between `>` and `>=`, and that one character is the whole problem.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
42 38 51 42 60 45 39   ->  3
```

**Why this example?** It has winners, losers and one tie with the first score. The scores also go up and down, so we can see the difference between "bigger than the first" and "bigger than the one before".

```text
5                      ->  0
```

**Why this example?** Kabir is alone. There are no later scores, so the loop must not run at all, and the answer is `0`.

```text
50 10 20 30 40 49      ->  0
```

**Why this example?** Every score after `10` is a rise, but none of them reaches `50`. A loop that compares with the wrong box would count four rises here.

We will use the first example for our hand run. Seven scores are enough to show every case and small enough to keep in our head.

Some observations:

- The score to beat **never changes**. We can read it once into a variable `first`.
- Each later score needs **one question**: is it bigger than `first`? This is the counting pattern from the lesson: a counter that starts at `0` and grows by `1` when the test passes.
- Box 0 must be **skipped**, so the loop starts at `i = 1`.

### Brute force

The most direct idea: make a list of all the winners, then count the list.

```python
winners = [s for s in scores[1:] if s > scores[0]]
print(len(winners))
```

This is correct and fast. But it builds a whole new list only to ask its length. We only need the number, so a counter is enough.

### Optimal

We keep `first = a[0]` and `count = 0`. Then we walk `i` from `1` to `n - 1`. If `a[i] > first`, we add `1` to `count`.

```python
def count_beats_first(a):
    first = a[0]
    count = 0
    for i in range(1, len(a)):
        if a[i] > first:
            count += 1
    return count
```

Let's run it by hand on `42 38 51 42 60 45 39`, starting from index 0:

- `i = 0` is Kabir. We only read it: `first = 42`, `count = 0`.
- `i = 1`: `38 > 42`? No. `count = 0`.
- `i = 2`: `51 > 42`? Yes. `count = 1`.
- `i = 3`: `42 > 42`? No, a tie. `count = 1`.
- `i = 4`: `60 > 42`? Yes. `count = 2`.
- `i = 5`: `45 > 42`? Yes. `count = 3`.
- `i = 6`: `39 > 42`? No. `count = 3`.

The answer is `3`, the same as the expected output.

A wrong turn worth seeing: it is tempting to write `a[i] > a[i - 1]`, because many array problems compare neighbours. On our example that counts `51` (after `38`) and `60` (after `42`) and prints `2`. On `50 10 20 30 40 49` it prints `4`, but nobody beat `50`. Another slip is starting the loop at `0` with `>=`: then `a[0] >= a[0]` is true and Kabir counts himself, and the tie `42` counts too, so we print `5`. **Lesson: say out loud what each comparison is against. Here it is always `first`, never the neighbour.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `first` read **once**, before the loop? Yes.
- Does the loop start at `i = 1`, so Kabir is skipped? Yes.
- Is the test strict, `>`, so a tie does not count? Yes.
- With one score, does the loop run zero times and return `0`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which box is compared with `first`, and when the count grows.

[[visual:count-beats-first-dry-run]]

### What is the time complexity?

The loop looks at each later score once and does one comparison, so the time complexity is `O(n)`. We must read every score anyway, so we cannot do better.

### What is the space complexity?

`O(1)` extra: two variables, `first` and `count`. The brute force used `O(n)` extra for its list of winners.

### Interesting observations

- Copying `a[0]` into `first` gives the fixed value a **name**. The code then reads like the question: "is this score bigger than the first?"
- The difference between `>` and `>=` is one character, but here it changes the answer on every tie.
- Comparing with `a[0]` and comparing with `a[i - 1]` are two different questions. Both are common, so read the statement twice.

### Common mistakes

- Using `>=`, which counts ties as wins.
- Starting the loop at `0`, which counts Kabir against himself.
- Comparing with the previous score, `a[i - 1]`, instead of the first.

### Edge cases our tests check

One player only, two players with a tie, every score equal, falling scores, rising scores that never reach the first, a first score of `0`, a first score of `1000000000`, and long lists of `75000` scores where every later player wins.

### Interview follow-ups

- "Count the players who did **worse** than Kabir." Flip the test to `a[i] < first`.
- "Count how many players beat **everyone before them**." Now the value to beat changes: keep the best score so far and update it after each player.

**Reflection links a new idea to an old one: counting is a sum of 1s, and the only new part here is choosing what to compare against.**
