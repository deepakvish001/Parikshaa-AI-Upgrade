## Problem

**How do you write one function that works with one, two or three values?**

```text
Input   Output
2       72
1 10    33
3 4 5
```

The first call gives only the weight 10, so both usual values apply and the charge is 72. The second call names the fee as 5 and leaves the rate at 7, giving 33.

## Understand The Problem

- The weight must always be given; rate and fee may be left out.
- A rate or a fee of `0` is a real value and must be used.

> **Note:** the caller may name an argument, as in `fee=f`, and then its place does not matter.

## Coming Up With The Solution

### Example 1: a parcel with only a fee

Take weight 3 and the call `charge(3, fee=10)`. Python gives `weight` the value 3. Nothing was given for `rate`, so it takes its default 7. The name `fee` receives 10 instead of 2. The result is 3 * 7 + 10 = 31.

**Why this example?** it shows one value taken from the default and one replaced by the caller in the same call.

### Brute force

The program could test which kind of line it is and pass all three numbers itself. That works, but every caller would have to know the usual rate and fee, and changing them would mean changing many places. The work is small either way, one step for each parcel.

### Optimal

Write the usual values in the `def` line: `def charge(weight, rate=7, fee=2)`. Parameters without a default come first. A call fills parameters from left to right, then by name. Whatever is still empty takes its default. So the one function serves all five ways of calling, and the body is just the formula.

## Writing The Solution

Read the input, call `charge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing `rate or 7` inside the body to fill the usual value. The number 0 counts as false, so a free parcel is charged at 7.

**A default is used only when the caller gives nothing, not when the caller gives zero.**
