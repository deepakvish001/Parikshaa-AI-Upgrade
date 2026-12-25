## Problem

**How do you run a queue for every city, count who boarded and remember the last few?**

```text
Input          Output
2 10           meena
J pune asha    ravi
J agra ravi    agra 1
U pune meena   1
B pune 1       1
B agra 5       meena ravi
T
M pune agra
Q agra
W
L
```

Meena is urgent, so she stands before Asha and boards first. Ravi boards for Agra. Both cities have one boarded, and agra is earlier in the dictionary. The merge sends Asha to Agra.

## Understand The Problem

- `merge` keeps the order and puts the moved people behind.
- Asking about a city with nobody must not make it count as waiting.
- `top` counts boarded passengers, not waiting ones.

> **Note:** each need matches one container from `collections`.

## Coming Up With The Solution

### Example 1: a cancelled bus

Let Delhi have `p q` and Surat have `r`. Merge Delhi into Surat: Surat is `r p q` and Delhi is empty. Board 2 from Surat: `r p` leave. The count for Surat is 2 and, with `h = 1`, the history holds only `p`. Now one city is still waiting.

**Why this example?** one story shows the merge order, the count and a history that drops the older name.

### Brute force

Plain lists and a list of everyone who boarded work, but `pop(0)` shifts the whole queue and counting the boarded again at every `top` grows with each bus.

### Optimal

A `defaultdict(deque)` creates a queue on first use, with cheap work at both ends. A `Counter` adds the number boarded, so `top` only looks at 100 cities and takes the minimum of `(-count, city)`. A `deque` with `maxlen=h` keeps the history. `merge` uses `extend` and `clear`, and skips the case of the same city. `cities` counts only queues that are not empty.

## Writing The Solution

Make one `Depot`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * cities) and the extra space is O(q).

Common mistake: trusting `most_common` for ties, which follows the order of first counting and not the names.

**Choose one container for each question, and watch what a `defaultdict` creates.**
