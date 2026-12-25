## Problem

**How do you keep totals for every house and event, and read them without changing anything?**

```text
Input         Output
3 2           blue: jump=8
red race 10   red: race=7
blue jump 8   7
red race -3   8
red race      blue: jump=8
blue jump     red: race=7
```

Red has two race entries, 10 and -3, which make 7. Blue has one jump entry of 8. The board is the same before and after the questions.

## Understand The Problem

- Entries with the same house and event are added.
- A penalty is a negative number, and a total of zero still belongs on the board.
- A question about something unknown answers 0 and adds nothing.

> **Note:** the board is printed twice, so anything added by a question is seen.

## Coming Up With The Solution

### Example 1: two houses and a penalty

Take `gold chess 4`, `teal chess 6`, `gold chess -4`. Gold is new, so it gets its own empty counter, and chess becomes 4. Teal gets another counter with chess 6. The penalty brings gold's chess to 0, and the cell stays. Asking for `teal run` gives 0, and asking for `pink chess` gives 0; neither `run` nor `pink` may appear on the board.

**Why this example?** it shows a zero total that exists and a zero answer for something that does not.

### Brute force

For every cell of the board and every question, add up all matching entries again. That is entries times cells, far too much for 10000 entries and 2000 cells.

### Optimal

The outer `defaultdict` is given a function that returns a new `defaultdict(int)`, so `board[house][event] += points` works on the first entry too. It must be a new inner dictionary each time, not one shared object. To read, use `get` twice: `board.get(house, {}).get(event, 0)`.

## Writing The Solution

Read the input, call `build_board, points_of`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(h * e).

Common mistake: returning `board[house][event]`, which creates the house and the event just because somebody asked.

**Nested defaults are for writing; read them with `get`.**
