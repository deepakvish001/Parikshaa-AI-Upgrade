## Problem

**For each of `t` contests, given the difficulty of every problem `A`, `B`, `C`, ... and whether you solved it, let `hard` be the largest difficulty you solved. Print the upsolve list: every unsolved problem with difficulty at most `hard`, plus the 2 easiest unsolved problems above `hard` (earlier letter on a tie), all in order of difficulty and then letter, or `none` if the list is empty.**

```
Input:
2
7
800 1200 1000 1500 1500 1900 1700
1010100
3
900 1100 1300
000

Output:
B D G F
A B
```

In contest 1 you solved A (800), C (1000) and E (1500), so `hard = 1500`. B (1200) and D (1500) are unsolved and not harder than E: you had the skill for them, so they are on the list. Above 1500 the unsolved problems are G (1700) and F (1900), exactly 2, so both are added. In difficulty order the list is `B D G F`. In contest 2 you solved nothing, so the list is the 2 easiest problems, A and B.

This is the upsolving habit of the chapter, written as a rule. After a contest, the cheapest rating points are the problems you could already have solved: they usually hide a misread or an edge case. After those, push 1 or 2 steps past your best, no further. The rest of the contest can wait for a later month.

## Understand The Problem

Let's not jump to code. The rule has several parts, and each part has a boundary. Let's read it slowly.

- **`hard` is a difficulty, not a letter.** It is the largest difficulty among the problems you solved. Contests usually grow harder from A on, but not always: the statement says a hard problem can come early. So `hard` is a maximum over the solved problems, wherever they are.
- **Part 1: every unsolved problem with difficulty at most `hard`.** "At most" includes problems exactly as hard as your best. If you solved a 1500, the other unsolved 1500 is within reach.
- **Part 2: the 2 easiest unsolved problems above `hard`.** "Above" is strictly greater. On equal difficulty, the earlier letter is taken first. If only 1 or 0 problems are above `hard`, we take what there is.
- **If you solved nothing,** there is no `hard`. Part 1 is empty, and part 2 is simply the 2 easiest problems of the contest.
- **The output order is difficulty, then letter,** for the whole list. Not letter order, and not "part 1, then part 2" as separate blocks, although we will see these 2 orders agree.
- **An empty list prints `none`.** That happens exactly when every problem is solved.
- **There are `t` contests,** each independent. Nothing carries over from one to the next.

The shape of the solution, before we know it:

```
for each contest: hard = max solved difficulty -> take the unsolved ones <= hard -> take the 2 easiest unsolved ones > hard -> print in (difficulty, letter) order, or "none"
```

> **Note:** A rule with "at most", "above", "the 2 easiest" and "on a tie" has 4 boundaries. Before coding, make 1 tiny example for each: a problem equal to `hard`, exactly 2 above, fewer than 2 above, and a tie for the second place. Our edge tests are exactly these.

### Questions about the input

- How many contests? **From 1 to 4000.**
- How many problems per contest? **From 1 to 26,** so the letters `A` to `Z` are enough.
- How large is a difficulty? **From 800 to 3500.** Not sorted by letter, and equal values are allowed.
- How is "solved" given? **As a string of `n` characters `0` or `1`,** character `i` for letter `i`.
- Can every problem be solved? **Yes,** and then the answer is `none`. Can none be solved? **Yes,** and then `hard` does not exist.

### Questions about the output

- How many lines? **Exactly `t`,** 1 per contest.
- How long can a line be? **Up to 25 letters:** solve 1 problem that is the hardest of all, and every other problem is in part 1.
- Can several outputs be right? **No.** `(difficulty, letter)` is a strict order, because letters are different.

Each answer is a detail of the code: a maximum, a `<=`, a counter that stops at 2, the sort key, a `none` line and a loop over contests.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand.

**Example 1:** the 2 contests above → `B D G F` and `A B`.

**Why this example?** Contest 1 has an unsolved problem exactly as hard as `hard` (D, 1500), exactly 2 problems above it, and those 2 are in reverse letter order (G is easier than F), so the output order is visibly not the letter order. Contest 2 has nothing solved. Every boundary of the rule is used except the tie for the second place, which Example 3 covers.

**Example 2:** a contest with difficulties `1800 1000 1200 1500 1600 1700 2500` and solved `1011000`, then a contest with everything solved → `B E F G` and `none`.

**Why this example?** You solved A (1800), C (1200) and D (1500). The last solved letter is D, but the hardest is A. With `hard = 1800`, B, E and F are all part 1 and only G is above. A program that uses D's 1500 as `hard` would put E and F in part 2 and lose G. The second contest checks `none`.

**Example 3:** difficulties `1000 1400 1400 1400 1200`, solved `10000` → `E B`.

**Why this example?** Above `hard = 1000`, E (1200) is first. For the second place, B, C and D tie at 1400, and the earliest letter, B, wins. The output starts with E, a late letter, because it is easier.

Let's start from index 0 on contest 1 of Example 1 and apply the rule by hand:

- A: 800, solved. `hard = 800`.
- B: 1200, unsolved.
- C: 1000, solved. `hard = 1000`.
- D: 1500, unsolved.
- E: 1500, solved. `hard = 1500`.
- F: 1900, unsolved.
- G: 1700, unsolved.

`hard = 1500`. Unsolved: B 1200, D 1500, F 1900, G 1700. Part 1: B and D (both ≤ 1500). Part 2: above 1500 are F and G; the 2 easiest are G (1700), then F (1900). The list in difficulty order: B (1200), D (1500), G (1700), F (1900).

Observations:

- **`hard` is 1 number, found in 1 pass.** Every later decision is a comparison with it.
- **Only unsolved problems ever appear in the list.** Solved ones matter only through `hard`.
- **Every part 1 problem is easier than or equal to every part 2 problem,** because part 1 is `≤ hard` and part 2 is `> hard`. So "part 1 sorted, then part 2 sorted" is the same as "everything sorted".
- **Part 2 is "the first 2 above `hard`" in sorted order.** So if we walk the unsolved problems in `(difficulty, letter)` order, both parts fall out of 1 walk.

### Brute force

The plain way follows the statement sentence by sentence.

```
for each contest:
    hard = max difficulty over solved problems (none if nothing solved)
    chosen = every unsolved problem with d <= hard            // part 1
    repeat 2 times:                                          // part 2
        best = the unsolved, not chosen problem with d > hard
               and the smallest d (earliest letter on a tie)
        if best exists: add it to chosen
    order chosen by (d, letter) with a selection sort
    print the letters, or "none"
```

This is our `brute.py`, and it is clearly correct, because each line is one sentence of the rule.

How slow is it? Per contest, the 2 scans of part 2 are `2n` steps, and the selection sort of up to `n` letters is up to `n^2` steps. With `n = 26` that is under 750 steps, and over 4000 contests about **2.7 · 10^6 steps**. That is fast. Like many simulation problems, the hard part here is not speed but getting every boundary right, and the brute force is a fine solution. We will still write a cleaner one, because the walk idea is shorter and leaves fewer places for a bug.

### Optimal

Use the observations: sort the unsolved problems once by `(difficulty, letter)`, then walk them in that order with 1 counter.

```
hard = -1
for i in 0..n-1: if solved[i] and d[i] > hard: hard = d[i]
rest = the unsolved problems as pairs (d[i], i), sorted
above = 0
for (di, i) in rest:
    if di <= hard: take i                    // part 1
    else if above < 2: take i; above += 1    // part 2
print the taken letters in the order taken, or "none"
```

Why `hard = -1` when nothing is solved? Every difficulty is at least 800, so no problem is `≤ -1`: part 1 is empty, and the first 2 problems of the walk go to part 2. The "solved nothing" case needs no special branch.

Let's run it on contest 1 of Example 1. `hard` becomes 800, 1000, 1500. The unsolved pairs are `(1200, B)`, `(1500, D)`, `(1900, F)`, `(1700, G)`, and sorted: `(1200, B)`, `(1500, D)`, `(1700, G)`, `(1900, F)`.

- B: 1200 ≤ 1500. Take. List: B.
- D: 1500 ≤ 1500. Take. List: B D.
- G: 1700 > 1500, `above = 0 < 2`. Take, `above = 1`. List: B D G.
- F: 1900 > 1500, `above = 1 < 2`. Take, `above = 2`. List: B D G F.

Contest 2: `hard = -1`. Sorted unsolved: A 900, B 1100, C 1300. A and B go to part 2, then `above = 2` stops C. List: A B.

Example 3: `hard = 1000`. Sorted unsolved: E 1200, B 1400, C 1400, D 1400. E and B are taken, C and D are not. The tie at 1400 is broken by the sort's second key, the letter.

**Why is it correct?** After the first pass, `hard` is the largest solved difficulty, or -1. The walk visits every unsolved problem in `(difficulty, letter)` order. It takes all with difficulty `≤ hard`, which is part 1. Among those above `hard` it takes the first 2 it meets, which, in this order, are the 2 easiest with ties by letter: part 2. And because the walk is in sorted order, the taken problems are already in print order.

Now the tempting wrong turns. Each is a real mistake, and each has its place in a mistake log.

The first wrong turn is `di < hard` instead of `di <= hard`. "Easier than the hardest you solved" sounds right. **But this gives the wrong answer!** In contest 1, D (1500) is then not part 1. The walk treats it as the first problem above `hard`, takes it with `above = 1`, takes G with `above = 2`, and drops F. It prints `B D G` instead of `B D G F`. The list looks almost right, which is what makes this kind of bug survive: 1 letter is missing, only when 2 problems share the hardest difficulty. In the log: **edge case**.

The second wrong turn is to print the chosen letters in letter order, maybe because the problems were read in letter order, or because a sorted list of letters "looks tidy". Contest 1 then prints `B D F G`. The statement asked for difficulty order, and G (1700) is easier than F (1900). In the log: **misread**.

The third wrong turn is to set `hard` to the difficulty of the **last** solved letter, by writing `hard = d[i]` for every solved `i`, without the `d[i] > hard` check. It feels natural because in most contests the last letter you solve is the hardest. Example 2 breaks it: the last solved letter is D (1500), but A (1800) is harder. With `hard = 1500` the program prints `B E F` instead of `B E F G`. In the log: **misread**, because the statement said "largest difficulty", not "latest letter".

> **Note:** With `t` test cases in 1 input, every variable that describes a contest must be set again at the start of each contest: `hard`, `above`, the list. Putting the whole contest into 1 function, called once per contest, makes this automatic: its local variables start fresh every time.

**C++: 1 function per contest, pairs for the sort.**

```cpp
string solveOne(int n, const vector<int>& d, const string& s) {
    int hard = -1;
    for (int i = 0; i < n; i++)
        if (s[i] == '1' && d[i] > hard) hard = d[i];
    vector<pair<int, int>> rest;
    for (int i = 0; i < n; i++)
        if (s[i] == '0') rest.push_back({d[i], i});
    sort(rest.begin(), rest.end());
    string pick;
    int above = 0;
    for (auto& [di, i] : rest) {
        bool take = false;
        if (di <= hard) take = true;
        else if (above < 2) { take = true; above++; }
        if (take) pick += string(pick.empty() ? "" : " ") + char('A' + i);
    }
    return pick.empty() ? "none" : pick;
}
```

`char('A' + i)` turns the position 0, 1, 2, ... into the letter A, B, C, .... The pair `(d[i], i)` sorts by difficulty and then by position, which is the letter order.

**Java: the same, with `int[]` pairs and a comparator.**

```java
static String solveOne(int n, int[] d, String s) {
    int hard = -1;
    for (int i = 0; i < n; i++)
        if (s.charAt(i) == '1' && d[i] > hard) hard = d[i];
    List<int[]> rest = new ArrayList<>();
    for (int i = 0; i < n; i++)
        if (s.charAt(i) == '0') rest.add(new int[] {d[i], i});
    rest.sort((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
    StringBuilder pick = new StringBuilder();
    int above = 0;
    for (int[] p : rest) {
        boolean take = false;
        if (p[0] <= hard) take = true;
        else if (above < 2) { take = true; above++; }
        if (take) pick.append(pick.length() == 0 ? "" : " ").append((char) ('A' + p[1]));
    }
    return pick.length() == 0 ? "none" : pick.toString();
}
```

In Java, `'A' + p[1]` is an `int`, so it must be cast back with `(char)`; without the cast, `append` would add the number 66 instead of the letter B.

## Writing The Solution

Sanity checks before you submit:

- Is `hard` a maximum (`d[i] > hard`), started at -1?
- Is part 1 `<= hard`, so ties with `hard` are included?
- Is part 2 limited to 2 problems, counted only above `hard`?
- Are the unsolved problems sorted by difficulty and then by letter before the walk?
- Is the output in the walk's order, not in letter order?
- Is `none` printed for an empty list, and exactly 1 line per contest?
- Is every contest computed from scratch?

[[code-tabs]]

All 5 programs find `hard` in 1 pass, order the unsolved problems by `(difficulty, letter)`, and walk them once with a counter for part 2. C sorts the at most 26 unsolved letters with an insertion sort; because letters arrive in increasing order and the insertion moves only past strictly larger difficulties, equal difficulties keep their letter order. All of them collect the output and print it at the end.

## Testing / Reflection

Let's run the code on Example 1 and watch `hard` grow and the walk build the list.

[[visual:upsolve-list-dry-run]]

In contest 1, `hard` rises 3 times, to 1500. The walk then takes B and D as missed problems and G and F as the next 2. In contest 2, `hard` stays -1, so the walk's first 2 problems, A and B, are the next 2, and C is left for another day.

**Time complexity:** O(n log n) per contest, at most 26 log 26 here, so about `4000 · 26 · 5 ≈ 5 · 10^5` steps for the largest input. Reading the input dominates.

**Space complexity:** O(n) per contest.

Interesting observations:

- **1 threshold splits the list into 2 parts.** Everything is a comparison with `hard`.
- **A sorted walk does 3 jobs:** it finds part 1, it finds the first 2 of part 2, and it produces the print order.
- **"Hardest" is a maximum, not a position.** The letters of a contest are a hint about difficulty, not a promise.
- **-1 as "no maximum yet"** works because every real difficulty is larger. It removes the special case for "nothing solved".

How we tested it:

- The brute force, applying each sentence of the rule separately, checked every small test.
- Tests where unsolved problems have exactly the difficulty `hard` catch `<` instead of `<=`.
- Tests where the next 2 come in reverse letter order catch printing in letter order.
- Tests where an early letter is the hardest solved problem catch "the last solved letter".
- Tests with nothing solved, everything solved, fewer than 2 above `hard` and ties for the second place check the other boundaries.
- The largest tests have 4000 contests of 26 problems, and the longest line has 25 letters.

Common mistakes, filed by category:

- **Edge case:** `d < hard` for part 1, which moves a problem equal to `hard` into part 2. (Our `wrong-strict-hard.py`.)
- **Misread:** the right problems in letter order. (Our `wrong-letter-order.cpp`.)
- **Misread:** `hard` taken from the last solved letter instead of the largest difficulty. (Our `wrong-last-letter.java`.)
- **Edge case:** taking 2 problems above `hard` even when only 1 exists, and reading past the end of the list.
- Not resetting `above` or the list between contests.

Related problems in this chapter: `practice-window-picks` (the problems to practise between contests, in a rating band), `mistake-category-counts` (what the upsolved mistakes were about), and `review-days-schedule` (when to look at those mistakes again).

Interview follow-ups:

- **What if part 2 should hold `k` problems instead of 2?** Replace the 2 with `k`. The walk does not change.
- **What if each problem also has a time you need to upsolve it, and you have `B` minutes tonight?** Then it becomes a budget question: take the list in order while the sum fits, or, for the most problems, the shortest ones first. That is the idea of `upsolve-time-budget` later in this chapter.
- **What if the contest has 10^5 problems?** Nothing changes: O(n log n) with the same walk. You could also use 2 `nth_element` calls, but sorting is simpler.
- **What if you also want the missed problems marked separately?** Print part 1 and part 2 on 2 lines; the walk already knows which part each problem is in.
- **What if solving a problem late in the contest should count less?** That changes `hard` into a weighted rule, and you would need a statement that says how. The walk stays the same once `hard` is known.

**Revision card:** `hard` = max solved difficulty, or -1; sort unsolved by `(difficulty, letter)`; walk: `d <= hard` → take; else while `above < 2` → take; print in walk order, `none` if empty; reset per contest. O(n log n).

**After every contest, upsolve what you could already reach and 2 steps beyond it; in code, find the 1 threshold first, and let a sorted walk do the rest.**
