## Problem

**Which class makes the log show each desk's parts arriving in a fixed order and leaving in the reverse order?**

```text
Input   Output
2       in a1.chair
1 a1    in a1.lamp
2 b c   in a1.stand
        open a1
        close a1
        out a1.stand
        out a1.lamp
        out a1.chair
        ---
        in b.chair
        in b.lamp
        in b.stand
        open b
        in c.chair
        in c.lamp
        in c.stand
        open c
        close c
        out c.stand
        out c.lamp
        out c.chair
        close b
        out b.stand
        out b.lamp
        out b.chair
        ---
```

In batch two, desk b is built, then desk c. At the end c is destroyed first: its close line, then stand, lamp and chair. Desk b follows in the same way.

## Understand The Problem

- The parts must be members, so that they live as long as their desk does.
- The log line `open` comes after all three parts, and `close` comes before them.

> **Note:** the order of the initializer list does not decide anything; the order of declaration does.

## Coming Up With The Solution

### Example 1: one desk named k7

Building desk k7 first builds the string `id`, then `chair`, then `lamp`, then `stand`, and only then runs the body, which prints `open k7`. Destroying it runs the body of the destructor first, so `close k7` appears, and then the members go: `stand`, `lamp`, `chair`, and the string.

**Why this example?** it shows both rules, the body after members when building and the body before members when destroying.

### Brute force

One could print all eight lines by hand with `cout`. That gives the same text here, but it is long, and it breaks as soon as `Part` prints something else or a part is added.

### Optimal

Declare the members in the order chair, lamp, stand, and give each its label in the initializer list. Print `open` in the constructor body and `close` in the destructor body. The language does the rest: members before the body when building, the reverse when destroying. The locals of a batch follow the same rule.

## Writing The Solution

Make one `ReadingDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total desks) and the extra space is O(k).

Common mistake: creating the parts as unnamed objects inside the constructor body, so each leaves at the end of its own line.

**What is built last is destroyed first.**
