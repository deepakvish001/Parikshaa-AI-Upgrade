## Problem

**How do you rename every occurrence in a label, then read its pin and place its city?**

```text
Input                                 Output
Delhi                                 Agra,Old Marg near Marg No 4-282001|282001|BEFORE
Road                                  Surat,Ring Marg-395002|395002|AFTER
Marg
2
Agra,Old Road near Road No 4-282001
Surat,Ring Road-395002
```

In the first label `Road` appears twice and both become `Marg`. The pin is the text after the last dash, and `Agra` is earlier in dictionary order than `Delhi`, so the answer is `BEFORE`.

## Understand The Problem

- The new text may contain the old one, so the search position matters.
- The city ends at the first comma, the pin starts after the last dash.

> **Note:** the search must never look inside what it has just written.

## Coming Up With The Solution

### Example 1: a longer new name

Replace `ab` by `xab` in `ab ab`. `find` gives `0`, and the label becomes `xab ab`. Starting at `0 + 3` we find the second `ab` at `4` and get `xab xab`. Had we started again at `0`, we would have found the `ab` inside `xab` and the label would grow for ever.

**Why this example?** the jump must be the length of the new text.

### Brute force

Walk the label one position at a time. If `from` begins here, copy `to` to a new string and skip `from`; otherwise copy one character. It is correct, and shows the rule clearly, but the string class can do the searching for you.

### Optimal

Call `find` to get the first position, then `replace`, then `find` again from `p + to.size()` until it returns `string::npos`. For the pin take `substr` after `rfind('-')` and pass it to `stoi`, which drops leading zeros. For the city take `substr` up to the first comma and call `compare`: below zero, above zero or zero.

## Writing The Solution

Read the input, call `fixAddress`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * L^2) and the extra space is O(L).

Common mistake: testing `compare(home) == -1`. The function promises only the sign, not the value `-1`.

**Move past what you wrote, and ask `compare` only for its sign.**
