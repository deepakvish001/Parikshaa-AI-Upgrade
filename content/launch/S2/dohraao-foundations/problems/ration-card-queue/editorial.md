## Problem

**For each day we get the list of ration card numbers in the queue. We must print how many different card numbers appear two or more times. Each day starts from zero.**

```text
Input                Output
3                    2
6                    1
4 7 4 9 7 4          1
3
1000000 1 1000000
4
9 9 9 9
```

On day 1, card 4 comes three times and card 7 comes twice. Card 9 comes once. So two different cards repeat, and the answer is `2`, not `3`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. This chapter asks us to use Polya's four steps on purpose: understand, plan, code, check.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. Read the words slowly and ask which pattern they point to.

Let's break the statement into its **key parts**:

- We get `t` **days**, and each day is **separate**.
- A day is a list of `n` **card numbers**, each from 1 to 1000000.
- We count **different card numbers** whose count is **at least 2**. We do not count the extra copies.
- A card seen once is not counted, and the answer can be `0`.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read t
    // for each day: read n, read the n card numbers
    //     count how many card numbers reach a count of 2
    //     print that number
    //     clean the boxes this day used
    return 0;
}
```

### Questions about the input

- Can a day be empty? **No**. `n` is at least 1.
- How big is a card number? **1 to 10^6**.
- Is the list sorted? **No**.
- How many cards in all? **At most 2·10^5**, over all days together.
- How many days? **Up to 2·10^4**. Many days can be tiny.

### Questions about the output

- One number per day, in the order of the days.
- The answer is at most `n / 2`, so an `int` is enough.

> **Note:** The question "how many days?" matters here as much as "how many cards?". With `2·10^4` days, any work that is done once per day must be small.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4 7 4 9 7 4   ->  2
```

**Why this example?** Card 4 appears three times. It checks that a card counts once, however many copies it has.

```text
day 1: 5 8 1   ->  0
day 2: 8 5     ->  0
```

**Why this example?** Cards 5 and 8 appear once on each day. If the counts of day 1 are kept, they look repeated on day 2. That would print `2`, which is wrong.

```text
9 9 9 9       ->  1
```

**Why this example?** One card fills the whole list. The answer is still `1`.

Some observations:

- A card number is a **small whole number** (at most 10^6), and we must **count** how often each appears. That points to a **count array**: one box per card number, as in the frequency chapter.
- A card should be counted **at the moment its box becomes 2**. The third and later copies make the box 3, 4 and so on, and they are not new repeats.
- The array has 10^6 + 1 boxes, but one day may have only 5 cards. Cleaning all 10^6 boxes every day is the slow part we must avoid.

### Brute force

For every card, look back to see if we met it before. If this is its first time, count its copies in the whole list:

```python
for i in range(n):
    first_time = True
    for j in range(i):
        if cards[j] == cards[i]:
            first_time = False
    if first_time:
        times = 0
        for j in range(n):
            if cards[j] == cards[i]:
                times += 1
        if times >= 2:
            repeated += 1
```

This is correct, but it compares every pair of cards: about `n^2` steps. For one day of 10^5 cards that is 10^10 steps. Far too slow.

### Optimal

Keep one global array `cnt` of size 10^6 + 1. For each card: `cnt[card] += 1`, and if `cnt[card] == 2`, add 1 to the answer. After the day, walk the same list of cards again and set `cnt[card] = 0`. Only the boxes this day touched are cleaned, so the cleaning costs `n`, not 10^6.

Let's run it by hand on day 1 of the sample, starting from index 0:

- Index 0: card 4, `cnt[4] = 1`.
- Index 1: card 7, `cnt[7] = 1`.
- Index 2: card 4, `cnt[4] = 2`. It just became 2, so `repeated = 1`.
- Index 3: card 9, `cnt[9] = 1`.
- Index 4: card 7, `cnt[7] = 2`, so `repeated = 2`.
- Index 5: card 4, `cnt[4] = 3`. Not equal to 2, so no change.
- Print `2`, then set boxes 4, 7, 9 back to 0.

A wrong turn worth seeing: a first try adds 1 whenever `cnt[card] >= 2`. On day 1 that counts card 4 twice (at counts 2 and 3) and prints `3`. **Lesson: when you count "how many different things", count each thing once, at the exact moment it qualifies.**

A second wrong turn: after each day, cleaning every box with `for v in range(10**6 + 1): cnt[v] = 0`, or making a fresh array inside the loop over days. It is correct, but with `2·10^4` days it touches `2·10^10` boxes. **Lesson: reset what you used, not everything you own.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the array of size 10^6 + 1, so box 1000000 exists? Yes.
- Is the test `== 2`, not `>= 2`? Yes.
- Do we keep the day's cards in a list, so we can clean their boxes? Yes.
- Is every touched box back at 0 before the next day? Yes.
- Is the array global (C++) or static (Java), so it is not made again every day? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each time a box reaches 2, and each printed answer.

[[visual:ration-card-queue-dry-run]]

### What is the time complexity?

Each card is counted once and cleaned once, so the time complexity is `O(n)` per day and `O(2·10^5)` over the whole input. The big array is made once, at the start.

### What is the space complexity?

`O(10^6)` for the count array, plus the cards of one day.

### Interesting observations

- "Count each value once" becomes "count at the moment the box becomes 2". No second walk over the boxes is needed.
- The list of cards doubles as the list of boxes to clean.
- The constraint on `t` is a hint: it tells us that per-day work must not depend on 10^6.

### Common mistakes

- No reset between days, so a card from an earlier day looks repeated.
- Using `>= 2`, which counts the extra copies.
- Clearing the whole array every day, which is too slow when there are many days.

### Edge cases our tests check

A card repeated five times, two days that share the same cards once each, three one-card days with the same card, a day where every card is in a pair, the largest card number, `2·10^4` tiny days and one day with 10^5 cards.

### Interview follow-ups

- "Print the card numbers that repeat, in increasing order." Walk the boxes from 1 to 10^6 once at the end, or keep the repeats in a list and sort them later in S3.
- "Card numbers go up to 10^12." A count array is too big; that needs a map, which comes in a later stage.

**Reflection links a new idea to an old one: this is the count array from the frequency chapter, with the per-test reset rule written down in our mistake diary.**
