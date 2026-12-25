## Problem

**Shoot every scene with any number of camera units, at the smallest cost of hiring and walking.**

```text
Input    Output
4 10     22
1 3 0
2 4 8
5 7 1
9 10 9
```

Scene 3 can follow scene 1, and scene 4 can follow scene 2, each with a walk of 1 metre. That gives two units, 20 for hiring and 2 for walking.

## Understand The Problem

- A unit is a chain of scenes, each reachable from the one before.
- The first scene of a chain costs h, and every later one costs the metres walked to it.
- No scene can follow itself or an earlier one, so chains cannot loop.

> **Note:** Choosing units is hard to think about. Choosing what comes just before each scene is easy.

## Coming Up With The Solution

### Example 1: a tempting near unit

Take scenes A and B at time 0, at metres 0 and 10. Scene C is later at metre 9 and scene D later still at metre 10. If C takes the unit from B it walks 1 and D walks 1 from C. A separate walk from A would cost 9. A plan must look at all scenes together.

**Why this example?** A unit that serves one scene is not free for another, so choices are linked.

### Brute force

Take scenes by start time and try every unit that can reach each, or a new one. The number of plans explodes long before 80 scenes.

### Optimal

Every scene has exactly one predecessor: a new unit, or an earlier scene that no other scene uses. Make a table with a row per scene and 2n columns. Column i means "after scene i", with cost equal to the metres, or a huge number if it cannot arrive in time. The other n columns mean "new unit" with cost h. The cheapest assignment is the answer, because every assignment is a set of chains.

## Writing The Solution

Read the input, call `cheapestShoot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:camera-units-for-street-scenes-run]]

The time complexity is O(n³) and the extra space is O(n²).

Common mistake: checking only that the first scene has ended, and forgetting the walking minutes.

**Chains that cover a time order become an assignment of predecessors.**
