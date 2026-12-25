## Problem

**Which crates have a wanted fruit, a safe field and a weight in the range?**

```text
Input               Output
1                   2 33 1 4
4 10 20
2 mango guava
1 east
1 mango north 15
2 banana north 15
3 guava east 12
4 guava west 18
```

In sample 1 the banana is not wanted and the crate from the east field was sprayed. The two left weigh 15 and 18 kg, which gives the total 33.

## Understand The Problem

- The fruit rule is "in the list", the field rule is "not in the list".
- The weight `low` is allowed, the weight `high` is not.
- The output starts with the count and the total.

> **Note:** the two ends of the range are not treated alike.

## Coming Up With The Solution

### Example 1: a small morning harvest

Take wanted fruits guava and chiku, sprayed field well, and the range 8 to 12. Four crates: guava from hill, 8 kg; chiku from well, 10 kg; guava from hill, 12 kg; mango from hill, 9 kg. The fruit mask drops the mango. The field mask drops the well crate. The weight mask keeps 8 and drops 12. Only the first crate is loaded.

**Why this example?** every rule removes exactly one crate.

### Brute force

For each row walk through both lists and compare one name at a time, then compare the weight. It is correct but needs a loop inside a loop.

### Optimal

`isin` answers for a whole column whether each value is in a list. Put `~` in front to get the opposite answer. `between` checks a range; its default includes both ends, so pass `inclusive="left"`. Join the three masks with `&`.

## Writing The Solution

Read the input, call `crates_to_load`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + w + s) and the extra space is O(n).

Common mistake: trusting the default of `between`, which loads a crate of exactly `high` kg, or writing `not` instead of `~`.

**Read every range for its two ends before coding it.**
