## Problem

**`n` teams stand in a row with strengths `a[i]`. Again and again, two neighbouring alliances join, and the match costs (strongest team on the left) × (strongest team on the right). Join everything into one alliance with the smallest total prize, and print that total.**

```text
Input          Output
4              58
6 2 4 5
```

`2` joins `4` for `8`, then `4` joins `5` for `20`, then `5` joins `6` for `30`. The total `58` is the smallest possible.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a ladder problem with a hidden topic. "Join neighbours until one is left, as cheaply as possible" looks like a dynamic program over stretches, and that DP is correct, but it is `O(n^3)`. With `n = 100000` we need a **greedy** with a proof (an exchange argument), and the greedy turns out to be a **monotonic stack**: two S5 tools that fit together exactly.

Let's break the statement into its **key parts**:

- Only **neighbouring** alliances can join, so the order of the row never changes.
- An alliance is described, for the prize, only by its **strongest** team.
- The prize of a match is the **product** of the two strongest teams.
- After `n - 1` matches everything is one alliance. We choose the order of the matches.
- Up to `100000` teams, strengths up to `10^6`; one prize can be `10^12`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long leastPrize(const vector<long long>& a);  // smallest total prize
```

### Questions about the input

- Can `n` be 1? **Yes.** No match: the answer is 0.
- Can strengths repeat? **Yes.** Equal neighbours need care in the stack, and we will see that they are harmless.
- Is the row sorted? **No.**

### Questions about the output

- One number? **Yes.**
- Does it fit in 32 bits? **No.** Two teams of strength `10^6` already make `10^12`. With `100000` teams the total can reach about `10^17`.

### Questions about the speed

- How many plans are there? A plan is a way to put brackets on the row: Catalan many, astronomic. **No** listing.
- The interval DP over all stretches is `O(n^3)`: `10^15` for `n = 100000`. **No.**
- Even the right greedy, done with a scan for the weakest team each time, is `O(n^2)`: `5 · 10^9`. **Too slow.**
- So we want one pass: `O(n)`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a = 6 2 4 5   ->  58
```

**Why this example?** It is the first sample. The weak team `2` is between `6` and `4`. Joining it with `4` costs 8, with `6` costs 12. After that, `4` is weak between `6` and `5`. Each step removes a weak team, and each pays with its **weaker** neighbour.

```text
a = 9 3 6   ->  72
```

**Why this example?** It is the second sample. The two plans are `(9 3) 6`, costing `27 + 54 = 81`, and `9 (3 6)`, costing `18 + 54 = 72`. The weak team should join its weaker neighbour. A code that uses the stronger neighbour pays 81.

```text
a = 1 2 3 4 5   ->  40
```

**Why this example?** Rising strengths. Each team is weaker than the next, so each joins the next one: `1·2 + 2·3 + 3·4 + 4·5 = 40`. In the stack, every new team pops the one before it at once. The mirror, `5 4 3 2 1`, also gives 40, but in the stack nothing pops until the end.

### Which tool, and why

The clue is "merge neighbours, cost depends on the maximum of each side". Two S5 tools meet here. The **exchange argument** tells us *which* team to deal with first: a team that is not stronger than its neighbours can be joined to its weaker neighbour first without losing anything. The **monotonic stack** tells us *how* to find such teams quickly: keep the teams whose strengths fall from bottom to top; when a stronger team arrives, the top is a team with two stronger neighbours (the one below it and the new one), so it can be removed right away. Each team is pushed and popped once, so the whole thing is O(n).

### Brute force

The exact method that trusts nothing is the interval DP:

```text
best[i][i] = 0
best[i][j] = min over k in i..j-1 of
             best[i][k] + best[k+1][j] + max(a[i..k]) * max(a[k+1..j])
answer = best[0][n-1]
```

The last match of the stretch `i..j` joins some left part `i..k` with the right part `k+1..j`, and both parts were built optimally before. That is `O(n^3)` time and `O(n^2)` memory, fine for `n ≤ 20`, and it is our `brute.py`.

### Optimal

**Step 1: what a team pays.** Look at one team `m`. As long as it is alone, it is the strongest of its own alliance. In its **first** match, its alliance (just `m`) joins a neighbouring alliance `G` on its left or its right. The prize is `m × max(G)`. After that match, `m` is inside a bigger alliance whose strongest team is `max(G)` or `m`, whichever is bigger.

**Step 2: a local minimum.** Now let `m` be a team that is **not stronger than either neighbour** (call it a local minimum). Then:

- its first match costs `m × max(G)`, and `max(G)` is at least the neighbour on that side, so at least `m × min(left neighbour, right neighbour)`;
- after that match, the alliance containing `m` also contains a team at least as strong as `m`, so `m` is never again "the strongest" of anything. It never appears in another prize.

So `m` pays at least `m × min(neighbours)` in **any** plan, and nothing else afterwards.

**Step 3: the exchange argument.** Take any plan for the row `a`. Remove `m` from the row and from the plan: every later match is between the same alliances, minus `m`, and since `m` was never the strongest of them, every later prize is the same. So

```text
cost(plan for a) >= m * min(neighbours) + cost(some plan for a without m)
                 >= m * min(neighbours) + best(a without m)
```

And we can **reach** this bound: first join `m` with its weaker neighbour (prize `m × min(neighbours)`; the joined alliance has the neighbour's strength, so to the rest of the row it looks like `m` was never there), then play the best plan for the row without `m`. So

```text
best(a) = m * min(neighbours of m) + best(a without m)
```

for **any** local minimum `m`. A team at either end has only one neighbour; then "min of the neighbours" is just that one.

**Step 4: the stack finds local minima.** Walk the row from left to right and keep a stack whose strengths **fall** from bottom to top. When a new team `x` comes:

- while the top `mid` is `≤ x`: the team below `mid` on the stack is stronger than `mid` (the stack falls), and `x` is at least `mid`. So `mid` is a local minimum of the current row (the teams between them were already removed). Pop it and pay `mid × min(below, x)`, or `mid × x` if nothing is below.
- push `x`.

At the end, the stack falls from bottom to top, so its top is a local minimum with only the left neighbour: pop it and pay `top × below`, until one team is left.

```text
total = 0; st = []
for x in a:
    while st and top(st) <= x:
        mid = pop(st)
        total += mid * (min(top(st), x) if st else x)
    push x
while len(st) > 1:
    mid = pop(st); total += mid * top(st)
```

Every pop removes a local minimum of the current row with its weaker neighbour, so by Step 3 the total is optimal.

**Step 5: ties.** When `top == x`, we pop with `<=`. That is fine: `mid` is not stronger than either neighbour, which is all Step 2 needs. The prize is `mid × min(below, x)`; with `mid == x` it is the same as joining `x` itself. Popping on `<` only would also work, because the equal team would be popped later with the same price; `<=` keeps the stack shorter.

### Hand run of the first sample

`a = 6 2 4 5`.

```text
x = 6: push            st = 6
x = 2: push            st = 6 2
x = 4: top 2 <= 4: pop 2, pay 2 * min(6, 4) = 8      total 8
       push            st = 6 4
x = 5: top 4 <= 5: pop 4, pay 4 * min(6, 5) = 20     total 28
       push            st = 6 5
end:   pop 5, pay 5 * 6 = 30                         total 58
```

### Hand run of the second sample

`a = 9 3 6`.

```text
x = 9: push            st = 9
x = 3: push            st = 9 3
x = 6: top 3 <= 6: pop 3, pay 3 * min(9, 6) = 18     total 18
       push            st = 9 6
end:   pop 6, pay 6 * 9 = 54                         total 72
```

### Hand run of a zigzag

`a = 2 9 1 8 3 7`. Strong and weak teams take turns, so many teams are local minima.

```text
x = 2: push                                      st = 2
x = 9: pop 2 (left end), pay 2 * 9 = 18          total 18
       push                                      st = 9
x = 1: push                                      st = 9 1
x = 8: pop 1, pay 1 * min(9, 8) = 8              total 26
       push                                      st = 9 8
x = 3: push                                      st = 9 8 3
x = 7: pop 3, pay 3 * min(8, 7) = 21             total 47
       push                                      st = 9 8 7
end:   pop 7, pay 7 * 8 = 56                     total 103
       pop 8, pay 8 * 9 = 72                     total 175
```

Each weak team (2, 1, 3) is removed as soon as a stronger team arrives on its right, and pays with its weaker neighbour. The strong teams that are left fall from bottom to top, `9 8 7`, and the end loop joins them from the top. The strongest team, 9, is never paid as the weaker side.

### Wrong turns

**Wrong turn 1: join from left to right.** "Merge the first two, then the result with the third, and so on." It is a valid plan, but it makes the left part strong early, and every later match pays that strength. On `9 3 6` it pays `27 + 54 = 81`.

**Wrong turn 2: the stronger neighbour.** A weak team must join its **weaker** neighbour. Using `max` instead of `min` in the pop gives 81 on `9 3 6` too.

**Wrong turn 3: remove the strongest first.** Some learners think "deal with the strong teams first, so they are paid once". But a strong team is paid in many matches whatever you do; the saving comes from making the weak teams disappear cheaply. The greedy direction is "weakest first".

**Wrong turn 4: `int`.** One prize of `10^6 × 10^6` is already `10^12`. In Java, an `int` total wraps round at once.

**Wrong turn 5: the literal greedy.** "Find the weakest team, pay, erase it, repeat" is correct (the weakest team is always a local minimum), but each round scans and erases: `O(n^2)`. On `100000` teams our C++ version needs about 15 seconds.

**Wrong turn 6: sort the strengths.** The order of the row matters, because only neighbours can join. Sorting the teams and then joining them would allow matches between teams that are not neighbours. On `1 5 1 5 1` the true answer is 40, but the sorted row `1 1 1 5 5` would give only `1 + 1 + 5 + 25 = 32`, which no real plan can reach.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the stack keep strengths falling from bottom to top? Yes, by popping every top `≤ x` before pushing `x`.
- Is the pop paid with `min(below, x)`, and with `x` when nothing is below? Yes.
- Is the final loop paying `top × below` until one team is left? Yes.
- Is the total 64-bit, and the product too? Yes.
- Does `n = 1` give 0? Yes: no pop and no final pay.

A few notes on the languages:

- **C++**: a `vector<long long>` as the stack; `long long` for the product.
- **Java**: a `long[]` stack with a `top` index.
- **Python**: a list; integers never overflow.
- **C**: a `long long` array.
- **JavaScript**: each product is at most `10^12`, exact as a number, but the total can reach `10^17`, so it is a `BigInt`.

[[code-tabs]]

The code is a monotonic stack with a price on every pop. The proof is what makes those prices the cheapest plan.

## Testing / Reflection

Let's watch the code on the first sample: teams pushed while strengths fall, weak teams popped with their weaker neighbour's price, and the last teams paid at the end.

[[visual:kabaddi-merge-dry-run]]

### What is the time complexity?

Every team is pushed once and popped at most once. Each push and each pop is O(1). So the **time complexity** is O(n): `100000` pushes and pops, against `5 · 10^9` steps for the literal greedy and `10^15` for the DP.

### What is the space complexity?

O(n) for the stack: with falling strengths, nothing is popped until the end, so all `n` teams wait on the stack at once.

### The DP on the second sample, as a check

The brute force is worth one hand run. For `9 3 6`:

```text
best[0][1] = 9 * 3 = 27          (9 with 3)
best[1][2] = 3 * 6 = 18          (3 with 6)
best[0][2] = min( best[0][0] + best[1][2] + 9 * 6,     split after 9
                  best[0][1] + best[2][2] + 9 * 6 )    split after 3
           = min(0 + 18 + 54, 27 + 0 + 54) = 72
```

The DP tries both last matches and keeps 72, the same as the stack. On small random rows, the two agree every time; we checked hundreds of them before writing this editorial.

### Why a local minimum, and not only the global minimum

The literal greedy removes the **weakest** team, the global minimum. The stack removes **local** minima in a different order. Step 3 is the reason this is allowed: its proof only used that `m` is not stronger than its two neighbours. So any local minimum can be removed first, and the order of removals does not change the total. This freedom is exactly what lets the stack work left to right, instead of searching for the weakest team each time.

It also gives a quick way to check the stack by hand. At any pop, look at the current row (the stack plus the teams not read yet). The popped team must be not stronger than the team below it on the stack and not stronger than the new team. If you ever pop a team that is stronger than one of those two, the stack order is broken, and the price may be too high. In the code this cannot happen, because the `while` condition and the falling stack guarantee both comparisons, but writing the check once on paper makes the proof concrete.

### Reading the code once more

When the stack is empty after a pop, the popped team was at the left end of the current row, so its only neighbour is `x`. That is the `if st else x` branch. Forgetting it reads below the bottom of the stack.

In the final loop, the stack falls from bottom to top. Its top has no right neighbour, so its weaker neighbour is simply the one below. Every team except the bottom one is paid once there. The bottom team, the strongest of all (or one of them), is never paid as "the weaker side"; it only appears as the strongest team of an alliance, which the other prizes already counted.

### Why the slow idea is really slow

The literal greedy does `n - 1` rounds. In each, it scans the remaining teams for the weakest (`n - r` steps) and erases it from a vector (moving up to `n - r` values). For `n = 100000` that is about `n^2 / 2 = 5 · 10^9` steps of each kind. Our C++ version needs about 15 seconds on rising and on random rows. The stack needs `200000` small steps.

### The plan as a tree

Every plan is a binary tree: the leaves are the teams in row order, and each inner node is a match that joins its two children. The prize of a node is the product of the strongest leaf on its left and the strongest leaf on its right. For the first sample, the stack's plan is:

```text
              (30)
             /    \
            6     (20)
                 /    \
              (8)      5
             /   \
            2     4
```

Read from the bottom: `2` and `4` meet first (prize 8), their alliance has strongest team 4, which meets `5` (prize 20), and that alliance, with strongest team 5, meets `6` (prize 30). The interval DP searches over all such trees; the stack builds the cheapest one directly, one local minimum at a time.

### Counting the prizes per team

Another way to read the answer: every match has a **weaker side**, whose strongest team is not stronger than the other side's. Charge the prize to the strongest team of the weaker side. In the stack's plan, each team except the overall strongest is charged exactly once, at its pop, and the charge is its strength times its weaker neighbour at that moment. So the answer is a sum of `n - 1` products. A plan that charges some team twice, or charges a team with its stronger neighbour, can only be more expensive.

### Ties, step by step

Take `a = 7 7 7 7`. With `<=` the stack pops equal teams at once:

```text
x = 7: push                         st = 7
x = 7: pop 7 (left end), pay 49     st = 7    total 49
x = 7: pop 7 (left end), pay 49     st = 7    total 98
x = 7: pop 7 (left end), pay 49     st = 7    total 147
```

The answer is `3 · 49 = 147`, which is `(n - 1) · v^2`, as it must be: every match is between two alliances of strength 7. With `<` instead of `<=`, the stack would push all four 7s and pay `49` three times in the end loop. The total is the same; only the moment of paying changes.

### Interesting observations

- The strongest team is never paid as the weaker side. Every other team is paid **exactly once** as the weaker side, times its weaker neighbour at the moment it is removed. So the answer is a sum of `n - 1` products, one per team except the strongest.
- For rising or falling rows the answer is the sum of products of neighbours, `Σ a[i] · a[i+1]`, because each team's weaker neighbour is always the next one in the direction of the smaller values.
- If all strengths are equal to `v`, the answer is `(n - 1) · v^2`.
- Adding a team weaker than both ends of the row, at either end, adds exactly its strength times the end team: it is a local minimum with one neighbour, so the stack pays for it at once and nothing else changes.
- The problem is the same as building a tree over the row where each inner node costs the product of the largest leaves of its two subtrees. The stack builds the cheapest such tree without drawing it.

### Quick checks on any answer

- The answer is at least `(n - 1) · min(a)^2`, because each of the `n - 1` matches pays at least the weakest strength squared.
- The answer is at most the left-to-right plan.
- For equal strengths it is `(n - 1) · v^2`; for rising rows it is `Σ a[i] · a[i+1]`.
- The answer never changes if you reverse the row, because a plan for the row read backwards is the same tree drawn in a mirror.
- Compare with the interval DP for `n ≤ 20`.

### How our anti tests are built

- **Rising strengths, `n = 100000`**: every team is popped at once by the next one; the literal greedy scans the whole row each time to find the weakest at the front.
- **Falling strengths**: nothing is popped until the end; the literal greedy finds the weakest at the back each time.
- **Random and near-`10^6` strengths**: the largest totals, against `int`, and long scans for the slow idea.
- **Zigzags and peaks**: many local minima with very different neighbours, against "the stronger neighbour".

### How to test your own code

Write the interval DP (ten lines) and compare on thousands of random rows of length 1 to 12 with strengths from 1 to 9, so that ties are common. Then run a rising and a falling row of `100000` teams for speed and a row of `10^6`s for overflow.

### Common mistakes

Most of these come from trusting a plan without a proof.

- Joining from left to right.
- Using the stronger neighbour.
- Forgetting the case of an empty stack after a pop.
- Forgetting the final loop over the remaining stack.
- `int` products or totals.
- Removing the weakest team with a scan: right, but `O(n^2)`.
- Popping only on `<` and then handling equal teams in a special, wrong way.
- Paying the popped team with the team below it only, forgetting that the new team `x` may be the weaker neighbour.

### Edge cases our tests check

One team, two teams, two of the strongest teams (one prize of `10^12`), a weak team between two strong ones, three weakest teams, rising and falling rows, all equal, a valley, zigzags, weak teams at both ends, equal neighbours around a weak team, rows with a few peaks, and totals near `10^17`.

### Where this shows up for real

Building a merge tree with costs that depend on the biggest part shows up in tournament scheduling, in merging sorted files where the cost is set by the largest file in each group, and in compilers that combine expressions. The general lesson is the shape of the proof: find an item whose best move is forced (here, a local minimum joins its weaker neighbour), show by exchange that doing it first loses nothing, and then look for a data structure that finds such items fast.

In the district itself, the panchayat secretary can run the plan with a register and no maths. He reads the teams village by village and keeps a list of "still waiting" teams, strongest at the top of the page. When a new village's team is at least as strong as the last waiting team, that waiting team plays now, against the weaker of its two neighbours, and is crossed out. At the end of the canal, the waiting teams play from the bottom of the page upward. Each team is written once and crossed out once, so the register never needs a second page of work.

### Interview follow-ups

- "Print the plan." Record each pop as "team `mid` joins its left or right neighbour". The pops, in order, are a valid plan.
- "The prize is the **sum** of the two strongest teams, not the product." The same local-minimum argument works with `m + min(neighbours)`, so the same stack works.
- "Join only into groups of three at a time." The local argument breaks; an interval DP is the safe tool.
- "The teams stand in a circle." Then the strongest team can be placed at the end of a row starting right after it, and the row method works on that row.
- "Two teams join only if their strengths differ by at most `d`." Now some local minima cannot join their weaker neighbour, the exchange argument no longer applies, and a plan may not even exist. Check small cases with a search first.
- "Many questions on stretches `l..r` of the row." Each stretch can be answered with its own stack in `O(r - l)`. Faster answers need much more machinery.

**Reflection: a merge problem that looks like an interval DP can hide a greedy. Find the item whose cheapest move is forced, prove by exchange that making that move first is safe, and a monotonic stack makes all those moves in one pass.**
