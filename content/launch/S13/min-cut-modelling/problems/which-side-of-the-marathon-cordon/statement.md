On marathon day the police split the city into two zones. The city has `n` junctions and `m` one-way roads. Junction `1` is the start of the race and is always in the **race zone**. Junction `n` is the hospital and is always in the **open zone**. Every other junction goes to one of the two zones, as the police like.

Every road that leads from a race zone junction to an open zone junction is guarded, and guarding road `i` costs `c` rupees. Roads inside one zone, and roads from the open zone to the race zone, cost nothing.

A split is **cheapest** when no other split has a smaller total cost. There may be many cheapest splits, and the police have not decided yet which of them to use.

Shopkeepers now ask `q` questions. **For each question `u v`, look at all cheapest splits and say when junction `u` is in the race zone and junction `v` is in the open zone:**

- `ALWAYS`: in every cheapest split;
- `SOMETIMES`: in at least one cheapest split, but not in every one;
- `NEVER`: in no cheapest split.

Both things must hold in the same split. If `u` and `v` are the same junction, the answer is `NEVER`.

Write the function `cordonQuestions(n, roads, questions)` (in Python and C: `cordon_questions`) that returns the answers in order.
