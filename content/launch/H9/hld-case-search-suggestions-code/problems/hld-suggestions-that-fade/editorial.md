## Problem

**Answer each prefix from a ready list, although counts fade and phrases can be blocked at any moment.**

```text
Input                  Output
17                     none
2 3 100 3              holi-geet hori
holi-geet holee-geet   holi-geet hori
hori                   hori
bihu bihoo             bihu
search 5 holee-geet
search 6 holi-geet
search 7 hori
search 8 bihoo
ask h
build 10
ask ho
search 20 hori
search 20 hori
ask ho
block holi-geet
ask ho
ask bihoo
```

Two spellings add to one count, so `holi-geet` leads at 10. Two more searches for `hori` do not show, because no `build` follows. The block does show, at once.

## Understand The Problem

- Ranking is the slow part and may be a little old, so it is done ahead.
- "Do not show this" may not be old, so it is checked at reading.
- A count belongs to a phrase. The spellings only lead to it.

> **Note:** Halving twice with rounding down is the same as one shift by 2, so a count can wait until somebody looks at it.

## Coming Up With The Solution

### Example 1: a count left alone for three periods

Take `period` 10. `kajri` is searched 5 times at 0 and stored as 5 in period 0. A build at 35 lies in period 3: 5 >> 3 = 0, so the phrase is in no list. Nobody had to visit it at 10, 20 or 30.

**Why this example?** With 20 lakh phrases, a job that halves all of them at each new period would be a rush of writes for songs that nobody wants.

### Brute force

Search and sort all phrases at each request. After one letter that is nearly the whole store, again and again, while a person waits.

### Optimal

Store each count with its period. In `build`, bring the counts to today, sort once, and walk through the phrases from the best down, adding each to the lists of its prefixes until they hold `keep`. In `suggest`, leave out what is blocked and cut to `k`. The set of prefixes for each phrase stops doubles.

## Writing The Solution

Make one `Suggestions`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(keep) per suggest and the extra space is O(prefixes × keep).

Common mistake: Leaving the blocked phrases to the next build. The lists look right in every test on the desk, and the phrase stays on thousands of screens for minutes.

**Do the slow ranking ahead, but ask the urgent question at the moment of reading.**
