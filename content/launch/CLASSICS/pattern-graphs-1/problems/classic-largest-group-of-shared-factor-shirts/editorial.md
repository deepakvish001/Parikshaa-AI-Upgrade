## Problem

**Find the size of the largest group of players linked by shirt numbers with a common factor.**

```text
Input        Output
5            3
4 18 9 7 1
```

4 and 18 are both even. 18 and 9 are both multiples of 3. So 4, 18 and 9 form a group of 3 although 4 and 9 share nothing.

## Understand The Problem

- A link needs a common factor above 1, which always means a common prime.
- A group grows through chains, so two players in it need not share anything.
- Number 1 has no prime, so it is always alone.

> **Note:** With no link at all the answer is 1, never 0.

## Coming Up With The Solution

### Example 1: a chain through three primes

Take 10, 21, 15. 10 and 21 share nothing. 15 shares 5 with 10 and 3 with 21, so it joins them. The answer is 3, and it only shows after 15 is seen.

**Why this example?** The linking number comes last. A method that places each number once and never merges gets 2.

### Brute force

Take the gcd of every pair and walk the graph. With 100000 players this is about 10 billion gcds, far too slow.

### Optimal

Do not link players to players. Link each number to its primes. A sieve gives the smallest prime of every value up to the largest, so the primes of a number come out by repeated division. Union all of them into one set. Then every player with number above 1 sits in the set of its first prime, and the largest count is the answer.

## Writing The Solution

Read the input, call `largestGroup`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-largest-group-of-share-run]]

The time complexity is O(A log log A + n log A), A is the largest number and the extra space is O(A + n).

Common mistake: trial division that stops at the square root and forgets the last prime left over, which loses a link.

**When pairs are too many, join items to the shared property instead of to each other.**
