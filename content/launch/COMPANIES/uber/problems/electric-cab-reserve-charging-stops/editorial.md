## Problem

**Follow the battery through all requests and report stops, rides done and charge left.**

```text
Input      Output
4 10 2     1 3 3
5 2 7 11
```

The reserve is 2. The first two rides leave 3 units, the 7 unit ride forces one stop, and the 11 unit ride can never be safe, so it is skipped.

## Understand The Problem

- The charge is the only state that moves from one request to the next.
- A declined ride changes nothing, not even the charge.
- Leaving exactly `R` units is allowed.

> **Note:** The order of the two checks matters. A ride that can never be safe must be declined before any thought of charging.

## Coming Up With The Solution

### Example 1: a small battery with a reserve

Take B = 12, R = 3 and rides 6, 10, 4. The first ride leaves 6. The ride of 10 is declined, since 13 is more than 12. The ride of 4 would leave 2, so she charges to 12 and ends at 8. The result is 1 stop, 2 rides and 8 units.

**Why this example?** It has one decline and one stop, so both rules are seen in one small run.

### Brute force

For each request, start again from a full battery and replay all earlier requests to learn the charge. It is correct, but with 100000 requests it does about 5 billion steps.

### Optimal

The charge after a request depends only on the charge before it and on `d`. So one variable is enough. For each ride, skip it if `d + R > B`. Else refill when `charge - d < R`, counting a stop. Then subtract `d` and count the ride. Each request costs a fixed amount of work, so the whole shift takes one pass.

## Writing The Solution

Read the input, call `runShift`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:electric-cab-reserve-charging-run]]

The time complexity is O(n) and the extra space is O(1) besides the input.

Common mistake: charging before checking for a decline, which counts stops that never happen.

**In a simulation, write the rules in their stated order and test the exact limits.**
