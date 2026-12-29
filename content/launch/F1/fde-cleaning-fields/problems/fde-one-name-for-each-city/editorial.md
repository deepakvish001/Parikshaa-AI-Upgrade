## Problem

**Turn two typed cells into one official city and state, and say so when they do not decide it.**

```text
Input
1
{"book": {"states": {"Karnataka": ["KA"], "Maharashtra": ["MH", "Maharastra"], "Bihar": []}, "cities": [{"name": "Bengaluru", "state": "Karnataka", "also": ["Bangalore", "B'lore", "BLR"]}, {"name": "Aurangabad", "state": "Maharashtra", "also": []}, {"name": "Aurangabad", "state": "Bihar", "also": []}]}, "rows": [{"city": "b lore.", "state": "K.A."}, {"city": "BANGALORE", "state": ""}, {"city": "aurangabad", "state": "bihar"}, {"city": "Mysuru", "state": "ka"}]}

Output
{"places": [{"city": "Bengaluru", "state": "Karnataka"}, {"city": "Bengaluru", "state": "Karnataka"}, {"city": "Aurangabad", "state": "Bihar"}, {"city": null, "state": "Karnataka"}]}
```

The first two rows are both Bengaluru, the state picks one of the two Aurangabads, and Mysuru is not in the book.

## Understand The Problem

- The same plain form is made of the cells and of the book.
- A known state narrows the cities down. An unknown one narrows nothing.
- No city and two cities both end with `None`.

> **Note:** Count the rows that end with `None` by their typed text. The top ten spellings go into the book, and the next run is almost clean.

## Coming Up With The Solution

### Example 1: a book with Hamirpur in two states

`HAMIRPUR` with the state `H.P.` leaves one city. With an empty state two are left, so the city is `None`. With `Goa` none is left: again `None`, and the state is `Goa`.

**Why this example?** One spelling goes through all three outcomes.

### Brute force

For every row compare the cell with every spelling in the book. It is clear, and for a book of this size also quick enough.

### Optimal

Write `plain` once: small letters, `&` as `and`, only letters and digits. Find the state, collect the cities that fit into a list, and look at its length. For a very big book, make a dict from plain spelling to cities once.

## Writing The Solution

Read the input, call `find_place`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b) per row, b spellings in the book and the extra space is O(b).

Common mistake: Stopping at the first city that fits. The report looks full, and half of one Aurangabad is in the wrong state.

**Collect every match before you believe one.**
