## Problem

**Find two faults in a program for average precision and make it right for every list.**

```text
Input                                Output
1                                    0.450000
5
0.7000 0.2000 0.9000 0.6000 0.4000
1 1 0 0 0
```

No scores are equal and the top account is honest, so neither fault shows: 0.25 + 0.2 = 0.45.

## Understand The Problem

- Precision looks at the flagged accounts, recall at all the frauds.
- A stop that finds no new fraud adds nothing.
- Equal scores make one stop, however many accounts they hold.

> **Note:** A list in random order gets about the share of fraud in it, not 0.5. So a mark of 0.2 is very good when one account in a hundred is fraud.

## Coming Up With The Solution

### Example 1: a tie on top

Scores 0.8 (fraud), 0.8 (honest), 0.3 (fraud). Stop 0.8 flags 2 with 1 fraud: precision 0.5, recall 0.5, box 0.25. Stop 0.3 flags 3 with 2: precision 0.666667, recall 1, box 0.333333. The mark is 0.583333.

**Why this example?** Both faults show here. The program as given drops the first fraud and prints 0.333333.

### Brute force

For each distinct score, count the flagged accounts and frauds again. That follows the text word by word, but 60,000 accounts can need billions of steps.

### Optimal

Sort by falling score and take a running count of frauds; precision and recall at every row come from it. First fault: the program uses every row as a stop. Keep a row only when the next score is different, and the order inside a tie no longer matters. Second fault: differences between neighbours give one step too few, and the lost one is the climb from 0 to the first stop. Put a 0 in front of the recalls.

## Writing The Solution

Read the input, call `average_precision`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Sorting ties in a fixed way, say honest first. The mark stops changing, but it is still wrong.

**A mark that depends on the row order is reading something no line can do.**
