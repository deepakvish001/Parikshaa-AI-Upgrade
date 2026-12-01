## Problem

**There are `t` lines of flags. A line is a string `s` of `n` lowercase letters, 1 letter per flag colour. Repaint as few flags as possible, using any of the 26 colours, so that no 2 neighbouring flags have the same colour. The first and last flags are not neighbours. Print the fewest repaints for each line.**

```
Input:
3
6
aabbbc
4
xyzw
7
mmmmmmn

Output:
2
0
3
```

In `aabbbc` the 2 `a` flags clash, and the 3 `b` flags clash. Repainting the 2nd `a` and the middle `b` fixes everything, for example `axbybc`: 2 repaints. `xyzw` has no clash: 0. In `mmmmmmn` the 6 `m` flags need every 2nd flag repainted, for example `mxmxmxn`: 3 repaints.

## Understand The Problem

The story: for Ganesh Chaturthi, Sameer hangs paper flags across his chawl lane in Mumbai. 2 neighbouring flags of the same colour look like 1 long flag. He may repaint flags. Without the story: in a string, change the fewest characters so that no 2 adjacent characters are equal. The string is a straight line, not a circle, and there are 26 letters to choose from.

There are no topic tags in this chapter. Read the statement for the clue.

**The clue in the statement.** 3 parts of the statement decide the method.

- **"No 2 neighbouring flags".** Only pairs of flags next to each other matter. A flag far away cannot clash with flag `i`. Whenever only neighbours matter, 1 walk from left to right, looking at each flag and the flag just before it, is usually enough.
- **"Any of the 26 colours".** A repainted flag has at most 2 neighbours, so at most 2 colours are forbidden for it. With 26 colours, there is always a free colour. This means we never have to think about which colour to use, only about which flags to repaint.
- **"The first and the last flag are not neighbours".** The line is straight. Flag 0 has only a right neighbour, and flag `n - 1` has only a left neighbour. This sentence is exactly where the edge trap of this problem lives.

> **Note:** A line that is "not a circle" changes the answer. In a circle, the first and the last flag would also clash. Read the sentence about the ends twice; it decides what flag 0 is compared with.

The size limits: `n` up to `2 · 10^5` and the sum of `n` up to `2 · 10^5`. So we want about O(`n`) per test. Any O(`n^2`) idea is too slow for a single long line.

The shape of the solution:

```
read t -> for each test: read n and s -> walk i = 1 .. n-1, repaint when s[i] == s[i-1] -> print the count
```

## Coming Up With The Solution

**First idea: look at runs.** A run is a block of equal flags next to each other. `aabbbc` has the runs `aa`, `bbb` and `c`. Flags in different runs never clash: where 1 run ends and the next begins, the colours differ by definition. So we can fix each run on its own and add up the costs.

**Example 1:** a run of 2, `aa`.

**Why this example?** It is the smallest clash. 1 of the 2 flags must change, and changing either 1 is enough: 1 repaint.

**Example 2:** a run of 3, `bbb`.

**Why this example?** It shows that we count flags, not clashing pairs. There are 2 clashing pairs: (1st, 2nd) and (2nd, 3rd). But both pairs share the middle flag. Repaint only the middle flag, `byb`, and both clashes are gone. 1 repaint, not 2.

**Example 3:** a run of 6, `mmmmmm`.

**Why this example?** It is a long, even run. Repaint the 2nd, 4th and 6th flag: `mxmxmx`. That is 3 repaints. Can we do it with 2? Look at the pairs (1st, 2nd), (3rd, 4th) and (5th, 6th). They share no flag. Each pair has 2 equal flags, so each pair needs at least 1 repaint of its own. 3 pairs, so at least 3 repaints.

**Example 4:** a run of 5, `ttttt`.

**Why this example?** It is odd. The disjoint pairs are (1st, 2nd) and (3rd, 4th), and the 5th flag is left over: at least 2 repaints. Repainting the 2nd and 4th flag, `txtxt`, works. So 2.

Collect it in a table:

| Run length `L` | Disjoint clashing pairs | Fewest repaints |
|---|---|---|
| 1 | 0 | 0 |
| 2 | 1 | 1 |
| 3 | 1 | 1 |
| 4 | 2 | 2 |
| 5 | 2 | 2 |
| 6 | 3 | 3 |

**The rule:** a run of length `L` needs `L div 2` repaints, and the answer is the sum of `L div 2` over all runs.

**Proof, in 2 halves.**

- *Lower bound.* Inside a run of length `L`, take the pairs (1st, 2nd), (3rd, 4th), and so on. There are `L div 2` of them, they share no flag, and each has 2 equal neighbours. A pair is only fixed if at least 1 of its 2 flags is repainted, and 1 repaint can fix only the pair that contains that flag among these disjoint pairs. So at least `L div 2` repaints are needed in this run, and runs do not share flags.
- *Construction.* Repaint the 2nd, 4th, 6th, ... flag of every run. Each repainted flag gets a colour unlike its left and its right neighbour; with 26 colours there is always 1. Now no 2 neighbours match: inside a run, kept flags are never next to each other, and at a run border the colours were already different.

So the minimum is exactly the sum of `L div 2`.

**The same thing as 1 simple walk.** We do not even need to find the runs. Walk `i` from 1 to `n - 1`. If `s[i]` equals `s[i - 1]`, repaint `s[i]` and count it. Inside a run this repaints the 2nd flag, then the 3rd flag no longer matches the repainted 2nd, then the 4th matches the 3rd and is repainted, and so on: exactly every 2nd flag, `L div 2` per run. In code we write `*` for "a colour unlike both neighbours". `*` is not a letter, so it never equals a real flag, which is all the walk needs to know.

Walk `aabbbc` by hand: `i = 1`: `a` equals `a`, repaint, count 1, the line is now `a*bbbc`. `i = 2`: `b` against `*`, fine. `i = 3`: `b` equals `b`, repaint, count 2: `a*b*bc`. `i = 4`: `b` against `*`, fine. `i = 5`: `c` against `b`, fine. Answer 2.

**A tempting wrong turn: count the clashing pairs.** "Every pair of equal neighbours is a problem, so the answer is the number of such pairs." For `aabbbc` that gives 1 + 2 = 3. **But this gives the wrong answer!** The middle `b` belongs to 2 pairs, and 1 repaint of it fixes both. The pair count is only an upper bound. Example 2 is the smallest case where it breaks.

**A second wrong turn: forgetting the last run.** If you code the run formula directly, you keep a counter `run` and add `run div 2` whenever the colour changes. That is correct for every run except the last one: after the last run nothing different comes, so its cost is never added. `mmmmmmn` hides the bug, because its last run is the single `n`, worth 0. `abb` shows it: the run `bb` is last, and the program prints 0 instead of 1. The fix is to add `run div 2` once more after the loop. The greedy walk has no such step to forget, which is 1 reason we prefer it. The same goes for a related slip in the walk itself: comparing `s[i]` with the *original* left flag instead of the repainted 1. Then every flag of a run matches its left neighbour, and the walk counts all pairs again, the first wrong turn in disguise.

**Where does the walk start?** At `i = 1`, not `i = 0`. Flag 0 has no left neighbour, so there is nothing to compare it with. This looks like a tiny detail, and in this problem it is the whole trap. Here is why.

In Python, `s[i - 1]` for `i = 0` is `s[-1]`, and a negative index counts from the end: `s[-1]` is the **last** flag. So a loop `for i in range(n)` silently compares flag 0 with flag `n - 1`, as if the line were a circle. Python gives no error. On a line like `aba` the first and last flags are both `a`, the loop repaints flag 0, and it prints 1. The correct answer is 0, because the first and last flags are not neighbours. On a line of 1 flag, `s[-1]` is the flag itself, so the line "clashes with itself" and the loop prints 1 instead of 0.

In C++ and Java the same mistake reads `s[-1]`. In Java that throws an `ArrayIndexOutOfBoundsException` or a `StringIndexOutOfBoundsException`, which at least shows up on the very first test. In C++ it is undefined behaviour: `s[-1]` reads whatever byte lies before the string, and the program may print a random answer, crash or seem to work. Only Python turns the bug into a quiet wrong answer that passes the samples.

> **Note:** Every loop that looks at `s[i - 1]` must start at `i = 1`, and every loop that looks at `s[i + 1]` must stop at `i = n - 2`. Before submitting, run the program on `n = 1`. It is the test where both ends of the line are the same flag.

### Brute force

Try every set of flags to repaint, from the smallest sets up. A set works if no 2 neighbouring flags are both kept and equal; the repainted flags can always get a free colour. The first size that works is the answer.

```
for k = 0 .. n:
    for each set C of k flags:
        if no i has: i-1 and i both outside C, and s[i] == s[i-1]:
            print k, stop
```

This tries up to `2^n` sets, each checked in O(`n`). It is clearly correct, because it tries everything, and it is fine for `n ≤ 12`. For `n = 2 · 10^5` it is impossible. Our `brute.py` uses it on short lines and, on long lines, a small dynamic programme over "was the previous flag kept or repainted?", which also does not rely on the greedy walk.

### Optimal

The walk from `i = 1`:

```
changes = 0
for i = 1 .. n-1:
    if s[i] == s[i-1]:
        s[i] = '*'
        changes = changes + 1
print changes
```

1 pass, O(`n`) per test, O(sum of `n`) in total.

**C++.** Read `n` and the string with `cin >> n >> s;`. `s[i] = '*'` changes the local copy, which is fine. The count fits in `int`: at most `10^5`. Build the output in 1 `string`. Start the loop at `int i = 1`.

**Java.** `String` cannot be changed, so take `char[] s = line.toCharArray()`. Read with `BufferedReader`, 1 line for `n` and 1 line for the string. A loop from `i = 0` here would throw on `s[-1]`, so Java at least tells you at once.

**Python.** Turn the string into a list, `s = list(...)`, because strings cannot be changed. Remember that `s[-1]` is legal and means the last element, so a wrong start index never crashes.

**JavaScript.** `split("")` gives an array of characters. `s[-1]` in JavaScript is `undefined`, so a loop from 0 would compare with `undefined` and not count anything at `i = 0`; correct by luck, not by design. Start at 1 anyway.

## Writing The Solution

Before typing, check:

- Does the loop start at `i = 1`?
- Does the comparison use the updated `s[i - 1]`, so that a repainted flag no longer matches?
- Does a line of 1 flag print 0?
- Is the count reset to 0 for every test?
- Is there exactly 1 line per test?

[[code-tabs]]

All 5 versions walk from flag 1 to the end of the line. When a flag equals the flag on its left, they replace it with `*` and add 1 to the count. Each test prints its count on 1 line, and the output is printed once.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:repaint-dry-run]]

In `aabbbc` the walk repaints flag 1 and flag 3: 2 repaints. In `xyzw` nothing matches: 0. In `mmmmmmn` it repaints flags 1, 3 and 5, and flag 6, the `n`, is different: 3 repaints. In every frame `i` starts from 1; flag 0 is never compared.

The edge cases by hand:

- `n = 1`: no pair at all, answer 0. The wrong loop that starts at 0 prints 1.
- First and last flags equal, like `aba`: 0, because they are not neighbours.
- A run of 3, `aaa`: 1, not 2.
- A run at the end of the line, like `abb`: 1. A version that adds a run's cost only when a different colour comes after it never adds this run.
- All flags equal, `n = 2 · 10^5`: `10^5` repaints.
- No equal neighbours at all: 0.

Then a stress test against the brute force:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests use only the letters `a`, `b` and `c` and lines of up to 10 flags, so runs and lines with equal ends are common. Our walk matched the brute force on every seed. The version that starts at `i = 0` failed 21 of our 34 tests, and passed all samples, because no sample line has 1 flag or starts and ends with the same colour.

**Time complexity:** O(`n`) per test, O(sum of `n`) in total.

**Space complexity:** O(`n`) for the copy of the line.

Interesting observations:

- **Disjoint pairs give the lower bound.** "Each of these pairs needs its own repaint" is a standard way to prove a minimum.
- **26 colours make the colour choice free.** With only 2 colours the problem would be different: the whole line would be forced into `abab...` or `baba...`.
- **The greedy walk equals the run formula.** Repainting whenever a flag matches its left neighbour repaints every 2nd flag of each run.

Common mistakes:

- Counting clashing pairs instead of repaints.
- Comparing with the original `s[i - 1]` instead of the repainted one, which counts every pair again.
- Losing the last run in a run-length version.
- Treating the line as a circle.
- Starting the loop at `i = 0`.

**The trap this problem trains: the edge at index 0 and `n = 1`.** A loop over neighbours must start where a neighbour exists. Starting at `i = 0` reads `s[-1]`. In Python that is the last flag, so the line quietly becomes a circle: `aba` prints 1 and a single flag `z` prints 1, where both answers are 0. The samples never show it, because none of them has 1 flag or equal ends. Before every submit, check the first and the last index of each loop, and run the program on `n = 1` and on a line whose first and last characters are equal.

Related problems: `vowel-run-tally` in this chapter, which also walks over runs, and `alternating-string-make` from the archetypes chapter, which builds a line with no equal neighbours from scratch.

Interview follow-ups:

- **What if the line is a circle, so the first and last flags are neighbours?** Rotate the string so that it starts at a run border; then the run that wrapped around the end is 1 run again, and the same sum of `L div 2` works. If every flag has the same colour, there is no run border; then the answer is `(n + 1) div 2` for `n ≥ 2`, because the last flag of an odd circle also touches the first.
- **What if there are only 2 colours?** Then the line must become `abab...` or `baba...`. Count the mismatches against both patterns and take the smaller.
- **What if Sameer must also print 1 repainted line?** Use the same walk, but pick a real letter: the first of `a`, `b`, `c` that differs from `s[i - 1]` and from `s[i + 1]` (if it exists).
- **What if repainting flag `i` costs `c_i` rupees?** Inside a run, a cheap set of flags must still break every clash; that becomes a small dynamic programme over the run, like the 1 in our `brute.py`.

**Revision card:** answer = sum of `L div 2` over the runs of equal flags. Disjoint pairs prove the lower bound; repainting every 2nd flag with a free colour reaches it. Walk from `i = 1`, repaint when `s[i] == s[i - 1]`. `n = 1` prints 0, and the first and last flags are not neighbours.

**Every loop that looks left must start at `i = 1`: test `n = 1` and equal ends before you submit.**
