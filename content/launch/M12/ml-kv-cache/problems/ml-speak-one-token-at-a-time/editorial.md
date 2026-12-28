## Problem

**Give each token's attention output while the tokens arrive in chunks, exactly as the full run would.**

```text
Input       Output
1           2.000000
3 1 1 1 2   3.000000
2 1         5.000000
0
1
1
2
4
9
```

The outputs 2, 3 and 5 are running means of 2, 4, 9; the last one needs values from a chunk that is already gone.

## Understand The Problem

- A later token uses the key and the value of an old token, never its query.
- An old output never changes, because no token looks ahead.
- Inside one chunk the tokens must still not see each other's future.

> **Note:** This is why answers stream quickly: a decode step makes one query, one key and one value.

## Coming Up With The Solution

### Example 1: two chunks

Keep 3 rows, then a chunk of 2 comes. The scores have shape (2, 5). The first new token may use columns 1 to 4, the second all 5.

**Why this example?** Both parts are visible: the kept rows and the small triangle of the chunk.

### Brute force

Run the full attention again for each chunk. With 4,000 single tokens that adds up to more than 20 billion scores.

### Optimal

Hold two growing tables, keys and values. For a chunk, make its three small tables, add the keys and values below the kept ones, and score only the new queries. Mask what lies after each new token, take the row's largest score away, use the exponential, normalise and multiply by the values.

## Writing The Solution

Make one `CachedHead`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 (k + m)) and the extra space is O(n (k + m)).

Common mistake: Skipping the mask because a single new token does not need it. The prompt is a chunk too, and it has many tokens.

**Keep keys and values, throw away queries, shift the mask.**
