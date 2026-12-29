## Problem

**List all that is wrong with one row, so that a school mends it in one go.**

```text
Input
2
[{"name": "Asha Rawat", "class": "6", "age": "11", "phone": "9000000001"}, {"name": "Imran Ali", "class": "VI", "age": "11 yrs", "phone": "90000"}]
[{"name": "Lobsang", "class": "3", "age": "14", "phone": "9000000002"}]

Output
[[], ["class not 1 to 12", "age not a number", "phone not 10 digits"]]
[["age does not fit class"]]
```

Imran's row has a class in Roman letters, an age with a word in it and a short phone number. The answer names all three. For Lobsang each cell is fine alone, but 14 is more than 3 + 8.

## Understand The Problem

- An empty cell has one fault, `no age`, and not `age not a number` as well.
- The last rule joins two cells, so it needs two good numbers.
- `07` is a good class, because it is made of digits and is 7.

> **Note:** The same list later feeds the report for the whole sheet, so its words must stay the same from upload to upload.

## Coming Up With The Solution

### Example 1: one line from a village school

Name filled, class `9`, age `12`, phone empty. The name is fine. 9 is a class. 12 is a number. The phone gives `no phone`. Then 9 + 4 is 13, and 12 is less, so `age does not fit class` is added. Two faults, one answer.

**Why this example?** It shows that a fault in the phone must not switch off the comparison of the two other cells.

### Brute force

Write all eight faults as questions with yes or no, and keep the names with a yes. It is slow to read but hard to get wrong, and it costs one look at each letter.

### Optimal

Clean the four cells first. Go through them in the table's order: empty, or else wrong, or else good. Add to one list and never return early. Hold class and age as numbers, or `None` when they are bad. At the end compare them if both are there.

## Writing The Solution

Read the input, call `row_faults`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) per row, c characters and the extra space is O(1).

Common mistake: Leaving the function at the first fault. The code is shorter, and the headmistress uploads five times.

**Collect first, return once.**
