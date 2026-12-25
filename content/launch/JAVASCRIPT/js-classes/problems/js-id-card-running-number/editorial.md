## Problem

**Which class hands out card numbers that never repeat and knows how many cards are alive?**

```text
Input        Output
6            501
make asha    502
make om      ok
cancel 501   503
make tara    none
find 501     3 2
count
```

Asha and Om get 501 and 502. After 501 is cancelled, Tara still gets 503, because the number depends on how many cards were made. So `count` shows 3 and 2.

## Understand The Problem

- `made` only grows; `active` goes up and down.
- `made`, `active` and `find` are asked on the class, never on a card.

> **Note:** cancelling twice must change nothing the second time.

## Coming Up With The Solution

### Example 1: a cancelled number stays dead

Make one card for ravi: number 501, made 1, active 1. Cancel it: active 0. Make a card for meena: the number is 501 plus `made`, which is 502. Now `find(501)` gives `null` and `find(502)` gives meena's card.

**Why this example?** a counter of living cards would have given 501 again.

### Brute force

Push every card into an array and loop over it to count the active ones and to find a number. It is correct but walks the whole list for each question.

### Optimal

Keep three static members: `made`, `active` and a private `Map` from number to live card. The constructor reads `made` for the number and then raises both counts. `cancel` deletes from the map; `delete` says whether something was there, so a second cancel stops at once. `find` is one look-up.

## Writing The Solution

Make one `IdCard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: computing the next number from the number of active cards.

**What all objects share belongs to the class, so make it `static`.**
