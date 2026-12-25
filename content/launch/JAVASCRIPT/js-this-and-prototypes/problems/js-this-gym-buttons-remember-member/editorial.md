## Problem

**Which function gives back a button that still knows its member when the screen presses it later?**

```text
Input        Output
1 3          button 1
asha         asha 20 1
1 1 20       asha 40 2
2 1 bare
2 1 screen
```

Asha makes a 20 kilo button. The first press makes her total 20 with 1 set, the second, through the screen, 40 with 2 sets.

## Understand The Problem

- A press gets no arguments, so the button must remember both the weight and the member.
- The screen sets `this` to itself or to nothing; neither is the member.

> **Note:** the line must be made at the press, because totals and names change.

## Coming Up With The Solution

### Example 1: a button pressed far from its maker

Let dev call `makeButton(15)`. Inside this call `this` is dev. An arrow function is built there and returned. Later dev is renamed to deva and the screen runs `screen.press()`. The arrow ignores the screen: it still uses dev's object, calls `lift(15)` on it and reads the new name, giving `deva 15 1`.

**Why this example?** the object before the dot at the press was the screen, and the member still got the weight.

### Brute force

Keep a list that maps every button to its member, and let the screen call `lift` on that member. It needs a change in the screen program, which you cannot make; `makeButton` can only hand back one function.

### Optimal

`this` is set by the way a function is called, so an ordinary returned function loses the member. An arrow function has no `this` of its own and reads the one of the surrounding call, here the member. It also keeps `kg`. Return `() => this.lift(kg)`: the member's current name and total are read at each press.

## Writing The Solution

Read the input, call `makeButton`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n + q).

Common mistake: returning `this.lift` or an ordinary function; at the press `this` is no longer the member and the program crashes.

**A callback does not remember its object unless you make it remember.**
