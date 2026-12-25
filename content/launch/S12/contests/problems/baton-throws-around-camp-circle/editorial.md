## Problem

**Count the places of the circle that the baton ever reaches.**

```text
Input     Output
12 4      6
3 5 3 5
```

The card adds up to 16, and on 12 places that is a move of 4. Each round starts at 0, 4 or 8, and the two classes of prefix sums, 0 and 3 modulo 4, give 6 places.

## Understand The Problem

- `n` is the number of places in the circle.
- `a` is the card, used again and again.
- A move of `n` places, or of 0, leaves the baton where it is.

> **Note:** The circle can have 10^12 places, so you cannot mark them one by one.

## Coming Up With The Solution

### Example 1: a card with two equal numbers

Take `n` = 6 and the card 2 2. One round moves 4 places, so `g` = gcd(4, 6) = 2. The prefix sums are 0 and 2, both class 0 modulo 2. There is 1 class of 3 places, so the answer is 3.

**Why this example?** The card has 2 numbers but only 1 class. It shows why repeats must be removed modulo `g`.

### Brute force

Throw the baton until the place and the card position both repeat. A circle of 10^12 places can need about 10^12 rounds.

### Optimal

After `k` whole rounds the baton is at `k · S` modulo `n`. These values are exactly the multiples of `g = gcd(S, n)`. A scout inside a round is at a prefix sum plus such a multiple. So the visited places are the classes of the prefix sums modulo `g`. Each class has `n / g` places.

## Writing The Solution

Read the input, call `holders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:baton-throws-around-camp-circl-run]]

The time complexity is O(m log n) and the extra space is O(m).

Common mistake: comparing the prefix sums modulo `n`, so that two of them in one class are counted twice.

**A repeating list of moves is one big move plus a few offsets.**
