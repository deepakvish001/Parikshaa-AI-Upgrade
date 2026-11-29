A hash table needs a rule for 2 keys in 1 bucket. There are 2 main families.

**Chaining.** Each bucket holds a small list (a chain) of its keys. Insert adds to the chain; find walks it and compares keys with `==`. 4 buckets with `bucket = key % 4`, after 12, 7, 5, 16, 9:

| Bucket | Chain |
|---|---|
| 0 | 12 → 16 |
| 1 | 5 → 9 |
| 2 | (empty) |
| 3 | 7 |

Finding 16 checks 12, then 16. Finding 4 checks 12 and 16 in bucket 0 and stops: not found. C++ `unordered_map` and Java `HashMap` both use chaining.

**Open addressing.** Every key lives in the array itself. If the home slot is taken, the table **probes** other slots in a fixed order. The simplest is **linear probing**: home, home + 1, home + 2, ..., wrapping at the end. Find follows the same path and stops at the key or at an empty slot.

**Worked example 2: linear probing in 8 slots.** Keys 10, 18, 3, 26, 11, 7 go in with `home = key % 8`. 10, 18 and 26 share home 2, and 3 and 11 share home 3, so together they fill slots 2 to 6 as 1 **cluster**. 26 and 11 each need 4 probes. Finding 34 (home 2) probes 7 slots before it reaches the empty slot 0.

| | Chaining | Open addressing |
|---|---|---|
| Where keys live | lists on the buckets | in the array slots |
| Erase | remove from the list | needs a "deleted" marker |
| Memory | a node per key | 1 array, cache friendly |

> **Note:** In open addressing, erase cannot simply empty a slot. A later find would stop at that hole and miss the keys placed after it.
