## Problem

**Repair a tool that lists the photos whose given label loses against another class.**

```text
Input           Output
1               2
5 3             3 0 350
0 900 50 50     1 1 50
0 400 450 150
1 100 500 400
1 650 300 50
2 200 100 700
```

Class 1 is a shy class: its two photos have 500 and 300, so its line is only 400, and photo 1 with 450 passes it.

## Understand The Problem

- The line of a class comes from the photos that people gave this label.
- A rival must pass its own line and also beat the chance of the given label.
- A class with no photo has no line, so it can never be a rival.

> **Note:** The chances must come from a model that did not train on the photo; otherwise it has learnt the wrong label by heart.

## Coming Up With The Solution

### Example 1: a tiny set of two signs

Label 0 has chances 800 and 400, so its line is 600. Label 1 has one photo with 500. The second photo has 600 for class 1: it passes 500 and beats 400, so it is a suspect with gap 200.

**Why this example?** The wrong label pulled its own class's line down, and the photo was still caught.

### Brute force

Work out the line again for every photo and class. With 20,000 photos that is billions of steps.

### Optimal

The program had two faults. It grouped the photos by the model's favourite class. Such photos have large chances by choice, so every line stood too high. Group by the given label instead. Then a class with a count of 0 got the line 0 from the guarded division, and every chance passes 0. Give it infinity. The comparisons with the whole table stay as they were.

## Writing The Solution

Read the input, call `find_suspects`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n K + n log n) and the extra space is O(n K).

Common mistake: Using one line for all classes. Classes the model is always sure about pass easily, and shy ones never do.

**Judge every class by its own usual confidence.**
