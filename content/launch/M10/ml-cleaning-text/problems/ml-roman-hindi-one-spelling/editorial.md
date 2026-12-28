## Problem

**Group the spellings of a chat by a sound key and change each word to the commonest spelling of its group.**

```text
Input                                        Output
1                                            2 4
8                                            nahi bhai nahi accha hai nahi accha accha
nahi bhai nahin achha hai nahi accha accha
1 hai
```

`nahin` loses its last `n` by rule 5 and meets `nahi`. `achha` and `accha` both end as `aca`, and `accha` wins 2 to 1. So two places change and four different words are left.

## Understand The Problem

- The key is used for grouping only. It is never printed.
- The order of the rules matters: the `h` goes first, then the doubled letters.
- A word to keep neither changes nor votes.

> **Note:** Rules like these also join words that are truly different. The keep list is there for the ones you know about.

## Coming Up With The Solution

### Example 1: messages about ghee

Words `ghee`, `ghi`, `gheee`, `ghi`. Rule 1 makes `ghi` of all four, and rule 3 makes `gi`. The counts are 2 for `ghi` and 1 for each of the others, so all become `ghi`: two places change.

**Why this example?** `achha` and `accha` show that neither spelling needs to be the right one: they meet in a third form.

### Brute force

For every word walk the whole chat and count its group again. With 60,000 words that is 3.6 billion comparisons.

### Optimal

Count the spellings first. A chat has far fewer different spellings than words, so make a key only once for each. For every key remember the best spelling, compared by falling count, then length, then the alphabet. One last walk over the chat replaces each word and counts the changes.

## Writing The Solution

Read the input, call `one_spelling`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Shortening doubles before dropping the `h`. In `achchha` the two `c` only become neighbours after the `h` has gone, so the double must be removed last.

**The key decides who belongs together, and the count decides what they are called.**
