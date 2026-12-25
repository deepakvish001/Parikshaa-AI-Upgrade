## Problem

**How can one set of building methods serve a class and its children?**

```text
Input                   Output
4                       anu 120
card score anu:120      om 45*
card notout om:45       no
card junior ria:51      jai 10*
balls notout jai 4600
```

`anu:120` is a normal score. `om` comes through `NotOut`, so the line ends with `*`. `ria:51` fails the junior rule. The balls 4, 6, 0, 0 add to 10.

## Understand The Problem

- A card may be broken in many ways.
- `NotOut` and `Junior` are already written and use your methods.
- `Junior` replaces `valid`.

> **Note:** the total from balls must pass the same check as a card.

## Coming Up With The Solution

### Example 1: a young batter

Call `Junior.from_balls("ved", "666666666")`. The total is 54. The method writes `ved:54` and calls `cls.from_card`. Here `cls` is `Junior`, so `cls.valid` is the junior one, and it says no. The result is `None`.

**Why this example?** the same code would accept 54 for `Score`.

### Brute force

Write `from_card` and `from_balls` again in each child class with its own name and limit. It gives right answers, but three copies must be kept alike.

### Optimal

A class method receives as `cls` the class it was called on. So `from_card` asks `cls.valid(card)` and returns `cls(name, int(runs))`. `from_balls` adds the digits and hands the card to `cls.from_card`, so the check and the building live in one place. `valid` needs no object and no class, so it is a static method.

## Writing The Solution

Make one `Score`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(1).

Common mistake: writing `Score(...)` or `Score.valid` inside a class method; children then lose their mark or their limit.

**Build with `cls`, and every child is served.**
