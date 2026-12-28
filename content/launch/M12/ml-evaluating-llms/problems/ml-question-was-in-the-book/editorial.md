## Problem

**Find how much of each test question stands word for word in the training pages, and compare the score on clean and dirty questions.**

```text
Input                 Output
1                     0.800000 0.000000 0.000000
9 10 3 3 60           0.500000 1.000000
5 8 2 9 4 7 7 1 3
0 0 0 0 0 1 1 1 1
6 8 2 9 4 4 7 7 5 8
0 0 0 0 0 1 1 1 2 2
1 0 1
```

Question 0 shares two runs with page 0 and is 80 percent covered, so it is dirty; the other two are clean and one of them was right, so 0.5.

## Understand The Problem

- A run stays inside one question and inside one page.
- Known runs may lie over each other; a word counts once.
- A share equal to `line` percent is dirty already.

> **Note:** A big gap between dirty and clean is the warning. The clean result is the one to trust, if enough clean questions are left.

## Coming Up With The Solution

### Example 1: runs of two

The page is 1 2 3 and the question is 2 3 1, with `n` = 2. The run 2 3 is known, the run 3 1 is not. Two of three words are covered: 0.667.

**Why this example?** Each single word is in the page, yet the question is not fully copied.

### Brute force

Compare each run with each place of the text: 60,000 times 20,000 places, with up to 13 words each.

### Optimal

Put text and questions in one row. The number of a word is the word. For a longer run, join the number of the shorter run and the next word in one key and replace the keys by their ranks, so they stay small. After `n` - 1 rounds one membership test finds the known runs. Then +1 at each start, -1 after each end and a running sum show the covered words.

## Writing The Solution

Read the input, call `seen_before`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n (m + w) log(m + w)) and the extra space is O(m + w).

Common mistake: Dropping the page borders. The last words of one page and the first of the next make a run nobody ever wrote.

**Give each run one exact number, then compare numbers.**
