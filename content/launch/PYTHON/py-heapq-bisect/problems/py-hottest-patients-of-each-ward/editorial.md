## Problem

**Who are the `k` hottest patients of every ward, with ties in the order of noting?**

```text
Input              Output
5 2                icu gita ravi
icu ravi 1010      general om sita
general sita 990
icu gita 1030
icu anil 1010
general om 1000
```

icu has 1010, 1030, 1010: Gita leads and Ravi, noted before Anil, takes the second place. general has 990 and 1000, so Om comes before Sita.

## Understand The Problem

- `readings` is a generator, so a second loop over it sees nothing.
- Wards are listed by first appearance.
- A patient name may repeat, and each reading counts on its own.

> **Note:** `k` may be larger than a ward, then the whole ward is shown.

## Coming Up With The Solution

### Example 1: a tie at the last place

Take temperatures om 1050, raj 1000, dev 1000 and anu 1000 with `k = 2`. The first place is om. For the second, three patients are equal, and raj was noted first, so the answer is om and raj, although anu is first in the alphabet.

**Why this example?** a tie exactly at the cut decides who is printed at all.

### Brute force

Find the hottest remaining reading, remove it, and repeat `k` times. With 40000 readings in one ward and large `k` this is hundreds of millions of steps.

### Optimal

Read the generator once and append each reading to its ward in a dictionary, which remembers the order of the keys. For every ward call `heapq.nlargest(k, rows, key=lambda row: row[1])`. It works like a stable sort in reverse order of the key: largest first, equal keys in input order, and only the temperature is compared. It also copes with `k` larger than the list.

## Writing The Solution

Read the input, call `hottest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using `(temperature, name)` as the key, which changes the order of equal patients.

**Compare only what the question ranks by.**
