## Problem

**Clean the reply and the right answers, then give one mark for being the same and one for sharing words.**

```text
Input                    Output
2                        0 0.857143
2                        1 1.000000
:a the is at             0.500000 0.928571
:The cab is at Gate-4!
:gate 4
:Your cab: gate 4.
1
:a the
:Pay Rs. 90
:pay the rs 90
```

The reply keeps cab, gate and 4. The second right answer shares all three and has one word more, so 6/7 beats the 4/5 of the first.

## Understand The Problem

- Cleaning turns marks into spaces, so `Gate-4` is two words.
- `fillers` can change from question to question.
- The last line holds the averages over all questions.

> **Note:** The strict mark is unfair to a longer but right reply. The kind mark is unfair in the other way: "no cab" and "cab" share a lot and mean the opposite. Teams read both.

## Coming Up With The Solution

### Example 1: one short reply

Reply "pay cash cash", right answer "cash pay now". Shared: pay once, cash once, so c = 2. Lengths are 3 and 3, so F = 4/6 = 0.667. The strict mark is 0.

**Why this example?** The second "cash" has no partner, which is what separates counting from plain sets.

### Brute force

For each reply word, search the right answer and cross out one equal word. It is right, but it walks the whole answer for every word.

### Optimal

Count every word in both texts. The shared count is the sum of the smaller counts. Putting P and R into F leaves 2c / (a + b), one division that is 0 without shared words. Only a + b = 0 needs its own rule. In NumPy each text is a row of counts and `np.minimum` compares the reply with all right answers together.

## Writing The Solution

Read the input, call `grade`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r (a + b)) and the extra space is O(r v).

Common mistake: Working with sets of words. Then a reply that says one right word many times looks better than it is.

**Clean both sides alike, count with repeats, and keep the best right answer.**
