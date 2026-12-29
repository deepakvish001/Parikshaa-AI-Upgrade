## Problem

**Give each disputed question one label by a fixed order of rules, or say that it is open.**

```text
Input
1
{"experts": {"paddy": "Asha"}, "senior": "Dev", "questions": [{"q": "Q1", "crop": "paddy", "votes": [{"who": "Bilal", "label": "water"}, {"who": "Chitra", "label": "water"}, {"who": "Asha", "label": "pest"}]}, {"q": "Q2", "crop": "paddy", "votes": [{"who": "Bilal", "label": "water"}, {"who": "Asha", "label": "manure"}, {"who": "Dev", "label": "pest"}]}, {"q": "Q3", "crop": "onion", "votes": [{"who": "Bilal", "label": "water"}, {"who": "Dev", "label": "pest"}, {"who": "Asha", "label": "manure"}]}]}

Output
[{"how": "majority", "label": "water", "q": "Q1"}, {"how": "expert", "label": "manure", "q": "Q2"}, {"how": "senior", "label": "pest", "q": "Q3"}]
```

Q1 has a majority of two in three, although the paddy expert thinks otherwise. Q2 has none, so Asha decides. For onion there is no expert, so Q3 goes to Dev.

## Understand The Problem

- `unsure` is removed first, so it changes how many votes are needed for more than half.
- `how` is kept beside the label: later one can see how much of the set rests on one person.
- `open` is an honest result and not an error.

> **Note:** After settling, look at the questions that needed the expert. If they are all about the same two labels, the guide for the labels needs a new line.

## Coming Up With The Solution

### Example 1: five votes on a chilli question

The votes are pest, pest, unsure, water, disease. Four opinions remain and pest has two of them, which is only half. The chilli expert voted unsure, so she has no word here. The senior said water, and the label is water by the senior.

**Why this example?** It passes through all the rules, and pest with the most votes still does not win.

### Brute force

Work out what each rule would say, put the answers in a row and take the first that is not empty. With nine votes this costs nothing, but it asks people who were not needed.

### Optimal

Build a dict of opinions from person to label. Count the labels and compare twice the count with the number of opinions. Then look up the expert's name and the senior's name in the same dict. Each step returns as soon as it has an answer.

## Writing The Solution

Read the input, call `settle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(v) per question and the extra space is O(v).

Common mistake: Taking the label with the most votes. Two of five is the largest group, and still three people disagree with it.

**A label in a golden set needs a reason, and the reason is worth storing.**
