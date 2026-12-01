Most greedy solutions in this stage are **a sort, then 1 pass**. The real question is what to sort by and what to do in the pass. A few shapes come up again and again.

**1. Sort by the key that hurts the future least, then take in order.** Cheapest item first (most items for a budget), earliest finish first (most talks), shortest job first (least total waiting). Ask: which choice leaves the most room for the rest? That is usually the key.

**2. Sort, then pair.** When items go in pairs, sorting decides who goes with whom.

- **Neighbours.** 8 badminton players with ratings `41 77 35 90 62 58 83 49` form 4 doubles teams, and a team is as strong as its weaker player. **Maximise the sum of team strengths.** Sorted: `35 41 49 58 62 77 83 90`. Pair neighbours: 35 + 49 + 62 + 83 = 229. The tempting idea, strongest with weakest, gives 35 + 41 + 49 + 58 = 183. Why neighbours? Let a ≤ b be the 2 weakest players. If a plays with some x and b with some y, then x and y are at least b, and these 2 teams add a + b. Swap partners to (a, b) and (x, y): now they add a + min(x, y), which is at least a + b. So the 2 weakest players belong together, and the rest is the same problem.
- **Ends.** When the goal is to keep the **largest** pair sum small, do the opposite: pair the lightest with the heaviest. The hands-on task is this shape.
- **2 sorted lists, matched in order.** 6 students stand at positions `14 3 27 9 20 31` along a hostel corridor, and 6 free beds are at `25 6 12 30 2 18`. Each student walks to 1 bed. **Minimise the total walking.** Sort both and match the i-th student with the i-th bed: 1 + 3 + 2 + 2 + 2 + 1 = 11, the best of all 720 matchings. The exchange: if 2 matches cross, the student on the left going right and the one on the right going left, uncrossing them never adds distance.

**3. Sort, then sweep with 1 running value.** Activity selection keeps `lastEnd`. Other problems keep the farthest point reached so far, a running balance, or the fuel in the tank. The value sums up everything the greedy needs to know about the past, so the pass is O(n).

**4. Sort by a computed key.** Sometimes the key is not a field but a difference or a ratio of 2 fields. Stage S5 takes this up, along with greedy that needs a heap.

Worked example 4 checks the first 2 pairing shapes against brute force: all 105 ways to split 8 players into pairs, and all 720 ways to give beds to students.
