## Problem

**Cut a manual into parts that are whole sections wherever this is possible.**

```text
Input
1
{"lines": [[1, "TR-20"], [2, "Seal"], [0, "Switch off and close both valves."], [0, "Pull the ring out."], [2, "Oil"], [0, "Fill to the red line."]], "size": 10}

Output
[{"head": "Seal", "lines": ["Switch off and close both valves.", "Pull the ring out."]}, {"head": "Oil", "lines": ["Fill to the red line."]}]
```

TR-20 is too big with 15 words, so its two sections become parts. "Seal" has exactly 10 words and stays whole.

## Understand The Problem

- The size is a limit, not a goal. A part with 5 words that is a whole section is a good part.
- A heading and its smaller headings stay together when they fit.
- Nothing is lost: the paragraphs before the first smaller heading have parts too.

> **Note:** In practice you put the heading path in front of each part as well. Then a small part still says what it is about.

## Coming Up With The Solution

### Example 1: "Seal" with an introduction of 3 words and two sections of 4 and 2 words, size 6

9 words are more than 6, so "Seal" is opened. The introduction is a part of 3 words. Then come the section of 4 and the section of 2, each a part of its own. The 2 words are not added to the 4, although they would fit.

**Why this example?** Joining the last two would mix two subjects in one part, which is the customer's complaint.

### Brute force

Build a tree of sections, count the words of each and walk it. It is the same idea in two steps, with more memory.

### Optimal

Write one function for a section between two places of the list. Count its words. Small enough: one part. Otherwise pack its own paragraphs with a number for the room left in the open part, set the room to 0 after a long paragraph, and call the function for each section inside.

## Writing The Solution

Read the input, call `cut_manual`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d * n) for n words and depth d and the extra space is O(n).

Common mistake: Ending a section only at a heading of the same level. When "Test run" of level 1 follows a section of level 2, it is swallowed.

**Follow the author's borders first, and count words only where he gave none.**
