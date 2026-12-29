## Problem

**Read all numbered pages and return the numbers of the public cards.**

```text
Input
2
{"pages": [[{"no": "C-104", "title": "Copper half anna", "public": true}, {"no": "C-105", "title": "Silver rupee", "public": false}], [{"no": "C-109", "title": "Gold fanam", "public": true}]]}
{"pages": []}

Output
{"asked": [1, 2, 3], "cards": ["C-104", "C-109"]}
{"asked": [1], "cards": []}
```

In case 1 the first two pages give C-104 and C-109, and the empty page 3 ends the loop. In case 2 the very first page is empty.

## Understand The Problem

- An empty page is the end; a page of private cards is not.
- `public` counts only when it is `true`; a missing field is a "not yet".
- The page numbers start at 1.

> **Note:** In real work, also set a top number of pages, so that a server that never sends an empty page cannot keep you busy for ever.

## Coming Up With The Solution

### Example 1: three pages in which the middle one is private

Page 1 gives one public card, page 2 gives two private ones, page 3 gives one public card, page 4 is empty. The answer has two cards after four calls.

**Why this example?** Anyone who filters first sees "nothing" on page 2 and goes home with one card.

### Brute force

With all pages in one list, one pass over the cards would do. A client does not have that list: it learns about page 5 only by asking for it.

### Optimal

Count the page number up from 1. Ask, and if the page itself is empty, return. Otherwise add the cards whose `public` is exactly `true`, and go to the next number. Each card is looked at once.

## Writing The Solution

Read the input, call `public_cards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) per case, c cards and the extra space is O(c).

Common mistake: Filtering the page and then testing whether the filtered list is empty. It works on a test catalogue where everything is public, and loses half the real one.

**The end is a fact about what came, not about what you kept.**
