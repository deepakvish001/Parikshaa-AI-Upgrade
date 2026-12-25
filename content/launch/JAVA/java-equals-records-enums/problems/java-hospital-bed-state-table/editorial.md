## Problem

**How do you write the four bed states so that each one knows its charge and its moves?**

```text
Input   Output
2 6     OCCUPIED 180
e 1 b
h 1 2
e 1 d
e 1 a
h 1 1
s 1
```

Booking moves bed 1 to `BOOKED`, so two hours cost 60. The discharge is not allowed there and is ignored. Arriving makes it `OCCUPIED`, and one more hour adds 120, giving 180.

## Understand The Problem

- A refused event is not an error; the state simply stays.
- Hours are billed at the state the bed is in when they pass.
- Bills can pass the range of `int`.

> **Note:** `show` prints the constant's own name, which `toString` gives for free.

## Coming Up With The Solution

### Example 1: a cancelled booking

Bed 1 is booked and 3 hours pass: its bill is 90. Event `x` cancels, so it is `FREE`; 5 hours pass and nothing is added. It now arrives directly with `a`, stays 2 hours for 240 more, and is discharged. The bill is 330 and no bed is occupied.

**Why this example?** it uses a cancel, a free stretch and the direct arrival.

### Brute force

Keep the states in an array and add up all beds for each `t`. With 60000 beds and tens of thousands of summaries that is billions of steps, which is too slow.

### Optimal

Declare `FREE(0)`, `BOOKED(30)`, `OCCUPIED(120)` and `CLEANING(10)`, store the number in a `final` field, and let each constant override the abstract `next`. Then `Ward` never asks which state it has for a move: it calls `old.next(e)`. It keeps `total`, increased inside `pass`, and `occupied`, lowered when the old state is `OCCUPIED` and raised when the new one is. A summary is then two reads.

## Writing The Solution

Make one `BedState`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: computing `rate * hours` or the total in `int`; 120 times 100000 hours is 12 million, and a few hundred of those overflow.

**Put a state's facts inside its constant, and keep totals as you go.**
