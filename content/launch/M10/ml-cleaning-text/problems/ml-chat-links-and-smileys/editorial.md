## Problem

**Replace each link and each smiley of a message by one fixed word and count both.**

```text
Input                                                        Output
2                                                            1 1
Notes yahan: https://padho.in/ch4, dekh lo! {1F64F}{1F3FD}   Notes yahan: <url>, dekh lo! <emoji>
Kal test hai {1F602}{1F602} WWW.padho.in                     1 2
                                                             Kal test hai <emoji><emoji> <url>
```

The link stops before the comma, because a comma at the end belongs to the sentence. The folded hands with a skin tone are two code points but one smiley.

## Understand The Problem

- A link ends at a space, and only the four marks at its very end are given back.
- A smiley is counted once, however many points it has.
- A joiner with nothing after it is ordinary text.

> **Note:** After this step a model sees "a link came here", which is useful, and not a thousand addresses that come once each.

## Coming Up With The Solution

### Example 1: a message about a photo

Take `www.pic.in/7! {2764}{FE0F}{1F602}`. Link: up to the space it is `www.pic.in/7!`, and the `!` goes back. Smileys: `2764` with `FE0F` is one unit, `1F602` is another with no joiner between. Result: `<url>! <emoji><emoji>`, counts 1 and 2.

**Why this example?** It has a given-back mark, a helper point and two smileys side by side.

### Brute force

Walk with an index and check each place by hand. It is just as fast, but there are many small cases to get right.

### Optimal

Write the rule as a pattern. A link is a start, then `[^ ]*`, then one character that is neither a space nor one of the marks: this last part gives the marks back and also refuses an empty link. A unit is a point and its helpers, and a smiley is a unit followed by joiner and unit again and again. Replace links first.

## Writing The Solution

Read the input, call `mask_chat`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Replacing smileys first. A smiley inside a link is then counted, although the link swallows it.

**Links first, then the longest smiley, each replaced by one word.**
