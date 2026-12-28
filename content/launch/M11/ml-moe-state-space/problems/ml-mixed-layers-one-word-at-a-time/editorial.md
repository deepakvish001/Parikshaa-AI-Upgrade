## Problem

**Repair a reader that takes one word at a time, so that it agrees with running the whole text through every layer.**

```text
Input      Output
1          36.000000
2 1 4 SA   -21.000000
0.5        5
2
1
0
1
4
30
-20
```

Layer S makes 30 into 32 and -20 into -21. Layer A averages the values so far: 4 for the first word, then (4 - 4) / 2 = 0. The answers are 36 and -21.

## Understand The Problem

- Layer 2 stores what it saw itself: the output of layer 1, scaled.
- The window counts the current word.
- A layer S costs `d` numbers however long the text is.

> **Note:** This is why hybrid models exist: most layers have a small fixed store, and a few attention layers can still look up exact words.

## Coming Up With The Solution

### Example 1: two layers S on one channel

Take a = 0.5, b = 1, c = 1 in both layers and the words 1 and 1; a single positive number is scaled to 1. Word 1: both states are 1, so x goes 1, 2, 3. Word 2: both states are 1.5, so x goes 1, 2.5, 4. The broken class has one state for both: word 1 gives 1 and then 1.5, so the answer is 3.5 and not 3.

**Why this example?** One word is enough to show the shared state.

### Brute force

Run the whole text again for each new word. It needs no store, but 1,500 words then cost over a million word steps per layer.

### Optimal

Two repairs. First, make one entry of the store for each layer number. Second, add the new key and value and only then keep the last `w`; keeping `w` old ones first leaves `w + 1`. With both in place the size is simply the count of the numbers held.

## Writing The Solution

Make one `WordReader`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n w d) for a layer A and O(n d) for a layer S and the extra space is O(w d) for a layer A and O(d) for a layer S.

Common mistake: Repairing only one of the two. Test with a pattern that repeats a letter and with a text longer than the window.

**A store belongs to a layer, not to a kind of layer.**
