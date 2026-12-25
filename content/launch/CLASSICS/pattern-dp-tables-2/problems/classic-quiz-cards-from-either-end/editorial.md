## Problem

**Play m turns, each time taking a card from an end, and get the largest total of card times multiplier.**

```text
Input    Output
3 3      32
5 -2 8
3 2 1
```

Taking 8, then 5, then -2 gives 24 + 10 - 2 = 32, and no other order of ends is larger.

## Understand The Problem

- Only the leftmost and the rightmost card can be taken.
- The multiplier belongs to the turn, not to the card.
- Exactly `m` turns must be played, so a forced bad pick is possible.

> **Note:** The larger score right now can hide a much larger card behind the other end.

## Coming Up With The Solution

### Example 1: one big card behind a small one

Take the cards 6 1 100 5 and the multipliers 1 1 10. Greedy takes 6, then 5, then 100 times 10, which is 1011. Taking 5 first and then 6 also reaches it, but taking 6 first and then 1 uncovers 100 and scores 6 + 1 + 1000 = 1007. So the order of the small picks changes the total.

**Why this example?** It shows that small cards are picked only to open the way to the big one, so each choice must look ahead.

### Brute force

Try the left card and the right card on every turn. That is 2 choices per turn, so with 1500 turns the paths cannot even be counted.

### Optimal

After `turn` turns, if `left` cards went from the left, then `turn - left` went from the right. So two numbers fix the whole table. The best total from that state is the larger of two choices: take the left card and move to one more left, or take the right card. Fill turns from last to first. One array is enough, because `best[left]` reads only itself and the next cell.

## Writing The Solution

Read the input, call `bestScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-quiz-cards-from-either-run]]

The time complexity is O(m^2) and the extra space is O(m).

Common mistake: finding the right card with the number of turns instead of the number of cards. Then it looks at the wrong end of the row.

**When you eat from both ends, count how much left you ate and the right end follows.**
