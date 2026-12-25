## Problem

**How do you own stalls, share banners between them and still find a banner by sponsor?**

```text
Input       Output
2 2 7       1 1 1
open 1 1    1 2 1
open 2 1    1 2 1
sell 2 50   1 2 50 2 1
ask 1       0 1 1
close 1     50 0 0
close 2     none 0 0
ask 1
```

Two stalls hold banner 1, so `ask 1` shows two holders and total 50. Closing both leaves no holder: the banner is destroyed and the next question answers `none`.

## Understand The Problem

- A stall has one owner, the fair; moving it changes the place, not the object.
- A banner has as many owners as stalls and photographers that hold it.

> **Note:** the table must find banners without owning them.

## Coming Up With The Solution

### Example 1: a photo across a closing time

Open one stall of sponsor 3: banner 1 is made. `photo 3` adds a second holder. `close` removes the stall, yet the banner lives. A new stall of sponsor 3 locks the table entry and receives banner 1 with its old total. Without the photo it would be banner 2 with total 0.

**Why this example?** the same commands give another banner when one outside holder is missing.

### Brute force

Keep records of numbers and count, for every question, the stalls of that sponsor, remembering when the last one left. It is slow and easy to get wrong with the photographer.

### Optimal

Give each kind of relation its own pointer. `vector<unique_ptr<Stall>>` owns the stalls, and `shift` is one `move`. Each stall holds a `shared_ptr<Banner>`, so the banner dies with its last user. The sponsor table holds `weak_ptr<Banner>`: `lock()` returns the living banner, and only when it is empty do you make a new one. `use_count()` of the returned pointer, minus that copy, is the number of holders.

## Writing The Solution

Make one `Fair`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n + m).

Common mistake: a table of `shared_ptr`, which keeps every banner for ever and reuses old totals.

**Decide who owns, who shares and who only watches; then pick the pointer.**
