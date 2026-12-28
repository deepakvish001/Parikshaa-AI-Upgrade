## Problem

**Learn the borders of equal-sized groups from last year's homes, then give each new home its group.**

```text
Input                        Output
1                            10.000000 30.000000 50.000000 70.000000 90.000000
9 6 4                        1 0 3 0 3 3
50 10 90 30 70 20 60 40 80
30 29 95 5 70 90
```

Nine sorted values have the places 0 to 8, and four groups cut them at 0, 2, 4, 6, 8. The home with 29 has not reached the border 30, so it is in group 0.

## Understand The Problem

- The borders come from `old` only; `new` never moves them.
- Equal borders are joined, so the answer can have fewer than `q` groups.
- A value on an inner border goes up.

> **Note:** Groups of equal width would fail here. One factory with 90,000 units would push all other homes into the first group.

## Coming Up With The Solution

### Example 1: four homes on one lane

Old values 6, 2, 8, 3, sorted 2, 3, 6, 8, and two groups. The places are 0, 1.5 and 3, so the borders are 2, 4.5 and 8. The only inner border is 4.5. New homes with 4, 5 and 20 reach 0, 1 and 1 inner borders, and these are their groups.

**Why this example?** The home with 20 is above every border and still needs no special rule.

### Brute force

For each new value, walk over the inner borders and count those it has reached. With 50,000 homes and 20 groups that is nearly a million steps in plain Python.

### Optimal

Sort the old values, read the borders at the given places, round them and keep each once. The group of a value is the number of inner borders that are not larger than it. Because the borders are sorted, a binary search gives this number at once, for all new values together. On a tie the search must go to the right.

## Writing The Solution

Read the input, call `use_in_bins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + m log q) and the extra space is O(n + m).

Common mistake: Searching among all borders. The largest home then gets a group number that does not exist, and only the training maximum shows it.

**Borders come from old rows, and the group is the count of inner borders reached.**
