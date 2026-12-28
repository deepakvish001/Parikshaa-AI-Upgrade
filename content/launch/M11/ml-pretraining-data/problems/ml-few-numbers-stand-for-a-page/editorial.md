## Problem

**Shrink each page to a few smallest hash values, use bands of them to find likely twins, and compare the estimate with the truth.**

```text
Input              Output
1                  1
3 2 2              0 1 1.000000000 1.000000000
1 2 5 1000000000
0 1 3 7
3 1 2 3
4 1 2 3 1
2 2 9
```

Page 1 is page 0 with one piece written twice. As sets they are equal, so all four numbers agree and both shares are 1.

## Understand The Problem

- The minimum over a set does not see order or repeats.
- A candidate may still be unlike: bands only suggest pairs.
- The product stays below 2^62, so `int64` is enough and `int32` is not.

> **Note:** The real gain comes with millions of pages; the limit of 200 pages here only keeps the output small.

## Coming Up With The Solution

### Example 1: two sets of three

S = {1, 2, 4} and T = {2, 4, 5}: 2 of 4 pieces are shared, so J = 0.5. If a function puts 2 or 4 first among the four, both minima are equal; if 1 or 5 comes first, they differ. So a good random function agrees with chance 2/4.

**Why this example?** It shows in four cases why the estimate aims at J.

### Brute force

Comparing the signatures of all pairs costs n² · H. For a million pages that is far out of reach.

### Optimal

Join all pages, hash the long array once a function and take the minimum of each part with `reduceat`. For each band, a new dictionary maps the tuple of its numbers to the pages seen so far; everyone already on that shelf is a candidate for the new page. Only candidates get the exact set comparison. With r rows and b bands a pair of likeness J is found with chance $1 - (1 - J^r)^b$.

## Writing The Solution

Read the input, call `find_twins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H · total + bands · n + the work on the candidates) and the extra space is O(total + n · H).

Common mistake: One dictionary for all bands. Equal numbers of different functions say nothing about the pages.

**A minimum of random hashes is a fair draw from the union, and equal draws measure likeness.**
