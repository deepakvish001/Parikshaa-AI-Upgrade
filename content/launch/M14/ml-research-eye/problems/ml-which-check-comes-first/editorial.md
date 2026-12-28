## Problem

**Find the cheapest set of checks that always leads to the right fix, and the smallest expected cost when each check may depend on the outcomes before it.**

```text
Input         Output
2             6 21 5
3 3 1         5 5 1
8 1 1
1 2 3
4
3 0 0 1 1
2 1 0 1 0
6 0 0 1 2
4 2 0
1 2 3 4
1 1 2 2
5 0 0 0 1 1
7 0 1 1 1 1
```

In case 1 the fixed plan is check 3 for 6. The adaptive plan starts with check 1 and stops at once for the first cause, 8 times in 10. Otherwise it pays 6 more, so it costs 4.2 on average.

## Understand The Problem

- Causes with the same fix need not be told apart.
- Causes that no check parts end the search too, even if their fixes differ.
- A kit is paid once on each path, not once for the whole tree.

> **Note:** The adaptive plan is never dearer than the fixed one: it can always run the same checks.

## Coming Up With The Solution

### Example 1: three causes with weights 3, 2, 1

Check X costs 2 and parts cause 1 from the rest, check Y costs 3 and parts cause 3 from the rest; all fixes differ. X first: 2 · 6 for all, then Y for causes 2 and 3: 3 · 3 = 9, together 21, so 21/6 = 3.5. Y first: 3 · 6 = 18, then X for causes 1 and 2: 2 · 5 = 10, together 28. The best is 7/2; the fixed plan costs 5.

**Why this example?** It shows that weight times cost can be added over the tree and divided only once.

### Brute force

Try each check first and plan every part again. The same few causes come back after every order of the same checks, so the work grows like the number of orders.

### Optimal

The future depends on two things only: the causes still possible and the kits already paid. There are at most 2^H · 2^K such pairs, and far fewer are reached. For each pair try every check that parts the set; its price, with the kit if unpaid, is paid by the whole weight of the set, then the parts are solved on their own. Whole numbers stay exact; divide by the total weight and shorten once. For the fixed plan go through the sets of checks, refining the groups and dropping those that are over.

## Writing The Solution

Read the input, call `adaptive_plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(2^H 2^K E H + 2^E E H) and the extra space is O(2^H 2^K).

Common mistake: Taking the check that tells most per rupee now. A dear kit looks bad at the first check and pays off at the second.

**Name what the future depends on, and nothing more; the rest is a table.**
