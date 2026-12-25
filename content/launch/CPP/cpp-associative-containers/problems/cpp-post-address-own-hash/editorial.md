## Problem

**How do you make an unordered container understand that two differently typed addresses are the same door?**

```text
Input      Output
6          1
1 Lake 4   2
1 LAKE 4   1
1 lake 5   2
2 laKe 4   2
3 lake 4   0
2 Lake 4   1 1
```

`Lake 4` and `LAKE 4` add to one count, which reaches 2. `lake 5` has its own count. Delivering house 4 leaves one address waiting and records one delivery.

## Understand The Problem

- Case is ignored in the street only; the house number must match exactly.
- A question or an empty delivery must not add an address.

> **Note:** the hash and the equality must follow one idea of sameness.

## Coming Up With The Solution

### Example 1: two spellings

A letter for `Park 9` is stored. A letter for `PARK 9` arrives. Its hash is made from `park` and `9`, the same as before, so the container looks in the same bucket. `AddressEq` compares `park` with `park` and `9` with `9`, finds them equal, and raises the count to 2 instead of adding a key.

**Why this example?** it needs the hash and the equality to agree.

### Brute force

Keep a list and compare each new address with all stored ones. With tens of thousands of addresses that is hundreds of millions of comparisons.

### Optimal

Lower-case a copy of the street. In the hash, take `hash<string>` of that copy, multiply by a large odd number and add the hash of the house. In the equality, compare the house numbers and the lower-case streets. Keys then spread over many buckets, and each step costs constant time on average.

## Writing The Solution

Make one `AddressHash`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) on average and the extra space is O(n).

Common mistake: hashing the text as typed, so equal keys go to different buckets, or hashing only the house number, so one bucket holds thousands of streets and every step walks through them.

**Equal keys, equal hashes; different keys, hopefully different hashes.**
