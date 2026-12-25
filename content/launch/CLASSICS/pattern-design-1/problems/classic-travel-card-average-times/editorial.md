## Problem

**Keep track of the taps and give the average ride time between two stations.**

```text
Input              Output
8                  14.500000
in 7 gandhi 3      10.000000
in 9 gandhi 5
out 7 bazar 15
out 9 bazar 22
avg gandhi bazar
in 7 bazar 30
out 7 gandhi 40
avg bazar gandhi
```

Cards 7 and 9 ride from gandhi to bazar for 12 and 17 seconds, so the average is 29 / 2 = 14.5. Card 7 then rides back in 10 seconds, which belongs to the other direction.

## Understand The Problem

- `in` and `out` change what you remember and print nothing.
- `avg from to` counts only finished rides in that direction.
- A card can ride many times, one ride after another.

> **Note:** The same card number can be used again after it has left.

## Coming Up With The Solution

### Example 1: two riders who overlap

Card 1 enters lake at time 100 and card 2 enters lake at 101. Card 2 leaves at fort at 105: a ride of 4. Card 1 leaves at fort at 111: a ride of 11. The pair lake to fort now holds total 15 and count 2, so the average is 7.5.

**Why this example?** The rider who entered first leaves last, so a simple queue would pair the taps wrongly. The card number must decide.

### Brute force

Keep every finished ride in a list and scan it for each question. With tens of thousands of rides and questions this is hundreds of millions of steps.

### Optimal

An average needs only a total and a count. Keep one map from card to the station and time of its open ride. When the card leaves, take the entry out, compute the time, and add it to the total and count of the pair (from, to). A question is then one lookup and one division. Every line costs O(1) on average.

## Writing The Solution

Read the input, call `average`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-travel-card-average-ti-run]]

The time complexity is O(1) per line, O(q) in all and the extra space is O(q).

Common mistake: keeping the total in a 32-bit int. A few very long rides pass 2147483647 and the average turns into nonsense.

**Store sums and counts, not the history.**
