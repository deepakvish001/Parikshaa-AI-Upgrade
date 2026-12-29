## Problem

**Find out from the lines which character separates the cells, and cut them there.**

```text
Input                                                                          Output
1                                                                              {"rows": [["Item", "Pack", "Rate"], ["Calf feed", "50 kg", "1250"], ["Cotton cake", "40 kg", "1900"]], "separator": "semicolon"}
{"text": "Item;Pack;Rate\nCalf feed;50 kg;1250\n\nCotton cake;40 kg;1900\n"}
```

Without the blank line there are three lines. The semicolon cuts each into 3 cells. Comma, tab and bar leave each line whole, which is 1 cell and not enough.

## Understand The Problem

- A separator shows itself by its regular number on every line, not by how often it is there.
- One line cut into another number of cells is enough to refuse a separator.
- To return nothing is a good answer: a person asks the mill.

> **Note:** Python's `csv.Sniffer` guesses too, but its rules are hard to explain to a mill. A rule that you can say in one sentence is easier to defend.

## Coming Up With The Solution

### Example 1: two lines with two candidates

The lines are `a, b|c|1` and `d, e|f|2`. The comma gives 2 and 2 cells, so it fits. The bar gives 3 and 3, so it fits as well. 3 is more than 2, and the bar wins.

**Why this example?** It shows why the first one that fits is not yet the answer.

### Brute force

Count all four characters on every line, drop those with uneven counts, and sort what remains. It says the same with counts instead of cells: cells are always one more.

### Optimal

Take the lines that are not blank. For each of the four in their order, put the number of cells of every line into a set. If the set has one number and it is larger than the best so far, this is the new best. At the end cut all lines with it.

## Writing The Solution

Read the input, call `read_rates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per list and the extra space is O(n).

Common mistake: Counting which character is most common in the file. With Indian amounts such as `2,10,000` the comma wins in almost every list.

**Ask which character is regular, not which one is frequent.**
