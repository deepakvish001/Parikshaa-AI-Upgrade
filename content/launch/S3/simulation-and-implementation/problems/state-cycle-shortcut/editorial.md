## Problem

**Every night the halwai takes 1 laddoo from every tray, puts them all on 1 new tray, and throws away the empty trays. Print the tray sizes after `k` nights, from biggest to smallest, where `k` can be 10^18.**

```
Input:
3
2 0
1 3
1 10
4
3 1000000000000000000
1 2 3

Output:
3 1
3 1
3 2 1
```

In the first test case no night passes, so we only sort the trays: `3 1`. In the second, 1 tray of 4 laddoos becomes `3 1`, then `2 2`, then `2 1 1`, then `3 1` again, and from there the same 3 states repeat. After 10 nights the trays are `3 1`. In the third, the trays `3 2 1` become `2 1` plus a new tray of 3, which is `3 2 1` again. They never change, so the answer after 10^18 nights is `3 2 1`.

This is the classic "simulate a very long time" problem. Each night is easy to simulate. The trouble is the number of nights. The way out is to notice that the trays must repeat, find where the repetition starts, and jump. The trap is that the repetition usually does not start at night 0.

## Understand The Problem

Let's not jump to code. First let's write the statement as a checklist. A night is 4 steps, in this exact order:

1. Count the trays. Call the count `c`.
2. Take 1 laddoo from every tray.
3. Throw away every tray that is now empty.
4. Put the `c` taken laddoos together on 1 new tray.

And the output rule:

5. Print the sizes after `k` nights, from biggest to smallest. Night 0 means "before any night", so for `k = 0` we print the input trays, sorted.

> **Note:** The order of steps 1 and 3 matters. The new tray gets 1 laddoo from **every** tray, including the trays that become empty in the same night. If you count the trays after throwing the empty ones away, laddoos disappear. A checklist written before coding catches this.

The total number of laddoos never changes. Step 2 takes `c` laddoos, step 4 puts `c` laddoos back. Throwing away an empty tray removes no laddoo.

### Questions about the input

- How many test cases? **From 1 to 100.** Each is solved on its own.
- How many laddoos? **At most 3000 in 1 test case, and at most 30000 over all test cases.** So each test case is small, and we can afford work that depends on the number of laddoos.
- How big is `k`? **From 0 to 10^18.** It needs `long long` in C++ and `long` in Java. Simulating 10^18 nights is impossible.
- Are the trays given in order? **No.** The input order is any order. Only the multiset of sizes matters for the process.

### Questions about the output

- What exactly do we print? **1 line per test case**, the sizes of the trays after `k` nights, from biggest to smallest, separated by spaces.
- Is it unique? **Yes.** The process is fully fixed by the rules, and printing the sizes in sorted order removes any freedom of order.

### The state

What do we need to know to simulate 1 night? Only the sizes of the trays. The order of trays does not change what happens: every tray loses 1 laddoo, whatever its position. So the state is the **multiset** of sizes.

To store a multiset so that equal multisets look equal, we keep the sizes **sorted from biggest to smallest**. Then `2 2 1` is always `2 2 1`, never `1 2 2` or `2 1 2`. This matters a lot, because we will soon look up states in a map. Two states that are the same multiset must be the same key.

## Coming Up With The Solution

Let's work some small cases by hand.

**Example 1:** 1 tray of 5 laddoos.

| night | trays | how |
|---|---|---|
| 0 | `5` | start |
| 1 | `4 1` | `5` loses 1, new tray of 1 |
| 2 | `3 2` | `4 1` becomes `3`, the 1 is thrown away, new tray of 2 |
| 3 | `2 2 1` | `3 2` becomes `2 1`, new tray of 2 |
| 4 | `3 1 1` | `2 2 1` becomes `1 1`, new tray of 3 |
| 5 | `3 2` | `3 1 1` becomes `2`, new tray of 3 |

Night 5 is the same as night 2. From night 2 on, the trays go `3 2`, `2 2 1`, `3 1 1`, `3 2`, ... forever, a cycle of length 3. Nights 0 and 1 never come back.

**Why this example?** It shows the shape of every such process. There is a **tail**, nights 0 and 1, that is visited once. Then there is a **cycle**, nights 2, 3 and 4, that repeats forever. The cycle does not start at night 0.

**Example 2:** the trays `3 2 1`.

The count is 3. Taking 1 from each gives `2 1 0`, the empty tray goes, and the new tray of 3 comes in: `3 2 1`. Nothing changed. The cycle has length 1 and starts at night 0.

**Why this example?** A state that maps to itself is a cycle of length 1. Every `k` gives the same answer. Here there is no tail at all, so even a solution that wrongly assumes "the cycle starts at night 0" gets it right. Tests must not be only of this kind.

**Example 3:** 1 tray of 7 laddoos and `k = 10^18`.

The nights go `7`, `6 1`, `5 2`, `4 2 1`, `3 3 1`, `3 2 2`, `3 2 1 1`, and then night 7 is `4 2 1` again, which was night 3. So the tail has 3 nights, `μ = 3`, and the cycle has 4 nights, `λ = 4`.

Night 10^18 is in the cycle. It is `10^18 - 3` nights after night 3, and `10^18 - 3 = 999999999999999997` leaves a remainder of 1 when divided by 4. So night 10^18 is the same as night `3 + 1 = 4`, which is `3 3 1`.

**Why this example?** It has a real tail and a real cycle, and a huge `k`. It is the case that separates a correct jump from a wrong one, as we will see.

**Example 4:** the trays `2 1` and `k = 1`.

The count is 2. Taking 1 from each gives `1 0`. The empty tray goes, and the new tray gets 2 laddoos: `2 1`. A fixed point again.

**Why this example?** A tray of 1 becomes empty in the same night. If we counted the trays after throwing the empty one away, the new tray would get 1 laddoo, and we would print `1 1`: 1 laddoo would vanish.

What do we notice?

- **The total stays the same, so there are only finitely many states.** With `N` laddoos, a state is a way to split `N` into tray sizes.
- **The next state depends only on the current state.** So once any state repeats, everything after it repeats too.
- **So the walk is a tail and then a cycle.** It looks like the letter ρ: a stick, then a loop.

### Why there must be a cycle

Let's make the third observation exact, because the whole method rests on it.

With `N` laddoos, every state is a list of positive sizes that add up to `N`, sorted from biggest to smallest. There are only finitely many such lists. Call their number `P`. Now look at the nights 0, 1, 2, ..., `P`. That is `P + 1` nights, but only `P` possible states, so 2 of these nights have the same state. This is the pigeonhole principle.

Let night `μ` be the first night whose state shows up again later, and let night `μ + λ` be the first night where it shows up again. The rule for the next night uses only the current trays. So night `μ + 1` and night `μ + λ + 1` start from the same trays and end with the same trays. The same holds for `μ + 2` and `μ + λ + 2`, and so on forever. So from night `μ` on, the states repeat with period `λ`.

And nights `0` to `μ - 1`? None of them can come back. If night `i < μ` came back, its state would repeat, and night `i` would be an earlier repeated night than `μ`. So the tail is visited exactly once.

### Corner cases from the statement

Before writing any code, let's list the cases where a careless loop could break:

- **`k = 0`.** No night passes. The answer is the input trays, sorted. The input is not sorted, so printing it as given is wrong.
- **`k` inside the tail.** Then night `k` is stored before any repeat is found, and we must stop there and answer it directly.
- **`k = μ` or `k = L`.** Both land on the first state of the cycle. These are the classic off-by-one spots of the jump.
- **A fixed point,** like `3 2 1` or `4 3 2 1`, where `λ = 1`. Then every night after `μ` has the same trays.
- **Only trays of 1 laddoo.** All of them become empty in the first night, and the new tray holds all `N` laddoos.
- **1 laddoo in all.** The state `1` maps to `1` forever.

### Brute force

Do exactly what the statement says, `k` times:

```
trays = input
repeat k times:
    c = number of trays
    trays = [t - 1 for t in trays if t > 1] + [c]
print trays sorted from biggest to smallest
```

Why is it correct? Each loop is 1 night, steps 1 to 4 in the right order. Removing the trays with `t - 1 = 0` is step 3.

How fast is it? 1 night costs about the number of trays. That is small, but the number of nights is `k`, up to 10^18. Even at 10^9 nights per second, that is about 30 years.

For our checker we keep the simulation but add the simplest possible repeat search: after every night, compare the new trays with every earlier night, one by one. When night `L` equals an earlier night `e`, the period is `L - e`, and we move `k` back by whole periods until it lands on a stored night. This costs about `L^2` comparisons, slow but plainly correct, and fine for small test cases.

### Optimal

The idea is the same as the brute force's repeat search, but with a map instead of a list scan.

We keep 2 things:

- `states`: the list of states, in night order. `states[i]` is the trays after `i` nights.
- `first`: a map from a state to the night it was first seen.

We simulate night by night. Before adding a state, we look it up in `first`.

- If the state is new, we store it: `first[state] = len(states)`, then append it to `states`, and simulate 1 more night.
- If the state was seen before, the walk has closed its loop. Let `L = len(states)`, the night we are at, and `μ = first[state]`, the night where the same state was first seen. Then the cycle starts at night `μ` and has length `λ = L - μ`.

We also stop early if we have already stored night `k`. Then the answer is simply `states[k]`.

**The jump.** Suppose `k ≥ L`. Nights `μ`, `μ + 1`, ..., `L - 1` form the cycle, and night `μ + λ` equals night `μ`. So for any night `n ≥ μ`, night `n` equals night `μ + (n - μ) mod λ`. For `n = k`:

```
idx = μ + (k - μ) mod λ
answer = states[idx]
```

Why is it correct? Night `L` equals night `μ`. Since the next night depends only on the current one, night `L + 1` equals night `μ + 1`, and so on: night `n + λ` equals night `n` for every `n ≥ μ`. Taking away `λ` again and again from `k - μ` until it is less than `λ` is exactly `(k - μ) mod λ`. So night `k` equals night `μ + (k - μ) mod λ`, which is between `μ` and `L - 1`, so it is stored in `states`.

Here is the jump for Example 1, the tray of 5, where `μ = 2`, `λ = 3` and the walk stores nights 0 to 4:

| `k` | `k < 5`? | `idx` | trays |
|---|---|---|---|
| 1 | yes | 1 | `4 1` |
| 4 | yes | 4 | `3 1 1` |
| 5 | no | `2 + 3 mod 3 = 2` | `3 2` |
| 6 | no | `2 + 4 mod 3 = 3` | `2 2 1` |
| 100 | no | `2 + 98 mod 3 = 4` | `3 1 1` |

Night 5 lands on night 2, exactly as the hand simulation found.

Let's run Example 3, 1 tray of 7, with `k = 10^18`:

| night | state | new? |
|---|---|---|
| 0 | `7` | yes, `first = 0` |
| 1 | `6 1` | yes, `first = 1` |
| 2 | `5 2` | yes, `first = 2` |
| 3 | `4 2 1` | yes, `first = 3` |
| 4 | `3 3 1` | yes, `first = 4` |
| 5 | `3 2 2` | yes, `first = 5` |
| 6 | `3 2 1 1` | yes, `first = 6` |
| 7 | `4 2 1` | no: seen at night 3 |

So `L = 7`, `μ = 3`, `λ = 4`, and `idx = 3 + (10^18 - 3) mod 4 = 3 + 1 = 4`. The answer is `states[4] = 3 3 1`.

**How long is the walk before a repeat?** The number of states is the number of ways to split `N` into parts, which is huge for `N = 3000`. But this process does not wander through all of them. The cycle states have about `√(2N)` trays, around 77 for 3000 laddoos, and the walk reaches its cycle quickly. For every start we tried with 3000 laddoos, the first repeat came within about 5700 nights. Each night costs a sort of under 3000 numbers, and usually under 100. So 1 test case costs well under 10^6 simple steps, and all of them together, with at most 30000 laddoos, fit easily in the time limit.

> **Note:** The map key must be the sorted state. If you stored `1 2 2` and later met `2 1 2`, an unsorted key would call them different, the repeat would be found late or never, and the cycle length would be wrong.

### The tempting wrong turn: the cycle starts at night 0

Here is a very natural mistake. We find that night `L` repeats an earlier state, and we think: "so the trays repeat every `L` nights". Then we print `states[k mod L]`.

For Example 3 that means `L = 7`, and 10^18 leaves a remainder of 1 when divided by 7, so it prints night 1, `6 1`.

**But this gives the wrong answer!** The correct answer is `3 3 1`. The state at night 7 is the state of night 3, not of night 0. The period is `λ = 4`, not 7, and it only applies from night 3 on. Nights 0, 1 and 2 are the tail. They happen once and never again.

When is `k mod L` right? Only when `μ = 0`, that is, when the start is itself on the cycle, as in Example 2. So a solution with this bug passes every test whose start state is already on its cycle. It fails as soon as there is a tail. That is why our tests include long tails, such as 1 tray of `N` laddoos, where the tail can be hundreds of nights long.

> **Note:** "The first repeated state" and "the start state" are different things. Store, for every state, the night it was first seen. The cycle starts at `first[repeated state]`, not at 0.

### The other wrong turns

**Wrong turn 2: count the trays after throwing the empty ones away.** This is checklist steps 1 and 3 in the wrong order. In Example 4, `2 1` becomes `1 1` instead of `2 1`, and laddoos vanish. The total is no longer constant, the states drift, and the answers are wrong for almost every test.

**Wrong turn 3: simulate all `k` nights.** Correct, but 10^18 nights is far too many. Even `k = 10^9` with a sort per night is too slow.

**Wrong turn 4: wait until the start state comes back.** Some solutions loop "until the trays equal the input again". With a tail, the start is never seen again, and the loop never ends. Example 1 shows it: night 0, the single tray of 5, never comes back.

**Wrong turn 5: an `int` for `k`.** In C++, `cin >> k` into an `int` fails on 10^18. In Java, `Integer.parseInt` throws on it. `k`, `μ`, `λ` and `idx` should all be 64-bit, at least until after the `mod`.

**Wrong turn 6: forgetting the case `k < L`.** If we always use the formula `μ + (k - μ) mod λ`, then for `k < μ` the value `k - μ` is negative. In C++ and Java the remainder of a negative number is negative or zero, and the index can land before `μ`, or even below 0. Check `k < len(states)` first and answer `states[k]` directly.

### The types in C++ and Java

`k` is up to 10^18, so read it into `long long` (C++) or `long` (Java). `μ` and `λ` are small, at most a few thousand, but `k - μ` is big, so compute `(k - μ) % λ` in 64 bits. The result is less than `λ`, so `idx` is small, and only then do we cast it to `int` to index the list.

In C++, a `map<vector<int>, long long>` works directly as the map from state to night: `vector<int>` has `operator<`. An `unordered_map` would need a hash for `vector<int>`, which you must write yourself.

In Java, an `int[]` cannot be a `HashMap` key: its `equals` compares references, not contents, so 2 equal arrays are 2 different keys. Use `Arrays.toString(state)`, a `List<Integer>`, or, as our reference does, a `String` with 1 `char` per tray. Tray sizes are at most 3000, so each fits in 1 `char`.

## Writing The Solution

The plan is clear. Sanity checks first:

- Does 1 night count the trays **before** throwing the empty ones away?
- Is the state sorted from biggest to smallest before it is stored or looked up?
- Is the night stored in `first` before the state is appended, so that `first[state]` is its index in `states`?
- Does the loop stop when night `k` is stored, or when a state repeats?
- Is the case `k < len(states)` answered directly?
- Is the jump `μ + (k - μ) mod λ`, with `μ = first[repeated state]`, and not `k mod L`?
- Are `k` and the jump arithmetic 64-bit?

[[code-tabs]]

The C++ and Java code match line by line. Both have a helper `nextNight` that does the 4 checklist steps and returns the sorted new state, and a function `after` that walks the nights with the map and then jumps. C++ keys the map with the `vector<int>` itself, and Java with a `String` made from the sizes. Both collect the output in 1 buffer and print it once.

JavaScript keys a `Map` with the sizes joined by commas, and reads `k` with `BigInt(...)`, because 10^18 is past 2^53. The jump is computed in `BigInt` and converted back to a `Number` index, which is small. Python uses a tuple as the dictionary key. C has no built-in map, so it stores the states in 1 growing array and finds them with a small hash table.

## Testing / Reflection

Let's run the Python reference on 1 tray of 4 laddoos with `k = 8`.

[[visual:tray-cycle-dry-run]]

The nights go `4`, `3 1`, `2 2`, `2 1 1`, and then the next state is `3 1` again, first seen at night 1. So `μ = 1` and `λ = 3`. Night 8 is in the cycle: `idx = 1 + (8 - 1) mod 3 = 1 + 1 = 2`, which is `2 2`. The simulation stored only 4 nights, and the jump did the other 4.

**Time complexity:** O(T + total of `L · c · log c`) over all test cases, where `L` is the number of nights before the first repeat (a few thousand at most in our tests) and `c` the number of trays in a state (usually under 100). The answer does not depend on `k` at all, except for 1 `mod`. The literal simulation is O(k · c).

**Space complexity:** O(`L · c`) for the stored states and the map.

Interesting observations:

- **A deterministic process on a finite set of states always ends in a cycle.** That is the pigeonhole principle: there are more nights than states, so some state repeats, and from there everything repeats.
- **The tail matters.** The cycle starts where the repeated state was **first** seen, and that is usually not night 0.
- **The state must be stored in a canonical form.** Sorting turns "the same multiset" into "the same list".
- **A careful checklist is half of a simulation problem.** Counting the trays before throwing the empty ones away is 1 line, and getting it wrong changes every answer.

How we tested it:

- The brute force, with its plain list search for repeats, checked every small test.
- 1 tray of `N` laddoos gives long tails, which catch the "cycle starts at night 0" mistake.
- Starts that are already on their cycle, and fixed points like `4 3 2 1`, check that the jump also works with no tail.
- `k = 0`, `k` inside the tail, `k = μ` exactly, and `k = L` exactly check every branch of the index.
- `N` trays of 1 laddoo, and trays of 1 next to bigger trays, check the order of steps 1 and 3.
- `k = 10^18` and `k` near it with 3000 laddoos per test case check the speed and the 64-bit types.
- Unsorted input checks that the start is sorted before it is stored or printed.

Common mistakes:

- Simulating all `k` nights.
- `states[k mod L]` instead of `states[μ + (k - μ) mod λ]`.
- Waiting for the start state to come back.
- Counting trays after removing the empty ones.
- An unsorted state as the map key, or an `int[]` as a `HashMap` key in Java.
- `int` for `k`, or the formula used for `k < μ`.

Related problems in this chapter: `robot-loop-far-steps` (a walk that repeats with a fixed period from step 0, so the jump is a plain division) and `date-after-days` (the calendar repeats every 146097 days with no tail, so whole 400-year cycles are skipped).

Interview follow-ups:

- **Can we find the cycle without storing every state?** Yes, with 2 pointers, one moving 1 night at a time and one moving 2 nights at a time. They meet inside the cycle, and a second pass finds `μ` and `λ`. This is called Floyd's cycle finding. It uses O(1) states of memory, but simulates about 3 times as many nights.
- **What if there were many questions `k` for the same start?** Walk once, store `states`, `μ` and `λ`, and answer each question with 1 `mod`.
- **What if the rule were not deterministic, for example a random tray was emptied?** Then there is no single next state, and cycle jumping does not apply. You would need probabilities, not simulation.

**Revision card:** a deterministic process with finitely many states is a tail and then a cycle; store each state, in a canonical sorted form, with the night it was first seen; when a state repeats at night `L`, `μ = first[state]` and `λ = L - μ`; answer `states[k]` if `k < L`, else `states[μ + (k - μ) mod λ]`; never `k mod L`, which is right only with no tail; count trays before removing empty ones; `k` is 64-bit.

**Remember where the cycle starts, not just that it exists: the tail is visited once, and only the loop after it repeats.**
