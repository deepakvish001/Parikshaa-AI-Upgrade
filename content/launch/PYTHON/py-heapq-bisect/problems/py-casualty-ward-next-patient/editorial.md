## Problem

**How do you always take the most serious patient, and the earliest one among equals?**

```text
Input           Output
5               meena 2
add A ravi 3    ravi 1
add A meena 7
add A arun 3
call A
call A
```

Meena has severity 7, the highest, so she is called first and two patients remain. Ravi and Arun both have 3; Ravi was added first, so he is next.

## Understand The Problem

- `add` only stores; `call` both chooses and removes.
- The two wards are separate objects, so each needs its own list.
- Severity decides first, the order of adding decides second, the name never decides.

> **Note:** two patients may have the same name, so a name cannot tell who came first.

## Coming Up With The Solution

### Example 1: a tie with a newcomer

Add dev with 4 and bala with 4. The heap holds `(-4, 1, 'dev')` and `(-4, 2, 'bala')`. A call returns dev. Now add asha with 4 as `(-4, 3, 'asha')`. The next call returns bala, because 2 is less than 3, although asha is earlier in the alphabet.

**Why this example?** without the arrival number the tuples would be compared by name and asha would go first.

### Brute force

Keep a list in arrival order and, at every call, scan it for the first largest severity. With 20000 operations a call may look at thousands of patients.

### Optimal

`heapq` keeps a list in heap order, so `heappush` and `heappop` cost only about `log n`. It always gives the smallest item, so store `-severity`; the biggest severity becomes the smallest number. Tuples are compared part by part, so the second part, a counter that only grows, settles every tie. The name comes last and is only carried along.

## Writing The Solution

Make one `Ward`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: pushing `(-severity, name)`, which serves equal patients alphabetically.

**In a heap of tuples, write the parts in the order in which they should decide.**
