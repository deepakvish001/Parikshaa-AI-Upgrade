Most hash map code in DSA is 1 of 4 patterns:

| Pattern | Question | C++ | Java |
|---|---|---|---|
| Count | how many times? | `freq[x]++` | `freq.merge(x, 1, Integer::sum)` |
| Seen before | has x appeared? | `!seen.insert(x).second` | `!seen.add(x)` |
| Key to index | where was the partner? | `pos.find(t - x)` | `pos.get(t - x)` |
| Key to list | which positions share a key? | `groups[k].push_back(i)` | `groups.computeIfAbsent(k, z -> new ArrayList<>()).add(i)` |

**Worked example 4: the 4 patterns on 1 small input.**

1. **Count.** 6 votes. `freq[w]++` works for a new word, because `[]` first creates it with 0; `merge` puts 1 or adds 1. The keys are sorted before printing: apple=1 kiwi=2 mango=3.
2. **Seen before.** Insert 4, 9, 2, 7, 9, 4 one by one. The first insert that fails is the first repeat: 9 at index 4. 4 appears earlier, but its 2nd copy comes later.
3. **Key to index (two sum).** For each x, look for 11 − x among the values seen so far. At index 2 the value is 2, and 9 is at index 1. Look first, then store x, so x never pairs with itself.
4. **Key to list.** Each value maps to its positions: 4 → [0, 5], 9 → [1, 4].

Each is 1 pass with O(1) average work per element: O(n), against O(n²) for every pair.

> **Note:** For small integer keys, say 0 ≤ x ≤ 10^6, a plain array of counts beats any hash map. Use a hash map for big, negative, string or sparse keys.
