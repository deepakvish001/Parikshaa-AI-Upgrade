## Problem

**How do you extend a parent's answer when its data is private?**

```text
Input       Output
10 2 20 3   20
1 5         40
2 5         70
3 5 2       130
```

All three tickets share the day fare of 20. The night ticket adds 20 to reach 40, and the luggage ticket adds 30 for two bags to reach 70. The total is 130.

## Understand The Problem

- The program calls `fare` through a `Ticket*`, so the version of the real object runs.
- The bag charge depends on `km`, the night extra does not.

> **Note:** each level adds only what is new in it.

## Coming Up With The Solution

### Example 1: a luggage ticket

Take base 4, rate 3, extra 6, a trip of 10 km and 2 bags. `LuggageNightTicket::fare` calls `NightTicket::fare`, which calls `Ticket::fare` and gets 34. It adds 6 and returns 40. The luggage level adds 30 and returns 70.

**Why this example?** the calls climb one level at a time and the additions happen on the way back.

### Brute force

The children could keep their own `base` and `rate` and write the whole formula again. That doubles the data, and if the day rule changes, the night tickets keep the old one.

### Optimal

Mark both children's `fare` with `override`. `NightTicket` returns `Ticket::fare(km) + extra`. `LuggageNightTicket` takes `NightTicket::fare(km)` and adds `15 * bags` only when `km > 0`. The `Ticket::` prefix matters: a plain `fare(km)` inside `fare` would call itself again and again.

## Writing The Solution

Make one `LuggageNightTicket`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: calling `Ticket::fare` from the luggage class, which silently jumps over the night extra.

**Ask your direct parent first, then add your own piece.**
