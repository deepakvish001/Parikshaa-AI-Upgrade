## Problem

**How do you move a three-colour signal through any length of time, with a button and breakdowns?**

```text
Input        Output
5 10 2 3 4   GREEN 8
1 7          GREEN 3
2            YELLOW 2
1 3          RED 5
1 2
```

Seven seconds leave `GREEN 8`. The button cuts that to 3; three seconds later `YELLOW` shows, and two more bring `RED 5`.

## Understand The Problem

- The signal is fully described by its colour and the seconds left.
- The button matters only on `GREEN`, and only when it shortens the wait.

> **Note:** after the button the state is still one the signal passes through in every round.

## Coming Up With The Solution

### Example 1: a jump of many rounds

Take `r = 2`, `g = 6`, `y = 1`, `c = 1`. After 3 seconds it shows `GREEN 5`; the button makes it `GREEN 1`. Now 20 seconds pass. A round is 9 seconds, so 20 becomes 2. 1 second ends `GREEN`, and 1 more ends `YELLOW`. The signal shows `RED 2`.

**Why this example?** two whole rounds vanish, and two colours end exactly on a boundary.

### Brute force

Move one second at a time, or one colour at a time. With `t` up to a million million and small colours, that never finishes.

### Optimal

Make one class for each colour: its name, its full time, its next colour, and what the button does. Only `Green` changes the button's behaviour. To pass `t` seconds, notice that one whole round from any colour and any time left brings back the same colour and time, also after the button. So take `t % (r + g + y)` and walk at most three colours, moving on whenever the time left is used up.

## Writing The Solution

Make one `Signal`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: moving on only when `t` is larger than the time left, which leaves a colour showing 0 seconds.

**Let each state answer for itself, and jump over whole cycles.**
