**Find the largest score of a stage, when at most one berth may be deepened first.**

- A stage is built across **at least two neighbouring berths**. Berth `i` is `d[i]` metres deep.
- The score of a stage is **(number of berths it covers) × (depth of its shallowest berth)**.
- Before building, you may deepen **at most one berth**, anywhere in the harbour, to any depth you like.

Write the function `biggestStage(d)` (in Python and C: `biggest_stage`) that returns it.
