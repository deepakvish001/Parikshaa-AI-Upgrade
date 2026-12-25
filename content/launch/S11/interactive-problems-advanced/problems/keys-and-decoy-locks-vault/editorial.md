## Problem

**Match every key to its lock within the limit, when some locks fit no key.**

```text
Input         Output
3 4           4 1 3
20 50 10
50 30 10 20
```

Sizes 20, 50 and 10 of the keys sit at locks 4, 1 and 3; lock 2 fits nothing.

## Understand The Problem

- `ask(i, j)` compares one key with one lock only.
- Every key has a lock, but a lock may have no key.
- The limit grows like `(n + m)` times a logarithm.

> **Note:** A comparison of two keys is never possible, so sorting one side alone does not work.

## Coming Up With The Solution

### Example 1: a small split

Keys have sizes 4, 9, 6 and locks 6, 7, 4, 9. Try key 3 (size 6) in all locks: lock 1 fits, lock 3 is smaller, locks 2 and 4 are bigger. Lock 1 then shows key 1 is smaller and key 2 is bigger. Each side has one key left to match.

**Why this example?** The decoy of size 7 simply stays on the bigger side and is never a problem.

### Brute force

Try each key in each lock. With 20000 keys and 40000 locks that is 800 million tries, far over the limit.

### Optimal

Choose a random key and try it in every remaining lock. This finds its lock and splits the other locks into smaller and bigger. Try the found lock with every other key to split the keys the same way. Smaller keys can only fit smaller locks, so solve each side alone. A side with no keys is thrown away. The random choice keeps the two sides balanced on average, so the expected number of tries is about (n + m) log n, whatever order the input has.

## Writing The Solution

Read the input, call `matchKeys`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:keys-and-decoy-locks-vault-run]]

The time complexity is O((n + m) log n) expected and the extra space is O(n + m).

Common mistake: taking the first key as the pivot, or starting from a lock that may be a decoy.

**When two sets can only be compared with each other, use a partner from one side to split the other.**
