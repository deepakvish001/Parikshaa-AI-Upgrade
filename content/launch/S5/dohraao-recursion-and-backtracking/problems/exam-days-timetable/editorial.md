## Problem

**Each of `n` test papers must get one day of a `k`-day week. Every paper has a list of free days, and some pairs of papers clash (they can not share a day). Exactly one timetable works. Print it.**

```text
Input          Output
4 3 4          3 2 1 3
3 1 2 3
1 2
2 1 2
2 1 3
1 2
1 3
2 3
3 4
```

Paper 2 can only be on day 2. Paper 3 clashes with paper 2, so it takes day 1. Paper 1 clashes with both, so day 3 is left for it. Paper 4 clashes with paper 3 only, and day 3 is its only other free day.

## Understand The Problem

Let's not jump to code. This is a revision problem, so it mixes two ideas from the module: backtracking with pruning, and the leap of faith that lets a recursive search undo its own choices. The new part is the **order** in which the search makes its choices. The statement names none of it.

> **Note:** "Exactly one timetable works" is a strong promise. It means we can stop at the first timetable we find, and it tells us the setter built the puzzle with care. Puzzles built to have one answer are often built so that a careless search wanders for a long time before it finds it.

Let's break the statement into its **key parts**:

- There are `n` **papers** and `k` **days** (2 to 4).
- Every paper gets **exactly one** day.
- A paper may only take one of its **free days**.
- Two papers that **clash** may not share a day. Papers that do not clash may share one.
- There is **exactly one** timetable. We print the day of every paper, in paper order.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> planDays(const vector<int>& allowed) {
    // allowed[v] = bitmask of the free days of paper v
    // return the day of every paper
}
```

We don't know the body yet. But we know the input (free days and clashes), the output (one day per paper) and how we store the days: as **bits**, so "remove day `d` from paper `u`" is one operation.

### Questions about the input

- Can a paper have only one free day? **Yes.** Then its day is fixed.
- Can a paper have all `k` days free? **Yes.**
- Can a paper clash with nobody? **Yes.** Then only its free days matter.
- Can two papers clash twice? **No**, every pair is given at most once, and a paper never clashes with itself.
- Is the clash list in any order? **No.** A clash `u v` may be written as `v u`.

### Questions about the numbers

- How many ways are there to give each paper a free day? Up to `k^n`: `4^120` is about `1.8 · 10^72`. No search can try them all.
- How deep is the recursion? One level per paper, so at most `121` frames. That is safe in every language.

### Questions about the output

- One line of `n` days? **Yes**, day of paper 1 first.
- Can there be another correct answer? **No.** The timetable is unique.

> **Note:** A clash is a **two-way** rule. If paper 3 clashes with paper 7, then paper 7 clashes with paper 3. When you read the input, add the clash to both papers' lists. Forgetting this is one of our wrong solutions.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

The natural tool is the backtracking from the chapter on pruning: give papers their days one at a time, and when a clash appears, go back and change an earlier choice. Two questions decide whether it is fast or hopeless:

1. **When** do we notice that a choice is bad?
2. **Which** paper do we decide next?

Let's look at three examples before we answer.

```text
n = 2, k = 2, paper 1 free {1}, paper 2 free {1, 2}, clash 1-2   ->  1 2
```

**Why this example?** It is the smallest case where a clash matters. Paper 1 has no choice, so paper 2 must avoid day 1. A search that ignores clashes prints `1 1`.

```text
n = 4, k = 2, all free {1, 2}, paper 1 free {2}, clashes 1-2, 2-3, 3-4   ->  2 1 2 1
```

**Why this example?** It is a **path** of clashes with two days. Paper 1 is fixed to day 2, and then each paper is forced by the one before it. If we decided paper 4 first and guessed wrong, we would only find out three papers later. It is a small picture of the hard tests.

```text
the second sample: six papers, every paper has two free days   ->  3 3 1 1 2 2
```

**Why this example?** No paper is fixed at the start. Any search must **guess** once. The first guess, paper 1 on day 1, looks fine for three more papers and then leaves paper 4 with no day. It is the smallest test where going back is really needed.

Some observations:

- **Observation 1:** a paper whose free days have all been taken by clashing neighbours can never be placed. As soon as that happens, the current branch is dead, even if that paper's turn is far away.
- **Observation 2:** a paper with only **one** possible day left is not a choice at all. Placing it first costs nothing and may remove days from other papers, which may then also have one day left.
- **Observation 3:** a bad guess is cheap if we find out at once, and terribly expensive if we find out late, because everything decided in between is redone for every combination of the choices in between.

### Brute force

The simplest correct idea: try every mix of free days and keep the one with no clash.

```python
for days in product(*free):
    if all(days[u] != days[v] for u, v in edges):
        print(days)
        break
```

It is correct, and fine for 8 papers. But the number of mixes is the product of all free-list sizes, up to `4^120`.

A smarter first try is **plain backtracking in paper order**: paper 1 takes its first free day that no earlier clashing paper has; then paper 2; and so on; when a paper has no day left, go back to the paper before it and try its next day.

```cpp
bool place(int v) {
    if (v == n) return true;
    for (int d = 1; d <= k; d++) {
        if (!free(v, d) || clashesWithEarlier(v, d)) continue;
        dayOf[v] = d;
        if (place(v + 1)) return true;
        dayOf[v] = 0;
    }
    return false;
}
```

This prunes, and it solves many puzzles. But look at our anti test. It has 30 **chains** of four papers, `a - b - c - f`, where `f` is fixed to day 1 and the other three have days `{1, 2}`. The numbering puts all 30 `a` papers first, then all `b`, then all `c`, and all `f` last. In paper order, every `a` guesses day 1, which is wrong in every chain. Each `b` and `c` then follows its `a` without trouble. Only when the `f` papers are reached does the search discover that chain 1 is broken. It goes back to the most recent choice, which is the `a` of chain 30, and tries again, and again. To fix chain 1 it must first try all `2^29` mixes of the other chains: about `5 · 10^8` attempts, each walking up to 120 papers. **Lesson: plain backtracking is only as good as its order. If the papers that settle everything come last, every wrong guess is paid for at the very end.**

### Optimal

Two changes answer the two questions.

**Change 1: forward checking (when).** For every paper keep `options[v]`, the days still possible: its free days minus the days already taken by clashing papers. When paper `v` gets day `d`, remove `d` from `options[u]` for every clashing paper `u` without a day. If some `options[u]` becomes empty, the choice is dead **now** (Observation 1), not when `u`'s turn comes.

**Change 2: most constrained first (which).** At every step, choose the paper without a day that has the **fewest** options left (on a tie, the smaller number). A paper with one option is placed at once (Observation 2). A paper with zero options is found at once. And when we must guess, we guess where there are the fewest ways to be wrong.

```python
def fill(left):
    if left == 0:
        return True
    v = the unplaced paper with the fewest options (smallest number on a tie)
    for d in options[v], in increasing order:
        day[v] = d
        remove d from options[u] for every unplaced u that clashes with v
        if no options[u] became empty and fill(left - 1):
            return True
        give d back to every u it was removed from
        day[v] = 0
    return False
```

Use the leap of faith to trust it. **Promise:** when the papers with a day so far follow both rules, and `options` holds exactly the days still possible for every unplaced paper, `fill(left)` either completes the timetable and returns `true`, or returns `false` and leaves `day` and `options` exactly as it found them. The base case `left == 0` means every paper has a day: done. Otherwise, the chosen paper `v` must get one of its options in any timetable that extends the current one; the loop tries each of them, keeps `options` correct by removing `d` from the clashing papers, and trusts the inner call. If the inner call fails, the removed days are given back, so the next try starts from the same state. Every possible day of `v` is tried, so if a completion exists, it is found.

The order does not change **which** timetable is found (there is only one); it changes how quickly.

On the chains test, the search starts with the 30 fixed papers `f` (one option each). Each removes day 1 from its `c`, so every `c` has one option; placing a `c` leaves its `b` with one option; and so on. The whole puzzle is solved in `120` placements without a single wrong guess.

#### Hand run from index 0

Let's run the first sample. Papers 1 to 4 have free days `{1, 2, 3}`, `{2}`, `{1, 2}`, `{1, 3}`, and the clashes are `1-2`, `1-3`, `2-3` and `3-4`.

```text
fill(4): options 1:{1,2,3} 2:{2} 3:{1,2} 4:{1,3}
  pick paper 2 (1 option), place day 2
    remove 2 from paper 1 -> {1,3}, from paper 3 -> {1}
  fill(3): pick paper 3 (1 option), place day 1
    remove 1 from paper 1 -> {3}, from paper 4 -> {3}
    fill(2): pick paper 1 (1 option, smaller number than 4), place day 3
      paper 1 clashes with 2 and 3 only, both placed: nothing to remove
      fill(1): pick paper 4 (1 option), place day 3
        fill(0): every paper has a day: true
```

The timetable is `3 2 1 3`. Every pick had exactly one option, so no guess was ever needed. That is typical: most well-made puzzles are solved by placing forced papers and letting their effects spread.

#### Hand run on the second sample

Now the case that needs a guess. Papers 1 to 6 have free days `{1,3}`, `{1,3}`, `{1,3}`, `{1,2}`, `{2,3}`, `{1,2}`, and the clashes are `1-3`, `1-4`, `1-6`, `2-3`, `2-4`, `2-5`, `3-5`, `3-6` and `4-5`.

```text
pick paper 1 (2 options, all papers have 2): place day 1
  paper 3 -> {3}, paper 4 -> {2}, paper 6 -> {2}
  pick paper 3 (1 option): place day 3
    paper 2 -> {1}, paper 5 -> {2}
    pick paper 2 (1 option): place day 1
      paper 4 has no 1, paper 5 has no 1: nothing changes
      pick paper 4 (1 option): place day 2
        paper 5 loses 2 -> {} : dead
      undo paper 4, no other day: return false
    undo paper 2: return false
  undo paper 3: return false
undo paper 1 day 1, give day 1 back to papers 3, 4, 6
place paper 1 on day 3
  paper 3 -> {1}
  pick paper 3: day 1, paper 2 -> {3}, paper 6 -> {2}
  pick paper 2: day 3, paper 5 -> {2}
  pick paper 5: day 2, paper 4 -> {1}
  pick paper 4: day 1
  pick paper 6: day 2
  every paper has a day
```

The timetable is `3 3 1 1 2 2`. The one wrong guess cost four placements and four undos, because forward checking killed it as soon as paper 5 ran out of days. Notice also how the undo gave day 1 back to papers 3, 4 and 6: without that, the second try would start from a broken state.

#### Wrong turns worth seeing

**Wrong turn 1: plain paper order.** Correct, short, and fast on many inputs, so it feels finished. Our chain tests make it try about `2^29` mixes before it can fix the first chain. **Lesson: in a search, order is not a detail. Decide forced things first.**

**Wrong turn 2: never undo.** "Pick the most constrained paper and give it its first option" is a fine **rule of thumb**, and with forward checking it solves the first sample and most random tests with no guesses at all. So it is tempting to drop the backtracking. On the second sample it puts paper 1 on day 1, reaches a paper with no day, and has nowhere to go: it prints a timetable with a `0` in it. **Lesson: a heuristic decides the order of the search; it does not replace the search.**

**Wrong turn 3: a clash stored one way.** Reading `u v` and adding only `v` to `u`'s list looks enough, since "the clash is recorded". But when `v` gets a day before `u`, the forward check runs over `v`'s list, which does not contain `u`. So `u` keeps the day, and later takes it. Two clashing papers share a day. Most of our tests catch it, including the first sample. **Lesson: an undirected rule needs both directions stored.**

**Wrong turn 4: forgetting to give days back.** If the undo step does not put `d` back into the neighbours' options, the second try of a paper starts with fewer options than it should. The search can then miss the only timetable. **Lesson: every change made before a recursive call must be undone after it, in the same frame.**

#### The chain test, drawn small

Here is the chain test with only two chains, eight papers, so we can follow both searches by hand. Papers 1 and 2 are the free ends `a`, papers 3 and 4 the `b`, papers 5 and 6 the `c`, and papers 7 and 8 the fixed `f`:

```text
chain 1:  paper 1 - paper 3 - paper 5 - paper 7 (fixed day 1)
chain 2:  paper 2 - paper 4 - paper 6 - paper 8 (fixed day 1)
papers 1 to 6 are free on {1, 2}
```

The only timetable is `2 2 1 1 2 2 1 1`: each `c` must avoid day 1, so it takes 2; each `b` takes 1; each `a` takes 2.

**Paper order.** Paper 1 tries day 1, paper 2 tries day 1, papers 3 and 4 follow with day 2, papers 5 and 6 with day 1, and paper 7 (fixed day 1) clashes with paper 5. The search goes back: paper 6, paper 5, paper 4, paper 3 have no other choice, so paper 2 switches to day 2, and everything below paper 2 is redone. Paper 7 fails again, because chain 1 is still wrong. Only now does paper 1 switch. With two chains that is a few dozen steps; with 30 chains the same pattern doubles 29 more times.

**Most constrained first.** Papers 7 and 8 have one option each and are placed first. Placing paper 7 removes day 1 from paper 5, so paper 5 has one option; it is placed next and leaves paper 3 with one option; and so on. Eight placements, no undo.

#### What the two searches cost on the real tests

On the anti tests, with 30 chains, the plain order needs about `2^29 ≈ 5.4 · 10^8` repairs of the later chains before it fixes chain 1, and each repair walks dozens of papers: far beyond any time limit. Our C++ version of it does not finish within the limit on the three chain tests, and it also times out on two of the random 120-paper tests, which hide smaller traps of the same kind. The most constrained search places 120 papers with no undo on the chains and on the big random tests. Its busiest test is the twenty copies of the second sample's block: one wrong guess per block, 80 undos in all, still only a few hundred steps.

#### Why most constrained first works so well

Think of the search as a tree. The root is the empty timetable; each level places one paper; each node has as many children as the chosen paper has options. The size of the tree is roughly the **product** of the branching at each level. If we place a paper with one option, that level does not branch at all. If we place a paper with two options, it branches in two. By always choosing the paper with the fewest options, we keep the product as small as we can at every step. Forward checking makes the numbers it looks at **current**: after each placement, the options shrink, and new forced papers appear.

There is a second effect. A paper with zero options is the most constrained of all, so the rule finds dead branches immediately, instead of when that paper's number comes up. This is why the chains are solved with no guess: the fixed papers come first, each makes another paper forced, and the forcing runs down every chain.

> **Note:** The rule does not make the problem easy in every case. Giving days to papers with clashes is the graph colouring problem, and no fast method is known for all inputs. Most constrained first is a heuristic: it is excellent on puzzles like ours, built to have one answer, and the promise in the statement is what lets us rely on it.

#### How we made sure the timetable is unique

The generator draws a hidden timetable first. It only adds clashes between papers that have different days in it, and every paper's free days include its hidden day, so the hidden timetable is always valid. Then it runs the same search, asking for **two** timetables. If a second one exists, it adds a rule that the hidden timetable keeps and the second one breaks: a clash between two papers that share a day in the second timetable but not in the hidden one, or else one free day fewer for a paper where the two differ. It repeats until the search finds only one. The validator runs the same check on every test.

#### How deep, how fast, how much memory?

The recursion is one frame per paper: at most `121` frames. Choosing the paper scans all `n` papers, `O(n)`, and the forward check walks the paper's clash list. On our tests the search makes at most a few hundred placements, so even Python finishes in a few hundredths of a second. The memory is the options, the days and the clash lists: `O(n + m)`, plus the list of changed neighbours kept in each frame.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is every clash added to **both** papers' lists? Yes.
- Is `options[v]` a bitmask that starts as the free days? Yes.
- Does each step choose the unplaced paper with the **fewest** options, the smaller number on a tie? Yes.
- Does placing day `d` remove `d` only from **unplaced** clashing papers, and remember which ones changed? Yes.
- Is a branch stopped as soon as some option set becomes empty? Yes.
- After a failed call, are the removed days given back and the paper's day reset to 0? Yes.

The Python, C++ and Java references keep `left`, `v`, `choices` and `d` in named variables, so the dry run can show each pick, each placement and each undo.

[[code-tabs]]

Notice how short this part is. The real work was in the thinking: when to notice a dead end, and which paper to decide next.

## Testing / Reflection

Let's watch the code on the first sample. Every pick has one option, so the search places paper 2, then paper 3, then papers 1 and 4, and never undoes anything.

[[visual:timetable-dry-run]]

### What is the time complexity?

In the worst case any search for a valid colouring is exponential: up to `k^n` mixes. With forward checking and most constrained first, each placement costs `O(n + deg)`, and on our tests the number of placements is close to `n`. So the time complexity is about `O(n · (n + m))` on these puzzles, against `2^30` and more for paper order on the chain tests.

### What is the space complexity?

`O(n + m)` for the clash lists and options, plus `O(n)` frames, each keeping the list of neighbours it changed (at most `O(m)` in total).

### Interesting observations

- The same search with a different **order** goes from a billion steps to a hundred. Ordering heuristics are among the most powerful tools in backtracking.
- Forward checking turns a far-away failure into an immediate one. It costs a little work per placement and saves whole subtrees.
- The search never needs the papers in number order. It reads them in whatever order the heuristic likes, and only the output is printed in number order, from the `day` array.
- The bitmask makes "remove day `d`" a single `xor`, and "how many options" a single bit count.
- The mini sudoku of the pruning chapter is the same kind of puzzle: each empty cell is a paper, the digits are the days, and the row, column and box rules are the clashes. Choosing the cell with the fewest possible digits is the same heuristic.

### Common mistakes

- Storing each clash in only one paper's list.
- Not giving removed days back after a failed try.
- Dropping the backtracking because the heuristic "usually works".
- Choosing papers in number order, which is correct but can be hopelessly slow.
- Checking clashes only against papers with a smaller number, a habit from paper-order search that breaks once the order changes.

### Edge cases our tests check

One paper; papers with no clashes; a triangle of clashes; a path settled by its last paper; a star whose centre gets the last free day; the second sample's block repeated twenty times (a guess needed in each); 30 chains whose fixed papers come last, with 2, 3 and 4 days; random puzzles with up to 120 papers and 440 clashes; and a week where all four days are used by papers that all clash.

### Interview follow-ups

- "Count all timetables, not just one." Do not stop at the first; add 1 at each full timetable. The same pruning still helps, but the count can be huge.
- "Some papers must be on the same day." Merge such papers into one before the search: they share free days (the intersection) and clashes (the union).
- "Choose the paper with the most clashes on a tie." That is the degree heuristic. It helps on graphs with many ties in option counts.
- "The week is long, say 30 days, and most papers are free on most days." Then most constrained first still works, but forward checking alone may not settle much, and stronger propagation helps: for example, if a day appears in only one paper's options among a group that must all differ, that paper must take it. Sudoku solvers use the same idea.
- "The timetable may not exist; print -1 then." The search already returns `false` at the top when no timetable exists, so print -1 in that case. The uniqueness promise is then no longer needed for correctness, only for speed.
- "Try the day that leaves the neighbours the most options first." That is the least-constraining-value heuristic: it orders the days, while most constrained first orders the papers.

**Reflection: this problem joined two tools of the module. Backtracking with pruning gives the search, the leap of faith keeps its undo honest, and choosing the most constrained paper first, with forward checking, turns a search that could take `2^30` steps into one that walks straight to the only timetable.**
