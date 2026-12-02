## Problem

**For each class of `n` students with roll numbers 1 to `n`, arrange all of them in 1 line so that any 2 students standing side by side have roll numbers that differ by at least 2. Print any such line, or `-1` if there is none.**

```
Input:
3
1
3
6

Output:
1
-1
2 4 6 1 3 5
```

A class of 1 is a line of 1 student with no neighbours, so `1` is a valid line. A class of 3 has no valid line at all, and the editorial proves why. For 6 students, `2 4 6 1 3 5` works: the gaps between neighbours are 2, 2, 5, 2 and 2, all at least 2.

The judge uses a checker. **Any valid line is accepted**, so your line may differ from the sample.

## Understand The Problem

Let's not jump to code. Let's first say exactly what a valid line is.

The line is a list `p[1..n]`, read from left to right. It must pass 3 tests:

- **Everyone is in it once:** `p` is a permutation of `1..n`. Every roll number appears exactly once, and nothing else appears.
- **Neighbours are far apart:** for every `i` from 1 to `n - 1`, `|p[i] - p[i + 1]| ≥ 2`.
- **Only neighbours matter:** students 2 places apart may have any roll numbers. `1 3 2` fails only because 3 and 2 stand side by side.

In plain words: **consecutive roll numbers must never stand next to each other.** Roll numbers `x` and `x + 1` can be anywhere, as long as they are not neighbours.

The shape of the solution, before we know it:

```
read n -> if no line can exist: print -1 -> else build a line by a fixed rule -> print it
```

> **Note:** "Print any valid answer" problems are judged by a checker that tests the rules, not by comparing your output with a stored answer. The sample shows 1 valid line; there are 90 valid lines for `n = 6`. Do not twist your solution to match the sample.

### Questions about the input

- How many classes? **Up to 10^4 tests.** Each gets 1 line of output.
- How big is a class? **From 1 to 10^5 students,** and all classes together have at most 10^5 students.
- Can `n` be 1? **Yes.** A line of 1 has no pair of neighbours, so it is always valid.

### Questions about the output

- Is the answer unique? **No.** For `n = 4` there are 2 lines, for `n = 5` there are 14, for `n = 7` there are 646. Any one is accepted.
- When is the answer `-1`? **Only when no line exists.** We will prove that this happens for exactly 2 sizes.
- What does a line look like in the output? **`n` numbers on 1 line, separated by spaces.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

As in every construction problem, start with **small cases by hand**.

**Example 1:** `n = 2`.

**Why this example?** It is the first size where neighbours exist. The only lines are `1 2` and `2 1`, and in both of them 1 and 2 stand side by side with a gap of 1. So no line exists: the answer is `-1`.

**Example 2:** `n = 3`.

**Why this example?** It looks like it should work, with 1 more student to spread things out, but it does not. Look at roll number 2. In a line of 3, every student has at least 1 neighbour. Whoever stands next to 2 is either 1 or 3, and both differ from 2 by exactly 1. So **2 always breaks the rule**, wherever it stands. The answer is `-1`. This is an impossibility proof from a single student: we did not need to list all 6 lines.

**Example 3:** `n = 4`.

**Why this example?** It is the first size with an answer, and the answer is tight. Try to place 2 again. Its neighbours must differ from it by at least 2, so the only allowed neighbour is 4. The same holds for 3: its only allowed neighbour is 1. So 2 and 3 must both sit at an end of the line (they can have only 1 neighbour each), with 4 next to 2 and 1 next to 3. That gives `2 4 1 3` or its mirror `3 1 4 2`, and nothing else. Check `2 4 1 3`: the gaps are 2, 3 and 2. Valid.

Look at `2 4 1 3` again. The even roll numbers come first, then the odd ones. Let's try that rule on `n = 6`: evens `2 4 6`, then odds `1 3 5`, giving `2 4 6 1 3 5`. The gaps are 2, 2, 5, 2, 2. Valid. On `n = 5`: `2 4 1 3 5`, gaps 2, 3, 2, 2. Valid.

Observations:

- **Inside the evens, neighbours differ by exactly 2.** The same inside the odds. So the only place to check is where the 2 halves meet.
- **At the meeting point, the largest even stands next to 1.** The largest even is `n` or `n - 1`, and the gap to 1 is that number minus 1.
- **For `n ≥ 4` the largest even is at least 4,** so the gap at the meeting point is at least 3.
- **For `n = 2` and `n = 3` the largest even is 2,** and the gap to 1 is only 1. The rule breaks there, which matches our proof that those sizes are impossible.
- **For `n = 1` there are no evens,** and the line is just `1`.

### Brute force

The plain way is to search. Build the line from the left. At each place, try every unused roll number that differs by at least 2 from the one just placed. If no number fits, go back and change an earlier choice.

```
search(line):
    if line has n numbers: return found
    for v = 1 to n:
        if v is unused and (line is empty or |v - last| >= 2):
            add v to line
            if search(line): return found
            remove v
    return not found
```

It is correct, because it tries every permutation that keeps the rule, so it finds a line exactly when one exists. That is our `brute.py`, and it also confirms by itself that `n = 2` and `n = 3` give `-1`.

How slow is it? In the worst case the search looks at up to `n!` partial lines. For `n = 12` that is about 4.8 · 10^8, and for `n = 20` about 2.4 · 10^18. In practice it often finds a line fast, but nothing guarantees that, and with sizes up to 10^5 we need a rule with no search at all.

> **Note:** The brute force has one more use: it prints the counts 1, 0, 0, 2, 14, 90, 646 for `n` from 1 to 7. When a brute force says "0" for exactly the sizes your proof calls impossible, and "some" everywhere else, both the proof and the brute force are probably right.

### Optimal

Print **all even roll numbers in increasing order, then all odd roll numbers in increasing order**, except for `n = 2` and `n = 3`, where we print `-1`.

```
if n == 2 or n == 3: print -1
else: print 2 4 6 ... (evens up to n), then 1 3 5 ... (odds up to n)
```

**Why is it valid for `n ≥ 4`?** Check the 3 rules.

- **Permutation:** every number from 1 to `n` is either even or odd, so it is printed exactly once, in its half.
- **Gaps inside a half:** neighbours are `v` and `v + 2`, so the gap is exactly 2.
- **The gap where the halves meet:** the last even is `E`, the largest even number that is at most `n`. The first odd is 1. Since `n ≥ 4`, `E ≥ 4`, so the gap is `E - 1 ≥ 3`.

**Why is it valid for `n = 1`?** The line `1` has no neighbours, so the rule has nothing to test.

**Why is `-1` right for `n = 2` and `n = 3`?** Roll number 2 is in the line and has at least 1 neighbour. Every other roll number, 1 or 3, differs from 2 by 1. So any line breaks the rule.

Put together: **the answer is `-1` exactly for `n = 2` and `n = 3`**, and evens-then-odds works for every other size.

It helps to see why this is not the only answer. For `n ≥ 5`, odds-then-evens also works: its meeting gap is the largest odd minus 2, and the largest odd is at least 5, so that gap is at least 3. For `n = 7` that is `1 3 5 7 2 4 6`, and sample 3 mentions it as another accepted answer. A judge with a checker accepts both. We still pick evens-then-odds because it is the one rule that covers `n = 4` too, so the code has only the 2 impossible sizes as special cases. When you choose between constructions, prefer the one with the fewest exceptions: every exception is a line of code that can be wrong, and every one needs its own test. Here 1 rule and 1 `if` cover all 10^5 sizes.

Now the wrong turns.

The first is **odds first, then evens**: `1 3 2 4` for `n = 4`. It looks like the same idea mirrored, and it works for `n = 5`, `1 3 5 2 4`, and every bigger size. But at the meeting point the largest odd stands next to 2, and for `n = 4` the largest odd is 3. The gap is 1. **This gives the wrong answer!** The order of the halves matters: the even half must come first, so that the meeting gap is `E - 1`, and `E ≥ 4` makes it large. The lesson: when a construction has a special point, check it on the smallest size it must work for. Here that is `n = 4`, the size with only 2 valid lines.

The second is the **zig-zag** `1 n 2 n-1 3 ...`. It starts with a huge gap, `n - 1`, and it is a standard piece in construction problems, which is why it is tempting. But its gaps are `n - 1, n - 2, n - 3, ...`, falling by 1 each step, and the last one is 1. For `n = 4` it gives `1 4 2 3`, where 2 and 3 are neighbours. The zig-zag is the right tool when you want gaps that are **all different**, not when you want them all large.

The third is **treating every small `n` as impossible**: printing `-1` for all `n ≤ 3`. A class of 1 has a valid line, `1`, because there are no neighbours to check. "No neighbours" means the rule holds, not that it fails. Always check the case `n = 1` against the exact rule.

**How would you write the checker?** Read `n`. If `n` is 2 or 3, accept only `-1`. Otherwise read exactly `n` tokens. Each must be an integer from 1 to `n`; mark it in a `seen` array and reject a repeat. Keep the previous value and reject when `|x - prev| < 2`. Reject `-1` for other sizes and reject leftover tokens at the end. With that checker and a loop over `n` from 1 to 2000, the odds-first bug shows up at `n = 4` and the zig-zag at `n = 4`, within a second.

**C++: evens, then odds, into 1 output string.**

```cpp
int t;
cin >> t;
string out;
for (int c = 1; c <= t; c++) {
    int n;
    cin >> n;
    if (n == 2 || n == 3) { out += "-1\n"; continue; }
    vector<int> p;
    for (int v = 2; v <= n; v += 2) p.push_back(v);
    for (int v = 1; v <= n; v += 2) p.push_back(v);
    for (int i = 0; i < n; i++) {
        out += to_string(p[i]);
        out += (i == n - 1 ? '\n' : ' ');
    }
}
cout << out;
```

**Java: the same with an array and a `StringBuilder`.**

```java
int t = in.nextInt();
StringBuilder out = new StringBuilder();
for (int c = 1; c <= t; c++) {
    int n = in.nextInt();
    if (n == 2 || n == 3) { out.append("-1\n"); continue; }
    int[] p = new int[n];
    int k = 0;
    for (int v = 2; v <= n; v += 2) p[k++] = v;
    for (int v = 1; v <= n; v += 2) p[k++] = v;
    for (int i = 0; i < n; i++) out.append(p[i]).append(i == n - 1 ? '\n' : ' ');
}
System.out.print(out);
```

For `n = 1` the even loop does not run, the odd loop adds 1, and the line is `1`, so no special case is needed.

## Writing The Solution

Sanity checks first:

- Are `n = 2` and `n = 3` the only sizes that print `-1`?
- Does `n = 1` print `1`?
- Do the evens come before the odds?
- Does each half step by 2 and stop at `n`?
- Is every test exactly 1 line, and is the output printed once at the end?

[[code-tabs]]

All 5 programs read `t`, answer `-1` for `n = 2` and `n = 3`, and otherwise print the even roll numbers from 2 up, then the odd ones from 1 up. Each collects the output and writes it in 1 go.

A word on the multi-test format. Read `t` once, then exactly 1 number per test, and answer each test before reading the next one. Do not keep state from 1 class to the next: the line of the class of 6 must not leak into the class of 1. Building a fresh list inside the loop, as all 5 programs do, makes that mistake impossible.

## Testing / Reflection

Let's run the code on the first sample: classes of 1, 3 and 6.

[[visual:line-dry-run]]

The class of 1 has no evens, so only roll number 1 joins and the line is `1`. The class of 3 is answered with `-1` at once. In the class of 6, the evens 2, 4, 6 join first, then the odds 1, 3, 5, and the only large gap, 6 next to 1, is at the meeting point.

**Time complexity:** O(n) per test, so O(total of n) for the file, at most 10^5 steps.

**Space complexity:** O(n) for the line of a test and the output.

Interesting observations:

- **1 student can prove impossibility.** Roll number 2 has only bad neighbours when `n ≤ 3`.
- **The tight case shows the pattern.** `n = 4` has only `2 4 1 3` and its mirror, and both put the evens and the odds in separate halves.
- **A split construction has 1 weak point:** the place where the 2 halves meet. Check it with the smallest size.
- **Standard pieces have their uses.** The zig-zag makes all gaps different; even-then-odd makes all gaps at least 2.

How we tested it:

- The exhaustive search `brute.py` checked every small test, including that `n = 2` and `n = 3` have no line.
- Many classes of 4 catch odds-first and the zig-zag.
- Classes of 1 catch a program that treats every `n ≤ 3` as impossible.
- Big classes up to 10^5 check speed and the largest output, about 590 KB.
- 10^4 tiny classes check that every test gets its own line.

Common mistakes:

- Odds first, then evens, which fails at `n = 4`.
- The zig-zag `1 n 2 n-1 ...`, whose last gap is 1.
- Printing `-1` for `n = 1`.
- Printing `-1` for `n = 4`, after trying only a few lines by hand.
- Thinking that the output must match the sample.

Related problems in this chapter: `no-fixed-point-order` (a permutation where nobody stays in their own place), `spaced-ones-string` (ones that never stand side by side) and `k-distinct-gaps-order` (a permutation whose neighbour gaps take exactly `k` different values, where the zig-zag is the right tool).

Interview follow-ups:

- **What if the gap must be at least 3?** Try small `n` by hand again. Taking every third number, `3 6 9 ... 2 5 8 ... 1 4 7 ...`, needs care at both meeting points, and more small sizes become impossible.
- **What if the line is a circle, so the 2 ends are neighbours too?** Evens-then-odds puts `E` next to 1 in the middle and `2` next to `n` or `n - 1` at the wrap, so check the wrap gap; some small sizes change.
- **How many valid lines are there?** The brute force gives 1, 0, 0, 2, 14, 90, 646. Counting them for large `n` needs dynamic programming, much later in the course.
- **What if some students are already placed?** Then a fixed rule no longer works, and you need a search or a smarter argument.
- **What if you want the line that comes first in dictionary order?** The brute force finds it; for large `n` you would build it greedily, always taking the smallest number that still leaves a way to finish.

**Revision card:** neighbours must differ by at least 2; `-1` exactly for `n = 2, 3` (roll number 2 has only bad neighbours); otherwise evens up, then odds up, e.g. `2 4 1 3`; the meeting gap is `E - 1 ≥ 3`; odds-first fails at `n = 4`.

**Prove the impossible sizes with 1 stuck element, build the rest with a split into 2 halves, and check the 1 place where the halves meet.**
