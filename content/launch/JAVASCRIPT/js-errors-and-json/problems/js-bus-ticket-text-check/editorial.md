## Problem

**How do you turn a line of untrusted text into a clean ticket, or throw a clear error?**

```text
Input                                           Output
4                                               {"name":"Asha","seat":12,"fare":45}
{"name":" Asha ","seat":12,"fare":45,"bus":7}   rejected: bad seat
{"name":"Ravi","seat":41,"fare":45}             rejected: not an object
[1,2]                                           rejected: bad json
{"name":
```

The first line passes every test, and the extra field `bus` is not copied. In the second the seat is one above 40. The third is an array and the fourth is not finished, so parsing fails.

## Understand The Problem

- `JSON.parse` throws a `SyntaxError` for wrong text.
- Valid JSON can still be the wrong shape or hold wrong types.
- The order of the checks decides which message is seen.

> **Note:** `1e400` is valid JSON and becomes `Infinity`.

## Coming Up With The Solution

### Example 1: one message, several traps

Take `{"name":"Sia","seat":"9","fare":20}`. It parses, and it is a real object. The name is a string with letters in it. The seat is the text `"9"`, not the number 9, so `Number.isInteger` is false and the function throws `bad seat`. The fare is never looked at.

**Why this example?** a value that looks right on screen can still have the wrong type.

### Brute force

Cut the text apart with string searches and read the three values yourself. Spaces, another order of keys, a comma inside a name or a missing bracket each need their own code, and something is always missed.

### Optimal

Let `JSON.parse` read the text inside `try`, and replace its error with your own. Then rule out `null`, arrays and plain values. Check the name, the seat and the fare in this order with `typeof`, `Number.isInteger` and `Number.isFinite`, which never convert a string. Return a fresh object so that extra fields cannot travel on.

## Writing The Solution

Read the input, call `readTicket`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * L) and the extra space is O(L).

Common mistake: using `Number(value.seat)`, which quietly accepts `"9"` and `true`.

**Trust nothing from outside until you have checked its type and its range.**
