## Problem

**Given a string of `n` lowercase letters, print the fewest letters to change so that it becomes a palindrome, and the palindrome that comes first in dictionary order among all palindromes reachable with exactly that many changes.**

```
Input:
6
kxyzab

Output:
3
bayyab
```

Match the first letter with the last, the second with the second last, and so on: k-b, x-a and y-z. All 3 pairs differ, so 3 letters must change. In each pair we keep the smaller letter, so the sign becomes `bayyab`.

## Understand The Problem

We follow the 4 steps of this chapter: understand, plan, code, check. Step 1 is understanding, and for this problem it is the step where most mistakes are born. The statement has 2 goals in a fixed order, and it is easy to mix them up.

**Restate it.** A palindrome reads the same from both ends. In terms of positions, numbered from 0: letter `i` must equal letter `n - 1 - i`, for every `i`. We call `i` and `n - 1 - i` a **pair**. We must:

1. first, make the number of changed letters as small as possible;
2. then, among all palindromes with that smallest number of changes, pick the 1 that comes first in a dictionary.

The order matters. Goal 2 is only a tie-breaker. A smaller string that needs even 1 more change is not allowed. For example, `aaaaa` is the smallest palindrome of 5 letters, but turning `level` into `aaaaa` needs 4 changes, while `level` itself needs 0.

> **Note:** When a statement has 2 goals, write down which one comes first. "Fewest changes, then smallest string" and "smallest string, then fewest changes" are different problems with different answers.

**What does "first in a dictionary" mean?** Compare 2 strings of the same length letter by letter from the left. At the first place where they differ, the string with the earlier letter comes first. So `bayyab` comes before `kxyyxk` because `b` comes before `k` at position 0. The leftmost letters matter most.

### Questions about the input

- How long is the string? **`1 ≤ n ≤ 200000`.** So any O(n) or O(n log n) idea is fine, but trying every palindrome is not.
- Which letters? **Only `a` to `z`.**
- Can `n` be odd? **Yes.** Then the middle letter, at position `n / 2` (integer division), is paired with itself. It already "matches its mirror", so it never needs a change.

### Questions about the output

- What is printed? **2 lines:** the number of changes, then the new string.
- What if the string is already a palindrome? **Then the count is 0** and the string is printed unchanged, because changing anything would cost at least 1.

Now we know exactly what we want. Let's plan.

## Coming Up With The Solution

Step 2 is the plan: small examples by hand, edge cases, a brute force, and observations.

**Example 1:** `parrop` → `1` and `parrap`.

**Why this example?** It has 2 pairs that already match (p-p and r-r) and 1 pair that does not (a-o). It shows that matching pairs are left alone, and that a differing pair needs just 1 change, not 2.

**Example 2:** `kxyzab` → `3` and `bayyab`.

**Why this example?** Every pair differs, and in 2 of the 3 pairs the smaller letter is on the **right**: b is smaller than k, and a is smaller than x. A solution that always copies the left letter onto the right gets the count right and the string wrong.

**Example 3:** `level` → `0` and `level`.

**Why this example?** It is already a palindrome, and it has an odd length with a middle letter `v`. It is tempting to "improve" the middle to `a`. But that is 1 change, and the smallest count is 0, so the middle must stay `v`.

**Edge cases from the limits:**

- `n = 1`: a single letter is always a palindrome: `0` and the same letter.
- `n = 2` with 2 different letters, like `zy`: 1 change, answer `yy`.
- All letters the same, like `zzz`: 0 changes, and the answer is `zzz`, not `aaa`.
- Every pair differs, with the smaller letter on the right, like `zyxw`: answer `2` and `wxxw`.

### Brute force

The most direct brute force tries every palindrome of length `n`. A palindrome is fixed by its left half and its middle letter, so there are `26^((n + 1) / 2)` of them. For each, count the positions where it differs from our string, and keep the best by (count, string). For `n = 10` that is already 26^5, almost 12 million palindromes. For `n = 200000` it is hopeless.

Let's still run it once by hand on a tiny case, because it shows what the answer looks like. For `zy` (`n = 2`) the palindromes are `aa`, `bb`, ..., `zz`: 26 of them. `aa` needs 2 changes. `yy` needs 1 change (the z becomes y). `zz` needs 1 change (the y becomes z). Every other one needs 2. The fewest changes is 1, reached by `yy` and `zz`, and `yy` comes first. So the answer is `1` and `yy`. Notice that the 2 winners used only letters that were already in the pair. That hint, and the hopeless count of palindromes, push us towards a small observation.

**Observation 1: the pairs are independent.** Choosing the letter for pair (0, 5) has no effect on what is best for pair (1, 4). The count is a sum over pairs. And for dictionary order, the left halves are compared from the left, pair by pair, so making each pair as good as possible on its own makes the whole string as good as possible. This gives a brute force that is plainly correct and still easy to trust:

```
for each pair (i, j = n - 1 - i), and the middle if n is odd:
    for each letter c from a to z:
        cost = (c != s[i]) + (c != s[j])       (only (c != s[i]) for the middle)
    keep the c with the smallest cost, and among those the smallest c
    write c at i and j, add its cost to the total
```

This is O(26 · n): fast enough even for the full input. It is our checker in step 4, because it does not assume which letter is best. It tries them all.

### Optimal

Now let's look closely at 1 pair and ask which letter can possibly win.

**Observation 2: a matching pair costs 0, so leave it.** If `s[i] = s[j]`, writing their own letter costs 0. Any other letter costs 2. The pair stays.

**Observation 3: a differing pair costs exactly 1, using 1 of its own 2 letters.** If `s[i] ≠ s[j]`, any letter `c` costs at least 1, because `c` cannot equal both. Cost exactly 1 is reached only when `c` is `s[i]` or `s[j]`. Every other letter costs 2. So the cheap choices are just the 2 letters already there, and for dictionary order we take the smaller: `min(s[i], s[j])`.

**Observation 4: the middle letter costs 0 as it is.** It is its own mirror. Any change costs 1 and is never needed.

**Why does "best pair by pair" give the best whole string?** Let's make sure, since the 2 goals could pull against each other. Take any palindrome `P` with the fewest changes. Its total is a sum over the pairs, and each pair can do no better than its own smallest cost. If any pair of `P` were above its smallest cost, we could fix just that pair and get fewer changes, which is impossible. So in `P` every pair is at its smallest cost. Now compare `P` with our answer `A` from the left. At the first position where they differ, that position belongs to some pair, and both `P` and `A` use a cheapest letter there. Our rule chose the smallest cheapest letter, so `A` has the earlier letter, and `A` comes first. So no palindrome with the fewest changes comes before `A`.

Together:

```
changes = 0
for i from 0 to n / 2 - 1:
    j = n - 1 - i
    if t[i] != t[j]:
        t[i] = t[j] = min(t[i], t[j])
        changes = changes + 1
print changes, t
```

The number of changes is simply the number of pairs that differ. The loop runs `n / 2` times, so it is O(n).

Let's run it on Example 2, `kxyzab`. Pair (0, 5): k and b differ, write b. Pair (1, 4): x and a differ, write a. Pair (2, 3): y and z differ, write y. Result `bayyab`, 3 changes. It matches.

Now the tempting wrong turns. Each of them passes some samples.

**Wrong turn 1: counting both ends.** The loop finds a pair that differs and does `changes += 2`, thinking "2 letters were involved". **But this gives the wrong answer!** On Example 1 it prints `2` instead of `1`. Only 1 letter is repainted: the o becomes an a, and the a on the left is not touched. A pair that differs costs 1 change, which Observation 3 proved. This bug often comes from a different loop: comparing the string with its reverse over all `n` positions counts every differing pair twice, once from each side. Let's see it on Example 1. The reverse of `parrop` is `porrap`. Comparing them position by position, they differ at position 1 (a and o) and at position 4 (o and a). That is 2 differences, but it is the same pair seen twice. Dividing by 2 would fix the count, but only if you remember to do it, and the loop over pairs avoids the question completely.

**Wrong turn 2: always copying the left letter.** `t[j] = t[i]` is the most natural way to "make the right side match". The count is right. **But this gives the wrong answer!** On Example 2 it prints `kxyyxk`. That is a palindrome with 3 changes, but `bayyab` is also 3 changes and comes first in a dictionary. Goal 2 of our restatement asked for the smaller letter, and only `min(t[i], t[j])` gives it.

**Wrong turn 3: a "free" middle.** Someone reads "first in dictionary order" and decides to make the middle letter `a` as well, because it has no partner and seems unconstrained. **But this gives the wrong answer!** On Example 3 it prints `0` and `leael`. But `leael` differs from `level` in 1 place, so the count `0` is false, and with 1 change the answer would not be the minimum. This is exactly the mix-up of goal 1 and goal 2 from step 1.

> **Note:** All 3 wrong turns come from step 1, not from code. Wrong turn 1 misreads "letters to change". Wrong turns 2 and 3 handle the tie-breaker badly: one ignores it, the other lets it override the main goal.

**C++.** A `std::string` can be changed in place, so `t[i] = t[j] = min(t[i], t[j]);` works directly. Read with `cin >> n >> t` after the fast I/O lines.

**Java.** A `String` cannot be changed, so turn it into a `char[]` with `toCharArray()`. `Math.min` on 2 `char` values returns an `int`, so cast it back with `(char)`. `StringBuilder.append(char[])` prints the array as text.

**Python.** Strings are immutable too, so use `list(s)` and `"".join(t)` at the end. `min` works on 1-letter strings because it compares them alphabetically.

**JavaScript.** Same as Python: `split("")` into an array, compare with `<`, and `join("")`.

**C.** A `char` array of size 200005 with `scanf("%200004s")`, then the same loop.

## Writing The Solution

Step 3 is code. The pseudocode is 6 lines, so this is mostly about getting the details right. Checks before typing:

- Does the loop stop before the middle, at `i < n / 2`?
- Is `j` computed as `n - 1 - i`, not `n - i`?
- Does a differing pair add exactly 1?
- Is the smaller letter written to both places?
- Is the middle letter left alone?

[[code-tabs]]

The 3 references are line-for-line the same. The only language detail is how a string is changed in place: directly in C++, through `char[]` in Java, through a list in Python.

## Testing / Reflection

Step 4 is checking. Let's watch Example 2 pair by pair.

[[visual:mirror-dry-run]]

At `i = 0, j = 5` the letters are k and b: they differ, both become b, and the count is 1. At `i = 1, j = 4` they are x and a: both become a, count 2. At `i = 2, j = 3` they are y and z: both become y, count 3. The pointers meet in the middle, and the loop stops. The output is `3` and `bayyab`.

The edge cases from step 2, by hand:

- `z` (`n = 1`): the loop runs 0 times: `0` and `z`.
- `zy`: 1 pair that differs: `1` and `yy`.
- `zzz`: the pair z-z matches, the middle stays: `0` and `zzz`. The "free middle" version prints `zaz`.
- `zyxw`: pairs z-w and y-x, both with the smaller letter on the right: `2` and `wxxw`. The copy-left version prints `zyyz`.
- `abcdefg`: 3 pairs differ, the middle `d` stays: `3` and `abcdcba`.

Before any script, a 1-minute test on your own machine catches each wrong turn: type the 3 samples. `parrop` must give `1`; a double count gives `2`. `kxyzab` must give `bayyab`; copying the left letter gives `kxyyxk`. `level` must stay `level`; the free middle gives `leael`. If all 3 pass, the 3 traps we know about are gone, and the stress test hunts for the ones we did not think of.

### A tiny stress test

The brute force tries all 26 letters for every pair. Our solution only looks at the 2 letters of the pair. If Observation 3 were wrong, they would disagree:

```
for t in $(seq 1 500); do
  echo "$t 9 two" | python3 gen.py > in.txt
  python3 brute.py < in.txt > want.txt
  ./fast < in.txt > got.txt
  cmp -s want.txt got.txt || { echo "differs on test $t"; cat in.txt; break; }
done
```

The `two` mode uses only the letters a and b, so pairs that match and pairs that differ are both common, and a length of 9 has a middle letter. Run it again with mode `right`, where the smaller letter of every pair is on the right, to make the copy-left bug show up at once.

> **Note:** Pick the stress-test inputs to attack your own assumptions. Here we assumed the best letter is 1 of the pair's own letters, and that the middle never changes. A small alphabet and odd lengths test exactly those 2 claims.

**Time complexity:** O(n): `n / 2` pairs, each checked once.

**Space complexity:** O(n) for the changeable copy of the string.

Interesting observations:

- **Independence first.** Once we saw that pairs do not affect each other, a global search over 26^100000 strings became 100000 tiny local choices.
- **The cheap choices are already on the page.** A differing pair is fixed by 1 of its own 2 letters; no third letter can be as cheap.
- **Tie-breakers stay tie-breakers.** "Smallest string" only decides between answers that are already optimal for the count.

How we tested it:

- The 26-letter brute force checked every sample, edge and small random test.
- Strings with the smaller letter on the right catch the copy-left bug.
- Odd lengths with `z` in the middle catch the free-middle bug.
- Almost every random string has differing pairs, so the double count shows up everywhere.

Common mistakes:

- `changes += 2`, or comparing `s` with its reverse over all `n` positions.
- `t[j] = t[i]` without taking the smaller letter.
- Touching the middle letter, or looping up to `i <= n / 2`.
- In Java, forgetting the `(char)` cast after `Math.min`.

Related problems in this chapter: `digit-root-steps` (another short process whose cost we bound before coding) and `window-of-k-sum` (2 positions that move together through an array).

Interview follow-ups:

- **What if each letter has a different repaint price?** Then a differing pair should repaint the cheaper side. Matching pairs still cost 0, and the pairs are still independent.
- **What if we want the largest palindrome instead?** Use `max` instead of `min` in a differing pair. The middle still stays, because changing it costs 1.
- **What if we only need to know if the string can become a palindrome with at most `k` changes?** Count the differing pairs and compare the count with `k`. The string itself is not needed, so the answer is a single pass with 2 pointers and no copy.
- **What if the string is very long, like 10^7 letters, and memory is tight?** Read it into 1 byte array and change it in place; the 2-pointer walk itself needs only 2 indices and a counter.

**Revision card:** for each pair `(i, n - 1 - i)` that differs, write the smaller letter in both places and count 1. Leave matching pairs and the middle alone. The count is the number of differing pairs. O(n).

**Read which goal comes first: fewest changes decides, and the smaller letter only breaks ties inside each pair.**
