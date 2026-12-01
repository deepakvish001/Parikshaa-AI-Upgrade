## Problem

**Given a line `s` of `n` students, each `B` (boy) or `G` (girl), find the longest group of students standing next to each other with as many boys as girls. Print its length and its first position (1-based); on a tie, the smallest first position. If there is no such group, print `0 0`.**

```
Input:
9
BBGBBBGGG

Output:
8 2
```

Positions 2 to 9 are `BGBBBGGG`: 4 boys and 4 girls. The whole line has 5 boys and 4 girls, so it is not even. No other group of 8 is even, and no group is longer, so we print the length 8 and the first position 2.

## Understand The Problem

Let's not jump to code. First let's pin down what the teacher wants and what the output looks like in every case.

A **group** is a block of students in a row, positions `l` to `r` with `l ≤ r`. It is **even** when it has as many `B` as `G`. We want the **longest** even group, and we print 2 numbers: its length `r - l + 1` and its first position `l`.

The details that decide the output:

- **An even group always has even length.** `b` boys and `b` girls make `2b` students. So a single student is never an even group.
- **Ties go to the smallest first position.** Several even groups can share the longest length. The one that starts first wins.
- **Positions are 1-based.** The front of the line is position 1. Our arrays inside the code are 0-based, so we must convert when we print.
- **No even group means `0 0`.** That happens when all students are boys, all are girls, or `n = 1`.

The shape of the solution, before we know it:

```
read s -> look at every even group -> keep the longest (earliest on ties) -> print length and start, or 0 0
```

> **Note:** "As many of X as of Y" is a sum in disguise. Count X as +1 and Y as -1, and "equal counts" becomes "the sum is 0". The whole chapter is built on turning such conditions into a sum with a fixed target.

### Questions about the input

- How many students? **From 1 to 2 · 10^5.**
- Which letters? **Only `B` and `G`.** No spaces inside the line, so it is read as 1 token.
- Is `n` given? **Yes, on the first line,** and the line has exactly `n` letters.

### Questions about the output

- Is there always an answer? **No.** Then print `0 0`.
- Can the answer be the whole line? **Yes,** when the line has exactly as many boys as girls. Then we print `n 1`.
- Can several outputs be right? **No.** The tie rule fixes the first position.
- Do we need 64-bit numbers? **No.** Lengths and positions are at most 2 · 10^5, and the balance (boys minus girls) is between `-n` and `n`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `BBGBBBGGG` → `8 2`.

**Why this example?** The best group does not start at the front, and it is almost the whole line. To find it, we must remember the **first** time a certain balance appeared, not the last time.

**Example 2:** `BBBB` → `0 0`.

**Why this example?** There is no girl, so there is no even group. The output for "nothing" is `0 0`, and a program must not print a made-up group.

**Example 3:** `BGGBBB` → `4 1`.

**Why this example?** 2 even groups tie at length 4: positions 1 to 4 (`BGGB`) and positions 2 to 5 (`GGBB`). The rule picks position 1. A program that lets a later tie replace the best prints `4 2`.

Let's start from index 0 on Example 1 and look for even groups by hand, by first position:

- From position 1 (`B`): `B`, `BB`, `BBG`, `BBGB`, ... The boys stay ahead: after the first 3 students there are 2 boys and 1 girl, and the gap only grows until the girls at the end. The whole line has 5 boys and 4 girls. No even group starts at position 1.
- From position 2 (`B`): `BG` is even (length 2). `BGBB`, `BGBBB`: no. `BGBBBG`: 4 boys, 2 girls, no. `BGBBBGG`: 4 and 3, no. `BGBBBGGG`: 4 and 4, even! Length 8.
- From position 3 (`G`): `GB` is even (length 2). `GBBBGG`: 3 and 3, even, length 6.

We already have length 8 starting at position 2, and only a group of 9 could beat it, which is the whole line, and that is not even. So the answer is `8 2`. By hand, this took many counts even for 9 students.

Observations:

- **There are about `n^2 / 2` groups.** For 2 · 10^5 students that is 2 · 10^10. Too many to count one by one.
- **Turn the letters into numbers.** Boy +1, girl -1. A group is even exactly when its numbers add up to 0.
- **Use running totals.** Let the balance after position `i` be boys minus girls in positions 1 to `i`, with balance 0 before position 1. Then a group `l..r` is even exactly when the balance after `r` equals the balance before `l`.
- **The longest group for a fixed end starts right after the first time its balance appeared.** Earlier start, longer group.

### Brute force

The plain way tries every first position and walks the end to the right.

```
best = 0, start = 0
for l = 1 to n:
    b = 0
    for r = l to n:
        b = b + (1 if s[r] == 'B' else -1)
        if b == 0 and r - l + 1 > best: best = r - l + 1, start = l
print best, start
```

This is clearly correct. It visits the first positions in increasing order and replaces the best only on a strictly longer group, so on a tie the smallest `l` stays. If no group is even, `best` and `start` stay 0 and it prints `0 0`, exactly as required.

How slow is it? It checks `n (n + 1) / 2` groups, about **2 · 10^10** for `n = 2 · 10^5`. Even with only an addition and a comparison per group, C++ needs 17 seconds or more against a limit of 1 second. On small tests it is a good checker, and it is our `brute.py`.

Can a sliding window do better? A window needs a rule like "if the group is too big, move the left end". Here there is no such rule. In `BBGG`, the group `BB` is "too many boys", yet extending it to `BBGG` makes it even. And a group that is even can stop being even and become even again as it grows. The condition is not monotonic, so the window cannot decide when to move. **Equal counts are a job for running totals, not for windows.**

### Optimal

Let's write the balances of Example 1, with index -1 standing for "before the first student" (we use 0-based indices from now on):

```
index:     -1   0   1   2   3   4   5   6   7   8
letter:         B   B   G   B   B   B   G   G   G
balance:    0   1   2   1   2   3   4   3   2   1
```

Equal balances mark even groups. The balance 1 appears at indices 0, 2 and 8: the group from index 1 to 8 is even. The balance 2 appears at indices 1, 3 and 7: the group from index 2 to 7 is even. The balance 0 appears only at index -1, so no even group starts at the front.

A picture helps. Draw the balance as a height that goes up 1 step for each boy and down 1 step for each girl. An even group is a stretch of the walk that starts and ends at the **same height**. Draw a horizontal line at some height: every 2 points where the walk touches that line enclose an even group, and the widest such pair is the longest even group at that height. The answer is the widest pair over all heights. For each height, the widest pair is its leftmost point and its rightmost point, and our scan finds the leftmost point first (it is stored) and meets the rightmost point last (it is measured).

For each index `i`, the longest even group that ends at `i` starts right after the **first** index `j` where the balance had the same value. Its length is `i - j`. That is the whole algorithm:

1. Walk the line, updating `bal` by +1 for `B` and -1 for `G`.
2. If `bal` has been seen before, first at index `j`, the group from `j + 1` to `i` is even, with length `i - j`. If that is longer than the best, take it.
3. If `bal` is new, remember `first[bal] = i`. Never overwrite it later.

The map starts with **`first[0] = -1`**: the empty start has balance 0, so a group that begins at the front is measured from index -1.

Where does the group start in 1-based positions? It starts at 0-based index `j + 1`, which is position `j + 2`. So **`start = first[bal] + 2`**. Check it on Example 3: positions 1 to 4 end at index 3 with balance 0, first seen at -1. Start `= -1 + 2 = 1`. Correct.

Let's walk Example 1:

- `i = 0`, `B`: `bal = 1`, new. `first[1] = 0`.
- `i = 1`, `B`: `bal = 2`, new. `first[2] = 1`.
- `i = 2`, `G`: `bal = 1`, first seen at 0. Length 2. Best `2`, start `0 + 2 = 2`.
- `i = 3`, `B`: `bal = 2`, first seen at 1. Length 2, not longer.
- `i = 4`, `B`: `bal = 3`, new. `first[3] = 4`.
- `i = 5`, `B`: `bal = 4`, new. `first[4] = 5`.
- `i = 6`, `G`: `bal = 3`, first seen at 4. Length 2, not longer.
- `i = 7`, `G`: `bal = 2`, first seen at 1. Length 6. Best `6`, start `1 + 2 = 3`.
- `i = 8`, `G`: `bal = 1`, first seen at 0. Length 8. Best `8`, start `0 + 2 = 2`.

We print `8 2`. The same as by hand.

Now Example 3, `BGGBBB`, to see the tie rule at work. The balances are `1, 0, -1, 0, 1, 2`.

- `i = 0`: `bal = 1`, new, `first[1] = 0`.
- `i = 1`: `bal = 0`, first seen at -1. Length 2, start `-1 + 2 = 1`. Best `2 1`.
- `i = 2`: `bal = -1`, new, `first[-1] = 2`.
- `i = 3`: `bal = 0`, first seen at -1. Length 4, start 1. Best `4 1`.
- `i = 4`: `bal = 1`, first seen at 0. Length 4, start `0 + 2 = 2`. Only equal, not longer: the best stays `4 1`.
- `i = 5`: `bal = 2`, new.

We print `4 1`. The group `GGBB` at positions 2 to 5 was found, measured, and correctly not taken.

**Why do ties keep the smallest start?** Suppose 2 even groups both have the longest length `L`. The one that starts earlier also ends earlier, because they have the same length. Our loop visits ends from left to right, so it meets the earlier group first. A later group of the same length is not **strictly** longer, so with `>` it does not replace the best. In Example 3, the group ending at index 3 (start 1) is found before the group ending at index 4 (start 2), and the second one only ties. For a **fixed** end, the first index gives the longest group, so the earliest-start group of length `L` is the one the loop records.

**Why is it correct?** Every even group `l..r` has balance before `l` equal to balance after `r`. For a fixed end `r`, the longest even group ending there starts right after the first index with that balance, which is what `first` stores, including the empty start at -1. The loop tries every end, keeps the longest, and keeps the earliest on ties. If no balance ever repeats, `best` stays 0 and `start` stays 0.

### A map that is just an array

The keys of our map are balances, and a balance is always between `-n` and `n`. That is only `2n + 1` possible keys, all small integers. So instead of a hash map, we can use an **array of size `2n + 1`** and store the balance `b` at index `b + n`. This is the same map, but with no hashing at all, so it is faster and uses less memory.

There is one trap. We need a value meaning "this balance was never seen". The natural choice is -1, **but -1 is a real index here**: the start entry is `first[0] = -1`. If "never seen" were also -1, the program could not tell them apart. So the C++, Java and C programs use `INT_MIN` as "never seen", and the JavaScript program uses -2. Python keeps a dictionary, which has no such problem.

> **Note:** When an array replaces a hash map, choose the "empty" value carefully. It must be a value that can never be stored. Here -1 is a real index, so "empty" must be something else.

Now the tempting wrong turns.

The first is to write `first[bal] = i` at every position, "keeping the map fresh". On Example 1, at `i = 2` it moves balance 1 to index 2, so at `i = 8` it measures from index 2 instead of 0 and finds only length 6. **But this gives the wrong answer!** It prints `6 4` instead of `8 2`. On the edge test `BBGBBBGGB` the right answer is `6 3`, and the overwriting version prints `4 5`. For the **longest** group, the first index is the one to keep.

The second is forgetting the start entry. On `BGGB` the whole line is even and starts at position 1. Without `first[0] = -1`, the balance 0 at the last index has no earlier partner, and the program finds only `GB` at the end, length 2. Every group that starts at the front needs the empty start as its partner.

The third is `>=` instead of `>`. It looks harmless, since the length is the same either way. On Example 3 it prints `4 2` instead of `4 1`. When a problem has a tie rule, the comparison operator is part of the answer.

The fourth is the off-by-one in the start position. The group runs from index `j + 1`, so its 1-based position is `j + 2`. Printing `j + 1` gives a position 1 too small, and printing `j` gives 2 too small. Check with the start entry: `j = -1` must print position 1.

**C++: an array as the map, `INT_MIN` for "never seen".**

```cpp
const int NONE = INT_MIN;
vector<int> first(2 * n + 1, NONE);
first[0 + n] = -1;
int bal = 0, best = 0, start = 0;
for (int i = 0; i < n; i++) {
    bal += (s[i] == 'B') ? 1 : -1;
    if (first[bal + n] != NONE) {
        int length = i - first[bal + n];
        if (length > best) {
            best = length;
            start = first[bal + n] + 2;
        }
    } else {
        first[bal + n] = i;
    }
}
cout << best << " " << start << "\n";
```

**Java: the same with an `int[]` and `Arrays.fill`.**

```java
final int NONE = Integer.MIN_VALUE;
int[] first = new int[2 * n + 1];
Arrays.fill(first, NONE);
first[0 + n] = -1;
int bal = 0, best = 0, start = 0;
for (int i = 0; i < n; i++) {
    bal += (s.charAt(i) == 'B') ? 1 : -1;
    if (first[bal + n] != NONE) {
        int length = i - first[bal + n];
        if (length > best) {
            best = length;
            start = first[bal + n] + 2;
        }
    } else {
        first[bal + n] = i;
    }
}
System.out.println(best + " " + start);
```

A new `int[]` in Java is filled with 0, and 0 is a real index too, so the `Arrays.fill` line is required, not decoration. A `HashMap<Integer, Integer>` would also pass within the limits; the array is simply the lighter tool when the keys are small.

## Writing The Solution

The plan is set. Sanity checks first:

- Is `B` +1 and `G` -1 (or the other way round, consistently)?
- Does the map start with balance 0 at index -1?
- Is a balance stored only the first time it appears?
- Is the start printed as `first[bal] + 2`?
- Is the best replaced only on a strictly longer group?
- With an array, is "never seen" a value that is not a real index?
- Does a line with no even group print `0 0`?

[[code-tabs]]

Python uses a dictionary; C++, Java, C and JavaScript use an array of size `2n + 1` with the offset `n`. Java and Python read the line as 1 token. All 5 programs replace the best only on `>`, so ties keep the smallest start.

Before submitting, try 4 tiny lines by hand and by program. They cover most bugs in a few seconds:

- `B` must print `0 0` (no even group, and no crash on `n = 1`).
- `BG` must print `2 1` (the start entry and the `+ 2`).
- `BGB` must print `2 1` (2 groups of 2 tie, the first one wins).
- `BBG` must print `2 2` (the group does not start at the front).

If `BG` prints `2 0`, the start is off by 1. If `BGB` prints `2 2`, the comparison is `>=`. If `BG` prints `0 0`, the start entry is missing.

## Testing / Reflection

Let's run the code on Example 1 and watch the first indices do their job.

[[visual:even-group-dry-run]]

Balance 1 is stored at index 0 and balance 2 at index 1. They come back several times, and each return is measured from those first indices: the group ending at index 7 has length 6, and the one ending at index 8 has length 8, starting at position 2.

**Time complexity:** O(n). Each student does 1 addition, 1 array read and at most 1 write. For `n = 2 · 10^5` that is a few hundred thousand steps, against 2 · 10^10 for the brute force, which runs well over 10 times its limit in C++ on our largest tests.

**Space complexity:** O(n) for the array of `2n + 1` first indices.

Interesting observations:

- **Equal counts are a zero sum.** +1 and -1 turn "as many boys as girls" into "the sum is 0".
- **Zero sum means equal balances.** An even group is 2 equal running balances.
- **Longest means first.** Keep the first index of each balance and never overwrite it.
- **Ties follow from the scan order.** Ends are visited left to right, so `>` keeps the earliest of equally long groups.
- **Small keys need no hashing.** A balance between `-n` and `n` can index an array directly, but the "never seen" marker must not be a real index.
- **Both printed numbers matter.** A correct length with a wrong start is still a wrong answer, so the start must be checked as carefully as the length.

How we tested it:

- The brute force, trying every group, checked every small test.
- Lines whose best group starts late, after a long run of one letter, catch a map that keeps the last index.
- Lines whose best group starts at the front catch a missing start entry.
- Lines built with 2 equally long even groups separated by boys catch `>=` on ties.
- Lines of only boys or only girls check `0 0`; an alternating line checks the whole-line answer `n 1`.
- Lines of 2 · 10^5 students make the brute force do about 2 · 10^10 steps.

The tie tests deserve a word. The generator builds a block of boys, then a random even group of length `m`, then another block of boys, then a second random even group of the same length `m`, and fills the rest with boys. The boys around the 2 groups keep them from merging into a longer even group, so the longest length is exactly `m` and is reached at least 2 times. A program with `>=` then prints the second group's start, far from the first. Other tests come from a "pulled back" walk, where the next student is more likely a girl when boys are ahead and the other way round. There the balance revisits the same heights thousands of times, so the first and last visit of a height are very far apart, and a map that keeps the last index is off by a lot. On the largest tests the C++ brute force needs from about 17 seconds to more than 40 seconds on our machine, at least 17 times its 1-second limit.

Common mistakes:

- Overwriting the first index of a balance.
- Forgetting `first[0] = -1`.
- Using `>=` and printing the latest start on a tie.
- Printing `first[bal] + 1` (a 0-based start) instead of `first[bal] + 2`.
- Using -1 or 0 as "never seen" in an array map.
- Trying a sliding window, which has no rule for equal counts.

Related problems in this chapter: `longest-zero-total-stretch` (the same first-index idea on numbers), `equal-vowel-consonant-stretches` (the same +1/-1 transform, but counting every even piece instead of finding the longest), and `longest-good-mood-stretch` (the group must have **more** of one kind, not an equal number).

Interview follow-ups:

- **What if you want the number of even groups instead of the longest?** Count how many times each balance appeared, start with `{0: 1}`, and add that count at each position. The answer then needs 64 bits.
- **What if the relay needs exactly 1 more girl than boys?** The group's sum must be -1, so at index `i` look up the first index of `bal + 1`.
- **What if there are 3 kinds of students and all 3 counts must be equal?** Use the pair of differences (count 1 minus count 2, count 2 minus count 3) as the key of a hash map; an array is no longer enough.
- **What if students join the back of the line one by one, and the teacher asks after each one?** The loop already answers that: after student `i`, `best` and `start` describe the longest even group so far.
- **What if the teacher wants the shortest even group instead?** For a fixed end, the shortest group comes from the **last** index of the balance, so keep overwriting. Every shortest even group has length 2, though, so a simpler check of neighbours already answers it.
- **What if each student has a strength, and the relay needs the boys' total strength to equal the girls'?** Use `+w` for a boy of strength `w` and `-w` for a girl. The balance can now be large, up to `n` times the largest strength, so the array no longer fits: switch back to a hash map with 64-bit keys. The rest of the algorithm, first index and start entry included, stays the same.

**Revision card:** `B` +1, `G` -1; running balance; first index of each balance, starting with balance 0 at -1; at a repeated balance, length `i - first[bal]`, start `first[bal] + 2`; store only new balances; replace only on `>`; an array of `2n + 1` can be the map; O(n).

**Equal counts become a zero sum, a zero sum becomes 2 equal balances, and the longest group is the farthest pair: remember where each balance first appeared, and let the scan order settle the ties.**
