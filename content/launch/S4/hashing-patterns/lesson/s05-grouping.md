Sometimes the question is not "how many?" but "which items belong together?" Then give every item a **signature**: a key that is equal exactly when 2 items belong in the same group. A map from the signature to a list does the grouping.

| items belong together when... | signature |
|---|---|
| they have the same letters in any order | the sorted word: `pots` → `opst` |
| they have the same letter pattern | first-seen codes: `noon` → `abba` |
| they have the same set, repeats ignored | the sorted distinct values |
| a pair may be turned round | `(min, max)` |
| one is the other shifted | the gaps between neighbours |

```text
groups = empty map          # signature -> list of items
for each item w:
    groups[signature(w)].append(w)
the number of groups is groups.size(); each list is 1 group
```

A good signature has 2 properties. **Equal items get equal keys**, so no group splits in two. **Different items get different keys**, so no 2 groups merge. Test both rules on a small case before you code. The length of a word passes the first rule and fails the second: `pots` and `moon` would land together.

In C++, a sorted `string` is a ready key for `unordered_map<string, vector<string>>`. A pair of numbers has no hash in `unordered_map`, so pack 2 ints into 1 `long long`, or use `map`. In Java, sort a `char[]` and make `new String(c)`. Then `groups.computeIfAbsent(key, k -> new ArrayList<>()).add(w)` makes the list the first time and adds to it every time.

The cost: sorting a word of length L is O(L log L), so n words cost O(n·L log L). For short words that is fine. When the words have only lowercase letters, a signature made from the 26 letter counts costs O(L).

> **Note:** Never use `c.toString()` on a Java `char[]` as a key. It gives an address like `[C@1b6d3586`, so 2 equal words get 2 different keys.
