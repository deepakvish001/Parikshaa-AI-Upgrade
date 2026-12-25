## Problem

**How should the handlers be written so that each thrown thing gets its own reply?**

```text
Input   Output
4       runs 4
0 4     review: beyond the rope 6
1 6     rule: too many bouncers 2
3 2     signal 7
8 7
```

The first ball throws nothing, so the line after `bowl` returns the runs. The length_error of the third ball has no handler of its own and is caught by the one for `logic_error`.

## Understand The Problem

- `out_of_range` and `invalid_argument` are kinds of `logic_error`.
- `overflow_error` is a kind of `runtime_error`, and all of these are kinds of `exception`.

> **Note:** an int or a piece of text is not derived from anything, so `std::exception` does not catch it.

## Coming Up With The Solution

### Example 1: a handler in the wrong place

Suppose the handler for `logic_error` stood first and `bowl` threw `invalid_argument`. C++ looks at the first handler. An `invalid_argument` is a `logic_error`, so it fits, and the reply starts with `rule`. The better handler lower down is never tried. With the narrow class above, the reply is `no ball`.

**Why this example?** the order of the handlers, not their closeness, decides the reply.

### Brute force

Catch `const std::exception&` once and ask `dynamic_cast` for each class in turn. The same ordering problem remains, the code is longer, and `int` still needs its own handler.

### Optimal

List the handlers from narrow to wide inside each family: `out_of_range` and `invalid_argument`, then `logic_error`; `overflow_error`, then `runtime_error`; then `exception`. After the classes add `catch (int n)`, and end with `catch (...)`, which takes anything at all but cannot read it. C++ allows `catch (...)` only as the last handler.

## Writing The Solution

Read the input, call `umpireCall`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: placing a base class above its derived class; the compiler only warns, and the lower handler is dead code.

**Narrow first, wide later, `...` at the very end.**
