## Problem

**Turn one tag per piece into typed spans, and write those spans in whole words.**

```text
Input                                              Output
2                                                  3
6                                                  HOUSE 0 0 12
12 ram ##pur road nag ##pur                        STREET 1 2 rampur road
B-HOUSE B-STREET I-STREET I-STREET B-CITY I-CITY   CITY 3 3 nagpur
5                                                  3
shop 4 pat ##na bihar                              HOUSE 1 1 4
O I-HOUSE I-CITY I-CITY I-STATE                    CITY 2 2 patna
                                                   STATE 3 3 bihar
```

In the second label of sample 1 the model never wrote a `B`, but the type changes from HOUSE to CITY to STATE, so three spans open.

## Understand The Problem

- Only the piece just before matters for an `I`: an `O` in between closes the span.
- A word belongs to a span as soon as one of its pieces does.
- A later span can lose its first word, or everything.

> **Note:** Real models do write an `I` with no `B`. Some tools drop such spans, others repair them as here. Two people who use different rules get different scores from the same output.

## Coming Up With The Solution

### Example 1: one word, two owners

Pieces `sur ##at fort`, tags `B-CITY I-FORT I-FORT`. Spans in pieces: CITY 0 to 0, FORT 1 to 2. In words CITY has word 0 and FORT wants words 0 and 1. Word 0 is taken, so FORT keeps only `fort`.

**Why this example?** It shows that a span may start inside a word.

### Brute force

For each span look through all words again to see which are its own. With 50,000 pieces and thousands of spans this is far too slow.

### Optimal

One pass with the type of the last piece in memory builds spans as first and last piece. The running count of pieces without `##` gives each piece its word. A last pass keeps the number of the last word handed out, and each span starts after it.

## Writing The Solution

Read the input, call `read_label`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Continuing a span on any `I`. Then a street and a city melt into one part.

**First settle the spans in pieces, then settle who owns each word.**
