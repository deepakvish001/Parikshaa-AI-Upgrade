## Problem

**Let every frame answer a wish for one side without touching the other one.**

```text
Input              Output
5                  30 20 320
photo team 30 20   40 20 380
show team          470
wide big team 40
show big
fit big 25 50
```

30 by 20 has a border of 100, so it costs 320. At 40 wide the height stays 20 and the price is 380. The fitted frame costs 450 + 20.

## Understand The Problem

- `withWidth` makes a promise about both sides: one is new, one stays.
- It promises a `Frame`, not a frame of the same class.
- `price` belongs to the class, so a frame that is no longer square must also be paid like one.

> **Note:** "Is a" in words is not enough. A child class must do what the callers of its parent count on.

## Coming Up With The Solution

### Example 1: one order from a school

A square of 7 costs 84. With height 9 it becomes 7 by 9 for 116. Asked for height 7 instead, it is still the square for 84.

**Why this example?** The two wishes differ by 2 cm and give two classes.

### Brute force

Leave the child as it is and test for squares inside `fit`. The next piece of code that resizes a frame does not know the trick, and a customer gets 15 by 15 for a photo of 10 by 15.

### Optimal

Put `SquareFrame` beside `PhotoFrame`. For its own side it can stay what it is. For any other size it hands back a `PhotoFrame`, which knows its own border and price. No frame changes, so an old name can never get a new size by accident.

```text
              «interface» Frame
              width, height, price
              withWidth, withHeight
               ^                ^
               |                |
          PhotoFrame <------ SquareFrame
          width, height      side
               makes one for a new size
```

## Writing The Solution

Make one `SquareFrame`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a command and the extra space is O(f).

Common mistake: Throwing an exception in the square's `withWidth`. That only swaps a wrong answer for a refusal: the caller was promised a frame for every size.

**A child is right when the code written for its parent needs no word about it.**
