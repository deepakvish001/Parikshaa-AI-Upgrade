## Problem

**How do you cut a notice into label and message at the first colon, and locate a word in the message?**

```text
Input                     Output
2                         label=[TRAIN12]
TRAIN12:leaves at 10:45   message=[leaves at 10:45]
at                        at=7
platform changed          label=[]
form                      message=[platform changed]
                          at=4
```

In notice one, the message `leaves at 10:45` keeps its own colon, and `at` starts at index 7 of it. Notice two has no colon, so the label is empty and `form` starts at index 4.

## Understand The Problem

- The index is counted inside the message, not inside the whole notice.
- A missing word gives `-1`, and a word at the very start gives `0`.

> **Note:** `0` is a real answer, so never test the result of `find` as true or false.

## Coming Up With The Solution

### Example 1: a parcel notice

Take `BAG:red bag:2` and the word `bag`. `partition(":")` returns `"BAG"`, `":"` and `"red bag:2"`. The second colon stays inside the message. `find("bag")` on the message counts `r`, `e`, `d`, space, and finds the word at index 4. The capital `BAG` in the label is not looked at.

**Why this example?** it has two colons and the word also appears in the label in another case.

### Brute force

Look at every character until the first colon, cut there, and then compare a slice of the message with the word at every start. For 1000 notices of 100 characters this is fast enough, but it is many lines where a slip in an index is easy.

### Optimal

`partition` always returns exactly three strings, so unpacking it never fails. The middle string tells whether the colon was there: when it is empty, the whole text sits in the first part and must be moved to the message. After that, `message.find(word)` gives the first index or `-1` without any error.

## Writing The Solution

Read the input, call `read_notice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * m) per notice and the extra space is O(n).

Common mistake: trusting `partition` to leave the label empty when there is no colon; it does the opposite and fills the first part.

**`partition` cuts once and `find` answers without crashing.**
