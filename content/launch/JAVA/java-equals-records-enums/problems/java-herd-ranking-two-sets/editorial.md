## Problem

**How do you keep a herd ranked while cows change, with `equals` and `compareTo` in agreement?**

```text
Input              Output
6                  YES
add 2 7 10         YES
add 1 9 10         1 9 10
best               YES
milk 2 7 12        2 7 12
best               2 2
twin 1 1 5 1 1 6
```

The two cows tie on litres, so shed 1 comes first. After cow (2, 7) is set to 12 it moves to the front. The twins share a name but not litres, so they are different objects for both sets.

## Understand The Problem

- A `HashSet` uses `hashCode` and `equals`; a `TreeSet` uses only `compareTo`.
- A cow is found by `(shed, tag)`, but ranked by litres first.
- A failed command changes nothing.

> **Note:** the name of a cow and the equality of a `Cow` object are two different questions.

## Coming Up With The Solution

### Example 1: a change of places

Add (4, 1) with 6 litres and (4, 2) with 8: the best is (4, 2). Now (4, 2) is milked at 2. Take it out of the set, write 2, put it back: the best is (4, 1). Move (4, 1) to shed 3 the same way, and also change its entry in the name map.

**Why this example?** both fields that the order uses are changed once.

### Brute force

Keep a list, search it for each name and walk it all for `best`. It is correct, but 30000 cows and 30000 questions make about a billion comparisons.

### Optimal

`compareTo` compares litres downward, then shed, then tag, and so returns 0 only when all three match; `equals` and `hashCode` use the same three. A `HashMap` from the name to the cow finds any cow at once, and a `TreeSet` gives the best with `first`. For `milk` and `move`, remove the cow from the set while its fields are still old, change them and add it again. `move` also removes the old map key and puts the new one.

## Writing The Solution

Make one `Herd`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: comparing litres only, which silently drops tied cows, or assigning the new litres while the cow is still inside the tree, after which the tree cannot find it.

**One definition of same for every collection, and take a key out before you touch it.**
