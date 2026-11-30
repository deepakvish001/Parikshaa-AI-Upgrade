Real data has **several keys**: a score and a name, or x and y. The order is: compare key 1; only if it ties, compare key 2; only if that ties too, key 3.

**The pattern.** For each key in turn: if the 2 items differ on it, return the answer from that key. After the last key, return the tie value (`false` in C++, `0` in Java).

```text
if (a.key1 != b.key1) return order by key1
if (a.key2 != b.key2) return order by key2
return tie
```

Each key can go up or down on its own. "Score descending, then name ascending" uses `a.score > b.score` for key 1 and `a.name < b.name` for key 2.

**C++ pairs and tuples** already compare key by key (lexicographically) with plain `<`. If every key goes up, you need no comparator at all. A trick for "score descending, name ascending" is to store `(-score, name)` and use plain `sort`. (`-score` must not overflow.) `tie(...)` from `<tuple>` builds the same comparison in 1 line: `return tie(b.score, a.name) < tie(a.score, b.name);`. Note how `a` and `b` swap places for the key that goes down.

**Java `Comparator` chains** build the same logic from parts:

| Call | Meaning |
|---|---|
| `Comparator.comparingInt(Student::score)` | by score, ascending (no boxing) |
| `.reversed()` | flip **the whole chain so far** |
| `.thenComparing(Student::name)` | on a tie, by name ascending |
| `.thenComparing(Student::name, Comparator.reverseOrder())` | on a tie, by name descending |
| `Comparator.comparing(Student::name)` | by any `Comparable` key |

`Student::score` is a **method reference**: a short form of the lambda `s -> s.score()`.

**Worked example 3: pairs and objects.** 5 points are sorted by x up, and on a tie by y down: (1,7) comes before (1,3). Then 5 students are sorted by score down and name up. arjun and ishaan both have 92, so their names decide; meera and riya both have 88, same rule.
