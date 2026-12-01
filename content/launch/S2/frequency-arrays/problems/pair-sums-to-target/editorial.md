## Problem

**We get `n` card numbers, each from `0` to `1000000`, and a total `T`. Inside a function `countPairs(a, target)` we must count the pairs of positions `i < j` with `a[i] + a[j] = T`, in a 64-bit integer.**

```text
Input                Output
6 8                  3
3 5 4 4 5 1
```

The card `3` pairs with each of the two cards `5`: that is `2` pairs. The two cards `4` make `1` more. The card `1` would need a `7`, and there is none. So the answer is `3`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. In a counting problem, the most useful question is "what exactly is one thing I count?" Here one thing is a pair of positions.

Let's break the statement into its **key parts**:

- We get `n` **cards** in a row. Each card has a position and a number.
- A **pair** is two different positions `i < j`. The order inside a pair does not matter: `(i, j)` and `(j, i)` are the same pair, counted **once**.
- Two cards with the **same number** at different positions are different cards. They can make a pair.
- A card **cannot pair with itself**. This is important when `x + x = T`.
- We return **how many** pairs there are, not which ones. The number can be huge.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long countPairs(const vector<int>& a, int target) {
    // for every card, find how many cards can be its partner
    // count each pair exactly once
    return pairs;
}
```

We don't know the body yet. But we know what goes in (the cards and `T`), what comes out (one big count), and that the type of the answer is already a decision: `long long`.

### Questions about the array

- Can it be empty? **No**. There is at least 1 card.
- How long can it be? **Up to 10^5 cards.**
- Is it sorted? **No**.
- Can numbers repeat? **Yes**. Many cards can show the same number.

### Questions about each number

- Can a number be negative? **No**.
- Can it be `0`? **Yes**. So box `0` is a real box.
- What is the biggest number? **1000000.** Small enough for one box per number.

### Questions about T

- Can `T` be `0`? **Yes**. Then only two cards `0` make a pair.
- How big can `T` be? **Up to 2000000.** That is bigger than any card. So the partner `T - x` can be bigger than our last box.
- Can `T - x` be negative? **Yes**, when `x > T`. Then the card has no partner at all.

> **Note:** A value we compute, like `T - x`, is not always a valid index. Before we read `cnt[T - x]`, we must check `0 <= T - x <= top`.

### More questions

- If two pairs share a card, do both count? **Yes**. In `3 5 5` with `T = 8`, the card `3` is in two pairs, and the answer is `2`.
- Do we print the pairs? **No**. Only how many there are.

### Questions about the output

- One number. It can be `0`.
- How big can it be? If all `10^5` cards show `500000` and `T = 1000000`, every pair counts: `10^5 * (10^5 - 1) / 2`, which is `4999950000`. **That is more than `2^31 - 1 = 2147483647`.** So the answer needs 64 bits: `long long` in C++, `long` in Java.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
T = 8:  3 5 4 4 5 1   ->  3
```

**Why this example?** It has an ordinary pair with repeats (`3` with two `5`s), a pair of two equal cards (`4` and `4`, where `x + x = T`), and a card with no partner (`1`). It is small and random-looking.

```text
T = 10:  1 2 3 4   ->  0
```

**Why this example?** No pair at all. The answer `0` must come out naturally.

```text
T = 8:  4 4 4 4   ->  6
```

**Why this example?** Every card is `T / 2`. Every two of them make a pair: `4 * 3 / 2 = 6`. This example catches both "a card paired with itself" and "each pair counted twice".

```text
T = 7:  10 20 30 40   ->  0
```

**Why this example?** Every partner `T - x` is negative. Reading `cnt[T - x]` here without a check would read outside the array.

We will use the first example for our hand runs. It has every kind of card and stays small.

Some observations:

- For a card `x`, a partner must show **exactly** `T - x`. There is no other choice. So "how many partners does `x` have?" is the same as "how many cards show `T - x`?", which is one box of a count array.
- Every pair has a **left** card and a **right** card. If we count each pair only from its right card, we count it exactly once.
- A card is never its own partner. If we only look at cards **before** the current one, the current card is not among them.

### Brute force

Let's start from index 0 with the most direct idea: try every pair `i < j` and check the sum.

On `3 5 4 4 5 1` with `T = 8`:

- `i = 0` (card `3`): `3 + 5 = 8` yes, `3 + 4 = 7` no, `3 + 4 = 7` no, `3 + 5 = 8` yes, `3 + 1 = 4` no. Two pairs.
- `i = 1` (card `5`): `5 + 4 = 9` no, `5 + 4 = 9`, `5 + 5 = 10`, `5 + 1 = 6`. None.
- `i = 2` (card `4`): `4 + 4 = 8` yes, `4 + 5 = 9`, `4 + 1 = 5`. One pair.
- `i = 3` (card `4`): `4 + 5 = 9`, `4 + 1 = 5`. None.
- `i = 4` (card `5`): `5 + 1 = 6`. None.

Total `3`. In code:

```python
pairs = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] + a[j] == target:
            pairs += 1
```

This is correct. Starting `j` at `i + 1` gives `i < j`, so no pair is counted twice and no card meets itself. But the number of pairs to try is `n * (n - 1) / 2`, about `5 * 10^9` for `10^5` cards. Far too slow.

What could be better? The boxes of time:

- `O(n log n)` usually means sorting. We have not learned it yet (stage S3), and sorting moves cards around, which makes "which pairs?" harder to think about.
- `O(n + top)` means one pass over the cards with `O(1)` work per card, plus a count array. That needs us to answer "how many partners?" in one step. A count array does exactly that.

> **Note:** Write down every idea that fits the limits, then try each one on your example. Don't throw an idea away before it fails on paper.

### Optimal

**First try: count everything, then look up.** Fill a count array with **all** the cards first. Then, for each card `x`, add `cnt[T - x]`. On our example the full counts are `cnt[1] = 1`, `cnt[3] = 1`, `cnt[4] = 2`, `cnt[5] = 2`. Now:

- card `3`: `cnt[5] = 2`. Total `2`.
- card `5`: `cnt[3] = 1`. Total `3`.
- card `4`: `cnt[4] = 2`. Total `5`.
- card `4`: `cnt[4] = 2`. Total `7`.
- card `5`: `cnt[3] = 1`. Total `8`.
- card `1`: `T - 1 = 7`, no box. Total `8`.

**But that is the wrong answer!** We got `8`, not `3`. Two things went wrong:

1. **Each pair was counted twice.** The pair (`3`, first `5`) was found from the card `3` and again from the card `5`.
2. **A card paired with itself.** Each card `4` looked in box `4` and found 2 cards, one of which was **itself**.

We could fix it: subtract `1` for each card with `x + x = T`, then divide by `2`. That gives `(8 - 2) / 2 = 3`. It works, but it is easy to forget one of the two fixes, and learners do: subtract but forget to halve, or halve but forget to subtract. **Lesson: if you count first and look up later, every card can see itself and every pair from both sides.**

**Better: look before you add.** Walk the cards from left to right, and let the count array hold only the cards we have **already passed**. For each card `x`:

1. Look: `need = T - x`. If `0 <= need <= top`, add `cnt[need]` to the answer. These are the earlier cards that pair with `x`.
2. Add: `cnt[x] += 1`, so later cards can pair with this one.

The order of these two lines is the whole trick. When we look, the current card is **not yet** in any box, so it cannot find itself. And each pair is counted only when we stand on its **right** card, so it is counted once.

Let's run it by hand on `3 5 4 4 5 1`, `T = 8`, from index 0. Here `top = 5`, so the boxes are `0` to `5`, all `0`, and `pairs = 0`.

- `i = 0`, card `3`: `need = 5`, `cnt[5] = 0`. `pairs = 0`. Then `cnt[3] = 1`.
- `i = 1`, card `5`: `need = 3`, `cnt[3] = 1`. `pairs = 1`. Then `cnt[5] = 1`.
- `i = 2`, card `4`: `need = 4`, `cnt[4] = 0`. `pairs = 1`. Then `cnt[4] = 1`. **The card did not find itself, because it was not in the box yet.**
- `i = 3`, card `4`: `need = 4`, `cnt[4] = 1`, that is the first `4`. `pairs = 2`. Then `cnt[4] = 2`.
- `i = 4`, card `5`: `need = 3`, `cnt[3] = 1`. `pairs = 3`. Then `cnt[5] = 2`.
- `i = 5`, card `1`: `need = 7`, bigger than `top = 5`, so no box to read. `pairs = 3`. Then `cnt[1] = 1`.

The answer is `3`. Each pair was found exactly once, from its right card: (`3`, `5`) at `i = 1`, (`4`, `4`) at `i = 3`, (`3`, `5`) at `i = 4`.

Why is this always exactly right, and not only on our example? Take any lucky pair at positions `i < j`. When the walk stands on `j`, the card at `i` is already in its box, because `i` came earlier, and it shows `T - a[j]`. So the pair adds `1` at step `j`. At step `i`, the card at `j` is not in any box yet, so the pair adds nothing there. And at any other step, the pair is not involved at all. So every pair adds exactly `1`, and nothing else adds anything. That is the whole proof.

Let's also check the all-`4` example, `T = 8`. The cards find `0`, `1`, `2` and `3` earlier `4`s, so the answer is `0 + 1 + 2 + 3 = 6`. That matches `4 * 3 / 2 = 6`.

**One more wrong turn: the type of the answer.** If `pairs` is an `int`, everything above still works on small tests. Then a test with `10^5` cards of `500000` and `T = 1000000` arrives. The true answer is `4999950000`, more than `2^31 - 1`. In Java the `int` silently wraps around and prints a strange number. In C++ an `int` overflow is undefined behaviour, which is even worse. **Lesson: before you write the type, estimate the biggest answer. `n * n / 2` with `n = 10^5` needs 64 bits.**

Let's recap what we found:

1. A count array of the cards seen **so far**, of size `top + 1`.
2. For each card, **look first** (`cnt[T - x]`, if it is a real box), **then add** (`cnt[x]++`).
3. The answer is a 64-bit integer.

In pseudocode:

```text
top = largest card
cnt = top + 1 boxes of 0
pairs = 0                      (64-bit)
for x in a, from left to right:
    need = T - x
    if 0 <= need <= top: pairs += cnt[need]
    cnt[x] += 1
```

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is the count array size the largest card **+ 1**? Yes, `top + 1`.
- Do we check `need >= 0` and `need <= top` before reading `cnt[need]`? Yes, both sides.
- Does the look come **before** the add? Yes, so no card finds itself.
- Is `pairs` 64-bit? Yes, `long long` in C++, `long` in Java. In Python every integer is big enough, and in JavaScript a normal number holds `5 * 10^9` exactly.
- Is each `cnt[need]` an `int`? Yes, it is at most `10^5`. Only the sum needs 64 bits.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. For each card, first the look into box `T - x`, then the card goes into its own box.

[[visual:pairs-walk-dry-run]]

### What is the time complexity?

Finding `top` and the walk take `O(n)`, with `O(1)` work per card. Making the count array takes `O(top)`. So the time complexity is `O(n + top)`.

### What is the space complexity?

`O(top)` extra for the count array, about 4 MB of `int` when `top = 1000000`.

### Interesting observations

- "Look, then add" counts each pair from its right card. It turns `n * n` pairs into `n` look-ups.
- The same loop with the lines swapped (add, then look) counts each card with itself when `x + x = T`. One swapped line is a real bug.
- The count array holds the **past**, not the whole input. A count array does not have to be filled before we use it.
- The walk never looks into the future. That is why the same idea works when the cards arrive one by one, as on a live counter: after each new card we already know the answer so far.
- The answer `n * (n - 1) / 2` shows up whenever all cards are equal to `T / 2`: every two cards make a pair.

### Common mistakes

- Filling the count array with all cards first, so each pair is counted twice.
- Letting a card pair with itself when `x + x = T`.
- Keeping the answer in an `int`.
- Reading `cnt[T - x]` when `T - x` is negative or bigger than `top`. In Java that throws; in C++ it reads garbage.
- Making the count array only `T + 1` boxes, or only `1000000` boxes: always size it by the largest card you can read.

### Edge cases our tests check

One card; two cards `0` with `T = 0`; the biggest cards and `T = 2000000`; no pair at all; every card equal to `T / 2`; partners that are negative or past the last box; `10^5` cards making about `5 * 10^9` pairs (for the `int` trap); and long random inputs.

### Related problems

- `first-repeated-roll`: the same "look at the past, then add" walk, stopping at the first card already seen.
- `kth-smallest-by-counting`: a count array filled once, then walked.
- `values-seen-k-times`: a count array filled once, then tested box by box.

### Interview follow-ups

- "The numbers go up to `10^9`." One box per number is impossible; the same walk works with a hash map (stage S3).
- "Print one pair, not the count." In the same walk, also remember the position of one earlier card with each value; when `cnt[T - x] > 0`, you have a pair.
- "Count pairs with `a[i] - a[j] = D`." The partner of `x` is `x - D` or `x + D`; the same look-then-add walk works.

**Reflection links a new idea to an old one: a count array of the past turns "is there a partner?" into one box, and the order "look, then add" counts every pair once.**
