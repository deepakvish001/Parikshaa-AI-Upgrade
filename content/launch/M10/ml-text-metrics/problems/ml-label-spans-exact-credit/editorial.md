## Problem

**Turn true and found tags into spans, give credit only for exact ones, and report F per type, micro and macro.**

```text
Input                              Output
1                                  1.000000 0.500000 0.800000 0.666667 0.800000 0.727273 0.766667
2 3
HOUSE STREET CITY
B-HOUSE B-STREET I-STREET B-CITY
B-HOUSE B-STREET O B-CITY
B-STREET O B-CITY I-CITY
I-STREET B-CITY B-CITY I-CITY
```

Of 6 found spans 4 are exact and there are 5 true ones, so micro F is 8/11. The three types have 1, 0.5 and 0.8, and their mean is 0.766667.

## Understand The Problem

- A span with one wrong end is wrong twice: a found one too many and a true one missed.
- Spans are compared inside one address only.
- The value -1 is only a sign for an absent type and never goes into a mean.

> **Note:** Counting right tags would look much better, because most words are `O` and every tool gets those right.

## Coming Up With The Solution

### Example 1: a week of parcels

CITY has 10 true spans, 10 found and 8 right: F = 0.8. PIN has 2 true, 2 found and 1 right: F = 0.5. Micro: 2 times 9 over 24 = 0.75. Macro: the mean of 0.8 and 0.5 = 0.65.

**Why this example?** The rare type is the weak one, so macro shows the trouble that micro nearly hides.

### Brute force

Test every type with every first and last word. For an address of 20,000 words that is 200 million pairs of ends for each type.

### Optimal

Walk through the tags once. Close the open span when the next tag is not its `I`, then open a new one unless the tag is `O`. An extra `O` at the end closes the last span. Put the triples of each address into sets; their meeting holds the right ones. Three counts per type give everything else.

## Writing The Solution

Read the input, call `span_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(words) and the extra space is O(words).

Common mistake: Closing a span only at `O`. Then two cities side by side melt into one, and two true spans are missed.

**Exact spans first, counts per type next, means last.**
