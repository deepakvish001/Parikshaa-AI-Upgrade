## Problem

**Pull every order out of a reply that also holds ordinary talk, and say which orders are broken.**

```text
Input                                                                                      Output
2                                                                                          2
"Sure! @search{\"from\":\"Pune\",\"day\":3} I will look. @pay{\"note\":\"use {UPI} }\"}"   search {"day": 3, "from": "Pune"}
"Hold on @book{\"seat\":4 and then @pay{\"to\":7}"                                         pay {"note": "use {UPI} }"}
                                                                                           2
                                                                                           book broken
                                                                                           pay {"to": 7}
```

The note `use {UPI} }` holds three braces, but they are quoted, so the body ends one character later. In the second reply `book` never closes, and `pay` behind it is still found.

## Understand The Problem

- A start is `@`, a name and `{` with nothing between them.
- "Never closes" and "closes but is not JSON" are both broken, but reading goes on from different places.
- What stands inside a closed body belongs to that body.

> **Note:** Models are often cut off in the middle of an order, so a broken order is daily business and not a rare accident.

## Coming Up With The Solution

### Example 1: one small order

Read `@a{"b":"}"}`. The first brace makes the count 1. The next brace is inside quotes, so the count stays 1. The last brace is outside: the count is 0 and the body ends there.

**Why this example?** It has two closing braces, and only the second one is real.

### Brute force

For every start, try every closing brace, remove the quoted texts and compare the number of braces. For 1000 characters that means reading the same text hundreds of times.

### Optimal

Walk from the opening brace with a count and a flag for "inside quotes". Inside quotes, a backslash skips one character and a `"` ends the text; nothing else matters. Outside, braces change the count. At zero, give the piece to `json.loads`. If the reply ends first, report a broken order and search again right after the brace.

## Writing The Solution

Read the input, call `find_calls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * s) and the extra space is O(n).

Common mistake: Cutting at the first `}`. It works in every short demo and fails on the first nested or quoted brace.

**Count the braces, but only while you are outside the quotes.**
