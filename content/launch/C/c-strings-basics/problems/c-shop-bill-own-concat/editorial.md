## Problem

**How do you add an item to the bill without ever writing past its room?**

```text
Input        Output
12 4         1
rice         1
dal          0
toothpaste   1
oil          [rice+dal+oil]
             safe
```

With `cap = 12`, the bill grows to `rice+dal`. `toothpaste` needs eleven more characters and is refused, while `oil` needs four and fills the line exactly.

## Understand The Problem

- `cap` counts the characters of the bill; the end mark is one byte more.
- The `+` costs one character, except before the first item.

> **Note:** after a refusal the bill is as if the call had not happened.

## Coming Up With The Solution

### Example 1: the separator decides

Take `cap = 7` and items `atta`, `ghee`. The first makes the bill `atta`, length 4. For `ghee` the new length is 4 + 1 + 4 = 9, more than 7, so nothing is written. Had the item been `ko`, the length would be 7 and it would fit.

**Why this example?** leaving out the `+` from the sum changes such a decision.

### Brute force

Build the new bill in a spare array, measure it, and copy it back if it is short enough. It is correct but copies the whole bill again for every item.

### Optimal

Count the used length by walking to the `'\0'`, and count the item the same way. Check `used + sep + len > cap` before writing anything. Then write the `+` if needed and copy `len + 1` characters, so the end mark comes along. With a bill of at most `200` characters this is very fast.

## Writing The Solution

Read the input, call `addItem`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * cap) and the extra space is O(1).

Common mistake: copying as much of the item as fits, which leaves half a name on the bill.

**Check the full new length first, then write.**
