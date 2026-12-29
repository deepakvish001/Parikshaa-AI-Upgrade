## Problem

**Find the lots that are new or different when only 64 characters a lot may be kept from the night before.**

```text
Input
1
{"fields": ["owner", "crop", "bags", "chamber"], "nights": [[{"lot": "K1", "owner": "Harpal", "crop": "potato", "bags": 80, "chamber": 2}, {"lot": "K2", "owner": "Sunita Devi", "crop": "onion", "bags": 35, "chamber": 5}], [{"lot": "K1", "owner": "Harpal", "crop": "potato", "bags": 60, "chamber": 2}, {"lot": "K2", "owner": "Sunita Devi", "crop": "onion", "bags": 35, "chamber": 5}, {"lot": "K3", "owner": "Harpal", "crop": "apple", "bags": 10, "chamber": 2}]]}

Output
[["K1", "K2"], ["K1", "K3"]]
```

Both lots are new on the first night. On the second, the text of K1 is different because of its bags, K2 gives the same text, and K3 has none in the notebook.

## Understand The Problem

- A hash says only "same" or "different", never what changed. Here that is enough.
- The hash is as good as the text that goes in: equal rows must give one text, different rows two.

> **Note:** Never use Python's own `hash()` for this. For texts it gives other numbers in every new run of the program.

## Coming Up With The Solution

### Example 1: K9 with 1 bag in chamber 23

The list is `[1, 23]`. The next night it is `[12, 3]`. Joined without a border both would be `123`. As JSON lists they differ, so K9 is sent.

**Why this example?** It shows that the borders between values belong to the text.

### Brute force

Keep the whole old row and compare each field. It is right and helps as a check, but whole rows do not fit into the notebook.

### Optimal

For each row take the values in the order of `fields`; `row.get` makes a missing field and `null` the same. Write them with `json.dumps`, which puts borders and quotes. Hash the text, compare it with the notebook, and save it when it is new.

## Writing The Solution

Read the input, call `lots_to_send`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r * f) per night and the extra space is O(r).

Common mistake: Hashing the whole row. The printing time changes every night, so every lot is sent and Joseph pays for all of them.

**Decide first what "the same" means, write that down in one form, then hash it.**
