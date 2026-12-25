## Problem

**How can a poll count votes, name the leader and safely throw out the weak dishes?**

```text
Input       Output
6           1 1
vote roti   1 2
vote dal    2 2
vote roti   roti 2
top         1 1
drop 2      0 1
votes dal
```

roti reaches 2 votes and leads. The trim at 2 removes dal, which has only 1, so one dish stays.

## Understand The Problem

- `drop` removes strictly fewer than `min`, so exactly `min` stays.
- A removed dish has `0` votes and may be voted for again.
- The tie rule must not depend on the order of the map.

> **Note:** a `HashMap` gives its entries in no useful order, so the tie rule has to be written out.

## Coming Up With The Solution

### Example 1: two leaders

Vote tea, then lassi, then tea, then lassi. Both have 2. Walking the entries, whichever comes first is taken, and the other replaces it only if it has more votes, or equal votes and an earlier name. So `top` is lassi. A `drop 3` removes both, and `top` is `none`.

**Why this example?** the answer is the same whichever entry the walk meets first.

### Brute force

Store every vote in a list and count it again for each question. With 5000 commands this repeats the same counting thousands of times.

### Optimal

Keep a `HashMap<String, Integer>` and count with `merge`. For `top`, walk `entrySet`, which hands over key and value together, and keep the best pair seen. For `drop`, call `removeIf` on the `entrySet`: removing an entry there removes it from the map, and the walk stays valid. The size before minus the size after is the number removed.

## Writing The Solution

Make one `MessPoll`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * d) and the extra space is O(d).

Common mistake: calling `count.remove` inside a for-each over `entrySet`; the next step of the loop throws `ConcurrentModificationException`.

**Read a map by its entries, and remove through `removeIf` or the iterator.**
