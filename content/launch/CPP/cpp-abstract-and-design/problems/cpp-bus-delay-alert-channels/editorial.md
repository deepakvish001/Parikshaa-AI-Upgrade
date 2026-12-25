## Problem

**How do you design alerts so that the sending loop never asks which kind a subscriber is?**

```text
Input              Output
4                  APP ravi #1: late
add app ravi       sent 1
add speaker gate   APP ravi #2: !jam
send late          SPEAKER gate: JAM
send !jam          sent 2
```

`late` has no mark, so only the app delivers and the count is 1. `!jam` is delivered by both.

## Understand The Problem

- A speaker that stays quiet is not counted in `sent`.
- The number after `#` belongs to one subscriber, even when two share a name.

> **Note:** the message is cut only for SMS.

## Coming Up With The Solution

### Example 1: a late joiner

Add an app user, send `x`, add a second app user and send `y`. For `y` the first user shows `#2` and the second shows `#1`. A single shared counter would print `#2` and `#3`.

**Why this example?** the count must live inside each object.

### Brute force

Keep a list of kind strings and names, and write one long `if` inside the sending loop, with a separate array for the app counts. It works, but every new channel changes that loop.

### Optimal

`Channel` states only what every channel can do: take a message and say whether a line came out. The pure virtual function makes it abstract, so no plain `Channel` can be made. Each child overrides `send` and holds what it needs, here a counter for the app. The loop calls through the base pointer and virtual dispatch picks the right body. `makeChannel` is the only place that reads the kind.

## Writing The Solution

Read the input, call `makeChannel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * s) and the extra space is O(s).

Common mistake: making the app counter `static`, so all app users share one number.

**Put what differs in the children and leave the loop alone.**
