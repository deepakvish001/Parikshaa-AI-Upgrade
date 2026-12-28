## Problem

**Cut a text into sentences at the marks that truly end one, and count the words of each.**

```text
Input                                                                 Output
1                                                                     4 5 6 1 1
2 rs tbsp
Paneer Rs. 90.50 ka hai. Kya 2 tbsp. ghee kaafi hai? Haan\u0964 Bas
```

Only the dot after `hai`, the `?` and the danda are ends. They give 5, 6 and 1 words, and `Bas` left at the end gives 1 more.

## Understand The Problem

- A run such as `!!` or `...` is one end, not several.
- A short form must be the whole letter stretch before the dot, so `Doors.` is not `Rs.`
- A sentence without a word is not counted.

> **Note:** A list of short forms is always a guess. `10 min.` may really end a sentence, and this rule cannot see that.

## Coming Up With The Solution

### Example 1: a note on the fridge

Text `Dahi 1.5 kg lo. Rs. 60 do`, short form `rs`. The dot in `1.5` has digits on both sides: pass. After `lo` it is an end: 4 words. After `Rs` it is a short form: pass. The rest, `Rs. 60 do`, has 3 words.

**Why this example?** It has all three kinds of dot and a last sentence without a mark.

### Brute force

Walk letter by letter and compare each dot with every one of the 50 short forms. It works, but it is long, and it repeats the look-up.

### Optimal

Jump from run to run. For a single dot look at both neighbours, then go left over the letters and look the stretch up in a set. At a true end store the text since the last cut and move on past the run. Store the rest at the end. Then split each part at spaces and count the pieces that hold a letter or a digit. Each letter is passed a fixed number of times.

## Writing The Solution

Read the input, call `sentence_lengths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Splitting at every dot and gluing pieces together later. The information about the neighbours is gone by then.

**First decide which marks are ends, and only then count words.**
