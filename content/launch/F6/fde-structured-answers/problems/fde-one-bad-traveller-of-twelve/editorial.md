## Problem

**Split a list into travellers that can be booked and places that need a person.**

```text
Input
2
{"items": [{"name": "Asha Rao", "age": 34}, {"name": "Om Rao", "age": "five"}, {"name": " Leela Rao ", "age": 61}, {"name": "Tara Rao", "age": 1, "with": "asha rao"}]}
{"items": [{"name": "Imran Khan", "age": 28}, {"name": "", "age": 30}, {"name": "Imran khan", "age": 28}]}

Output
{"bad": [{"place": 2, "why": "age"}], "good": [{"age": 34, "name": "Asha Rao"}, {"age": 61, "name": "Leela Rao"}, {"age": 1, "name": "Tara Rao"}]}
{"bad": [{"place": 2, "why": "name"}, {"place": 3, "why": "repeat"}], "good": [{"age": 28, "name": "Imran Khan"}]}
```

One text instead of a number costs one traveller, not four. The names come out tidy, and the place counts in the model's list.

## Understand The Problem

- `place` is the position in the list that was given, so an agent can find it.
- Each bad item gets one reason, the first that fits.
- A baby depends on another item, all others only on earlier ones.

> **Note:** Send the `bad` list to the agent or back to the model. Never drop items in silence: the family will notice at the airport.

## Coming Up With The Solution

### Example 1: a couple with twins

Place 1 is Kia, 1 year, with Dev. Place 2 is Dev, 33. Place 3 is Kia, 1 year, again. The first walk finds that place 3 is a repeat and that Dev is an adult. The second walk finds Dev for place 1. Two are good and place 3 is bad.

**Why this example?** The baby stands before the adult, so one walk from the top cannot decide place 1.

### Brute force

Decide each place on its own and search the whole list each time. It is right, but every baby checks every item again, and every one of those looks for repeats again.

### Optimal

Walk once and settle the faults of the item itself and the repeats; note the names of the adults that passed. Now all adults are known. Walk again, check the babies against those names, and fill the two lists in order.

## Writing The Solution

Read the input, call `sort_travellers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Taking all names as possible holders. Then a baby is booked with a person who is not booked at all.

**Judge what stands alone first, and what depends on it afterwards.**
