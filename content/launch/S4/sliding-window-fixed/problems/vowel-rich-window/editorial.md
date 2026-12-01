## Problem

**Given a line of lowercase letters `s` and a length `k`, find the largest number of vowels (`a`, `e`, `i`, `o`, `u`, not `y`) in any `k` letters in a row, and the 1-based position where the first such piece starts.**

```
Input:
riyaazkaro
3

Output:
2 2
```

There are 8 pieces of 3 letters: `riy`, `iya`, `yaa`, `aaz`, `azk`, `zka`, `kar` and `aro`. They hold 1, 2, 2, 2, 1, 1, 1 and 2 vowels. The most is 2, and the first piece with 2 vowels is `iya`, which starts at position 2. So we print `2 2`.

## Understand The Problem

Let's not jump to code. First let's be exact about what we count and what we print.

A piece is **exactly `k` letters in a row**. The piece that starts at position `p` covers `p, p + 1, ..., p + k - 1`. Its last letter must exist, so `p ≤ n - k + 1`, where `n` is the length of `s`. That gives **`n - k + 1` pieces**. In the example, `n = 10` and `k = 3`, so 8 pieces, as listed above.

Now the details that decide the output:

- **Only `a`, `e`, `i`, `o` and `u` are vowels.** In English class `y` is sometimes called a vowel, as in "rhythm". Here it is not. The statement says so in bold, and our tests are full of `y`.
- **Ties go to the first piece.** In the example, 4 pieces have 2 vowels: at positions 2, 3, 4 and 8. We print 2, the smallest.
- **Positions start at 1.** Inside the code we use 0-based indices, so we must convert when we print.
- **We print 2 numbers:** the count, then the position.

The shape of the solution, before we know it:

```
read s, k -> for every piece: count its vowels -> keep the largest count (first on ties) -> print count and start
```

> **Note:** Read the input as a word and a number. The string has no spaces, so `cin >> s` in C++, `in.next()` in Java or `split()` in Python read it in 1 step.

### Questions about the input

- How long is `s`? **From 1 to 2 · 10^5 letters.**
- What letters can appear? **Only `a` to `z`.** No capitals, no spaces, no digits.
- How long is a piece? **From 1 to `n`.** With `k = n` there is exactly 1 piece, the whole line.
- Can there be no vowels at all? **Yes.** Then every piece has 0 vowels, and the answer is `0 1`.

### Questions about the output

- Is there always an answer? **Yes,** because there is at least 1 piece.
- How large can the count be? **At most `k`,** when the piece is all vowels. It fits in an `int`.
- Can several outputs be right? **No.** The first-start rule fixes the position.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work a few cases by hand first.

**Example 1:** `s = riyaazkaro`, `k = 3` → `2 2`.

**Why this example?** It has a `y` inside the best piece (`iya`). A solution that counts `y` finds 3 vowels there and prints `3 2`. It also has a tie between 4 pieces, so a solution that keeps the last tie prints `2 8`.

**Example 2:** `s = rhythm`, `k = 3` → `0 1`.

**Why this example?** No piece has a vowel. The answer is 0, and the position is the first piece, 1. A solution that counts `y` prints `1 1` here.

**Example 3:** `s = udaipur`, `k = 7` → `4 1`.

**Why this example?** `k` is the whole length, so there is exactly 1 piece. A loop with a wrong bound, or a first piece built from the wrong number of letters, breaks here.

Let's start from index 0 on Example 1 and count each piece by hand. The letters sit at indices 0 to 9: `r i y a a z k a r o`.

- Indices 0 to 2, `riy`: only `i` is a vowel. 1.
- Indices 1 to 3, `iya`: `i` and `a`. 2.
- Indices 2 to 4, `yaa`: `a`, `a`. 2.
- Indices 3 to 5, `aaz`: 2.
- Indices 4 to 6, `azk`: 1.
- Indices 5 to 7, `zka`: 1.
- Indices 6 to 8, `kar`: 1.
- Indices 7 to 9, `aro`: `a`, `o`. 2.

The first 2 is at index 1, which is position 2. That is the brute force in words: count each piece, keep the first largest.

Observations:

- **A count, like a sum, can slide.** Moving the piece 1 letter right, 1 letter comes in and 1 leaves. The count goes up by 1 if the new letter is a vowel, and down by 1 if the old one was.
- **The letters in the middle do not change,** so recounting them is wasted work.
- **Checking "is this a vowel?" should be O(1).** A table of 26 entries, 1 for each vowel and 0 for the rest, answers it with 1 lookup.
- **The best must be replaced only on a strictly larger count,** to keep the first start.

### Brute force

The plain way counts every piece from scratch.

```
best = -1, start = 0
for p = 1 to n - k + 1:
    cnt = 0
    for j = p to p + k - 1:
        if s[j] is a vowel: cnt = cnt + 1
    if cnt > best: best = cnt, start = p
print best, start
```

It is clearly correct: every piece is counted, and `>` keeps the first piece on a tie. It is our `brute.py`, and it checks every small test.

How slow is it? `n - k + 1` pieces of `k` letters, so `(n - k + 1) · k` checks. As with every fixed window, that is small at `k = 1` and `k = n` and largest near `k = n / 2`, about `n^2 / 4`. For `n = 2 · 10^5` that is **10^10 checks**. If each check is a search in the string `"aeiou"`, as many people write it, that is several times slower again. Far over 1 second. Our tests use `k = 10^5` with `n = 2 · 10^5`.

> **Note:** "Is it a vowel?" written as a search through `"aeiou"`, or as 5 comparisons, is fine once per letter. Inside a loop that runs 10^10 times, every extra step counts. The real fix is to stop recounting, and a lookup table makes the remaining checks cheap too.

### Optimal

Keep 1 number, `cnt`, the number of vowels in the current piece. When the piece moves 1 letter to the right:

- the new letter `s[i]` comes in: add 1 if it is a vowel;
- the old letter `s[i - k]` leaves: subtract 1 if it was a vowel.

With a table `isv`, where `isv[c - 'a']` is 1 for a vowel and 0 otherwise, both steps are 1 line:

```
cnt = cnt + isv[s[i]] - isv[s[i - k]]
```

Now the indices, 0-based. The piece that **ends** at index `i` covers `i - k + 1` to `i`. Its start in 1-based positions is `i - k + 2`. The first piece ends at `i = k - 1` and starts at position 1. The last ends at `i = n - 1`.

```
cnt = isv[s[0]] + ... + isv[s[k - 1]]     // the first piece
best = cnt, start = 1
for i = k to n - 1:
    cnt = cnt + isv[s[i]] - isv[s[i - k]]
    if cnt > best: best = cnt, start = i - k + 2
print best, start
```

The 1-based start `i - k + 2` is where most off-by-one bugs live, so check it on a case you know. In Example 1, the piece `iya` is indices 1 to 3, so it ends at `i = 3`. `i - k + 2 = 3 - 3 + 2 = 2`. Position 2, correct. Another check: the last piece ends at `i = n - 1`, so it starts at `n - 1 - k + 2 = n - k + 1`, which is exactly the last start we found at the beginning.

Let's walk Example 1:

- First piece `riy`: `cnt = 0 + 1 + 0 = 1`. best = 1, start = 1.
- `i = 3`: `a` in, `r` out. `cnt = 1 + 1 - 0 = 2`. More than 1, so best = 2, start = 2.
- `i = 4`: `a` in, `i` out. `cnt = 2 + 1 - 1 = 2`. Equal, not more: start stays 2.
- `i = 5`: `z` in, `y` out. `cnt = 2 + 0 - 0 = 2`. Note that `y` leaving changes nothing, because it never counted.
- `i = 6`: `k` in, `a` out. `cnt = 1`.
- `i = 7`: `a` in, `a` out. `cnt = 1`.
- `i = 8`: `r` in, `z` out. `cnt = 1`.
- `i = 9`: `o` in, `k` out. `cnt = 2`. Equal to best, not more.

We print `2 2`. The counts 1, 2, 2, 2, 1, 1, 1, 2 match the hand count exactly.

2 small cases show that the update needs no special branches. At `i = 7` a vowel comes in and a vowel leaves at the same time, and `1 - 1 = 0` keeps the count as it was, which is right: the piece swapped 1 `a` for another. And with `k = 1` the first piece is just `s[0]`, every move replaces the only letter, and the answer is `1` and the position of the first vowel, or `0 1` if there is none. The same 6 lines handle both, so there is nothing extra to remember. When you find yourself adding an `if` for a special case in a sliding window, first check whether the plain "add the new, remove the old" rule already covers it.

**Why is it correct?** Before the loop, `cnt` is the number of vowels in indices 0 to `k - 1`. If before step `i` it counts indices `i - k` to `i - 1`, then adding `isv[s[i]]` and subtracting `isv[s[i - k]]` makes it count indices `i - k + 1` to `i`, the piece ending at `i`. So every piece gets its true count. `best` is the largest count seen so far, and since it changes only on a strictly larger count, `start` is the first piece that reached it.

Now the tempting wrong turns.

The first is **counting `y`**. Many vowel functions found online use `"aeiouy"`, or a learner remembers `y` from school. On Example 1 the piece `iya` then has 3 "vowels", and the program prints `3 2`. **But this gives the wrong answer!** The statement defines the vowels, and the code must follow the statement, not memory. Our tests include long lines with many `y` letters next to vowels, so this bug fails at once.

The second wrong turn is `>=`. It feels the same as `>` when you only want the largest count. But with `>=`, every later piece with the same count takes over, and on Example 1 the program prints `2 8`. The tie rule is decided by the operator.

The third wrong turn is the size of the first piece. Writing `for (i = 0; i <= k; i++)` counts `k + 1` letters. Then the slide keeps that size, and every count is for the wrong length. On Example 1 the first piece becomes `riya` with 2 vowels, and the answer becomes `3 2` (from `iyaa`). The fix is to say the size out loud: indices 0 to `k - 1` is `k` letters, so the loop is `i < k`.

The fourth wrong turn is recounting each piece, the brute force above. It gives right answers on small tests, so it looks finished. Only a large test with `k` near `n / 2` shows that it is O(n · k).

> **Note:** In C++ and Java, use a count array of 26 entries, not a `map` or a `HashMap`, when the keys are lowercase letters. `isv[c - 'a']` is 1 memory read; a map lookup does much more work for the same answer.

**C++: a 26-entry table and a sliding count.**

```cpp
int isv[26] = {0};
for (char c : string("aeiou")) isv[c - 'a'] = 1;
int cnt = 0;
for (int i = 0; i < k; i++) {
    cnt += isv[s[i] - 'a'];
}
int best = cnt;
int start = 1;
for (int i = k; i < n; i++) {
    cnt += isv[s[i] - 'a'] - isv[s[i - k] - 'a'];
    if (cnt > best) {
        best = cnt;
        start = i - k + 2;
    }
}
cout << best << " " << start << "\n";
```

The name `cnt` is on purpose: `count` is a function in the C++ library, and with `using namespace std;` it is better not to reuse such names.

**Java: the same with `charAt`.**

```java
int[] isv = new int[26];
for (char c : "aeiou".toCharArray()) isv[c - 'a'] = 1;
int cnt = 0;
for (int i = 0; i < k; i++) {
    cnt += isv[s.charAt(i) - 'a'];
}
int best = cnt;
int start = 1;
for (int i = k; i < n; i++) {
    cnt += isv[s.charAt(i) - 'a'] - isv[s.charAt(i - k) - 'a'];
    if (cnt > best) {
        best = cnt;
        start = i - k + 2;
    }
}
System.out.println(best + " " + start);
```

`s.charAt(i) - 'a'` is an `int` from 0 to 25, so it works directly as an array index.

## Writing The Solution

Sanity checks before you submit:

- Are the vowels exactly `a e i o u`, without `y`?
- Is the first piece made of exactly `k` letters, indices 0 to `k - 1`?
- Does the loop run from `i = k` to `i = n - 1`, adding `s[i]` and removing `s[i - k]`?
- Is the comparison `>`, so a tie keeps the first start?
- Is the printed start 1-based, `i - k + 2`?
- With `k = n`, is the answer the vowel count of the whole line and the start 1?

[[code-tabs]]

All 5 programs count the first piece, then slide 1 letter at a time with 1 addition and 1 subtraction, and replace the best only on a strictly larger count. C++, Java and C use a 26-entry table; Python uses a set of the 5 vowels, where `True` and `False` add up as 1 and 0; JavaScript uses a small function with 5 comparisons, which is fast enough because it runs only 2 times per letter.

## Testing / Reflection

Let's run the code on Example 1 and watch the count move.

[[visual:vowel-piece-dry-run]]

The first piece `riy` has 1 vowel. The next piece, `iya`, has 2, and that becomes the best at position 2. The later pieces reach 2 again but never more, so the answer stays `2 2`.

**Time complexity:** O(n). The first piece takes `k` lookups, and each of the `n - k` moves takes 2 lookups and 1 comparison. For `n = 2 · 10^5` that is under a million steps, against 10^10 for the brute force at `k = n / 2`.

**Space complexity:** O(n) for the string, plus the 26-entry table. The window itself is 1 number, `cnt`.

Interesting observations:

- **Any count can slide, not just a sum.** "How many vowels" goes up by 1 or down by 1 per move, just like a total.
- **A letter table beats a search.** 26 entries answer "is it a vowel?" in 1 step.
- **The definition beats memory.** Whether `y` is a vowel is a rule of this problem, and the code follows the statement.
- **The tie rule lives in the operator.** `>` keeps the first, `>=` keeps the last.

How we tested it:

- The brute force, counting every piece, checked every small test.
- Lines with many `y` letters next to vowels catch a solution that counts `y`.
- Lines where a short block repeats make every piece tie, which catches `>=`.
- Tests with `k = n`, and tests where only the first or only the last piece is best, catch a first piece of the wrong size and a loop that stops early.
- Lines with no vowels at all check the answer `0 1`, and lines of only vowels check the answer `k 1`.
- Lines of 2 · 10^5 letters with `k` near `n / 2` make the brute force do about 10^10 checks.

Common mistakes:

- Counting `y` as a vowel.
- Using `>=` and printing the last tie.
- Building the first piece from `k - 1` or `k + 1` letters.
- Printing a 0-based start, `i - k + 1`, instead of `i - k + 2`.
- Recounting every piece from scratch.

Related problems in this chapter: `k-hour-rain-average` and `window-sums-printout` slide a sum instead of a count, `min-recolor-k-run` slides a count of the "wrong" items to find the cheapest window to fix, and `window-all-distinct-count` keeps a full table of 26 counts inside the window instead of 1 number.

Interview follow-ups:

- **What if capital letters can appear too?** Lower-case each letter first, or make the table 128 entries long and mark both `a` and `A`.
- **What if you need the piece with the fewest vowels instead?** Keep the smallest count with `<`; everything else stays.
- **What if the piece length is not fixed and you want the shortest piece with at least `m` vowels?** That is a variable-size window, the next chapter: grow the right end, shrink the left end while the count stays at least `m`.
- **What if you want every piece's count, not just the best?** Print `cnt` after every move, exactly like `window-sums-printout`.
- **What if there are many queries, each with its own `k`?** Build a prefix count of vowels once; any piece's count is then `pre[r] - pre[l - 1]` in O(1).

**Revision card:** 26-entry vowel table (no `y`); `cnt` over indices 0 to `k - 1`; `cnt += isv[s[i]] - isv[s[i - k]]` for `i = k` to `n - 1`; replace only on `>`; start = `i - k + 2`; O(n).

**A window can carry any count that changes by 1 in and 1 out: decide what counts from the statement, then let 2 lookups per move do the rest.**
