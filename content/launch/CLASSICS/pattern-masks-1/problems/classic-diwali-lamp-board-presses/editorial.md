## Problem

**Find the fewest button presses that turn off every lamp on the board, or `-1`.**

```text
Input   Output
1 4     1
1110
```

Only the second button gives lamps 1, 2 and 3 their flip while leaving lamp 4 dark, so 1 press is enough.

## Understand The Problem

- The board has at most 20 lamps, so one integer holds the whole board.
- Each button has a fixed mask of the lamps it flips.
- Pressing a button twice undoes it, so each button is used 0 or 1 times.

> **Note:** XOR does not care about order, so only the chosen set of buttons matters.

## Coming Up With The Solution

### Example 1: a 2 by 2 board with one lit lamp

Take a 2 by 2 board with only the top left lamp lit. Each button flips three of the four lamps. Pressing the other three buttons flips the top left lamp three times and every other lamp twice, so the answer is 3.

**Why this example?** One press looks close, yet it lights two dark lamps. The right answer needs three presses, so greedy choices are not safe.

### Brute force

Search over boards: from the start board, try every button and remember boards already seen. It is correct, but each step builds a whole new board and it is slow in Python on 20 lamps.

### Optimal

A solution is a set of buttons, one bit each. Keep `effect[s]`, the lamps flipped by set `s`. Adding one button doubles the list: every old set gets a twin XORed with that button's mask. Then look for every `s` with `effect[s]` equal to the start board and keep the smallest number of one bits.

## Writing The Solution

Read the input, call `fewestPresses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-diwali-lamp-board-pres-run]]

The time complexity is O(2^(r·c)) and the extra space is O(2^(r·c)).

Common mistake: letting a neighbour wrap from the end of one row to the start of the next, because the lamps sit in one line of bits.

**If order does not matter and doing twice undoes it, the choice is a subset.**
