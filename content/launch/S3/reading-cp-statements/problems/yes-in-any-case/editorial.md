## Problem

**For each of `t` strings `s`, decide whether deleting exactly 1 letter can leave a string of the form `w + w` with `w` non-empty. Print YES or NO; any letter case is accepted.**

```
Input:
4
5
abxab
3
aba
4
abab
1
z

Output:
YES
YES
NO
NO
```

Deleting `x` from `abxab` leaves `abab` = `ab` + `ab`. Deleting `b` from `aba` leaves `aa` = `a` + `a`. `abab` is already a word written twice, but we must delete exactly 1 letter, and 3 letters can never be 2 equal halves. `z` becomes empty, and `w` must not be empty.

## Understand The Problem

**Reading the statement.** The idea behind this problem is short. The statement has 4 phrases that decide what "correct" means, and 3 of our 3 wrong solutions come from reading 1 of them carelessly. Let's read them 1 at a time.

In our own words: Arjun's guru gives him a bol, and he must play it 2 times in a row. In every attempt he plays exactly 1 extra stroke. We get each attempt as a string of letters. We must say whether some single letter can be removed so that what is left is the same bol played 2 times.

The phrases:

- **"exactly 1 extra stroke" / "delete exactly 1 letter".** Not "at most 1". Not "some letters". So the length after the deletion is always `n - 1`. For the rest to be `w + w`, `n - 1` must be even, so `n` must be odd. Every even `n` is a NO at once, even `abab`, which already looks perfect.
- **"`w` is a non-empty string".** With `n = 1` the deletion leaves the empty string. The empty string is `"" + ""`, but `""` is not allowed as `w`. So `n = 1` is a NO. Together with the first phrase: YES is possible only when `n` is odd and `n ≥ 3`.
- **"`t` recordings" and "the sum of `n` is at most 2 · 10^5".** Many test cases, and all strings together have at most 2 · 10^5 letters. So we may spend `O(n)` per string, but not `O(n^2)`: 1 string can have 2 · 10^5 letters by itself.
- **"You may print each answer in any letter case".** This is a rule about the output, and we discuss it in detail below. In short: `yes`, `YES` and `yEs` all count as YES. It does not mean "any spelling" or "any sentence".

Now the limits as a budget. 1 string can have `n = 2 · 10^5` letters. Trying every deletion and comparing the halves each time is about `n · n = 4 · 10^10` letter comparisons: hundreds of times too slow. We want 1 or 2 passes over each string.

Questions about the output:

- What do we print? `t` lines, 1 word each, in the input order.
- Which words? YES or NO, in any letter case.

> **Note:** Many statements end with a line like "You can output the answer in any case (upper or lower)". It sounds like a small remark. It is a promise about the judge: the checker will compare your answer without looking at upper and lower case. Without that line, assume the opposite.

**What "any case" means for the judge.** A judge does not read your output with eyes. A small program, the **checker**, compares your output with the correct one. The simplest checker compares every character, so `Yes` and `YES` are different. When a statement says "any case", the checker first turns both answers into the same case, for example upper case, and then compares. So:

- `YES`, `yes`, `Yes`, `yEs` all become `YES` and are accepted.
- `Yes.` becomes `YES.`, which is not `YES`. The dot is an extra character, and the case rule does not forgive it.
- `Y`, `True` and `1` are different words. They are wrong, whatever their case.
- Extra spaces and blank lines are usually forgiven, because checkers compare word by word. That is a separate habit of most judges, not something the "any case" line promises.

Our checker for this problem does exactly this. It splits both outputs into words, checks that the counts match, and accepts a word only if, in upper case, it is `YES` or `NO` and equals the correct answer in upper case.

When is case **not** free? Whenever the statement names the exact words and does not add the "any case" line, for example "print `Possible` or `Impossible`". Then `possible` can get WA. And in problems where the answer is a string from the input, like "print the word itself", case is part of the answer: `Abc` and `abc` are different words. The safe habit: print exactly the words in the statement, in the exact case shown, and treat "any case" as a safety net, not as permission to be sloppy.

## Coming Up With The Solution

We do small examples by hand, each chosen for 1 trap.

**Example 1:** `abxab` → YES, and `abab` → NO.

**Why this example?** They differ by 1 letter, and the answers flip. `abxab` has 5 letters. Remove `x` and we get `abab`, which is `ab` + `ab`. `abab` has 4 letters. Remove any 1 and we get 3 letters, which can never be split into 2 equal halves. If you read "exactly 1" as "at most 1", you would answer YES for `abab` without deleting anything. That is the first wrong solution.

**Example 2:** `xabcabc` → YES.

**Why this example?** The extra letter is at the very start. Here `n = 7`, so after the deletion `w` has `m = 3` letters. A tempting shortcut is to say "the first 3 letters stay, so `w = xab`". But the extra letter is inside those first 3 letters. The real `w` is `abc`, and it is the **last** 3 letters that stay untouched. Any plan that trusts only the first half answers NO here.

**Example 3:** `aba` → YES, `z` → NO, `aaa` → YES.

**Why this example?** These are the smallest strings. `aba` with `m = 1`: delete the `b`, and `aa` = `a` + `a`. `z` with `n = 1`: nothing is left, and `w` must be non-empty. `aaa`: delete any of the 3 letters and `aa` is left. 3 different deletions give the same result, which matters later, when we prove that checking 1 deletion is enough.

Edge cases, before any code:

- `n` even: always NO, including strings that are already `w + w`.
- `n = 1`: NO.
- The extra letter at the first position, in the middle, at the last position.
- A run of equal letters around the extra letter, like `aabab`: several deletions work.
- A string with 1 wrong letter far away from the extra one: NO.

### Brute force

Do what the statement says: try deleting each letter, and check whether the rest is a non-empty `w + w`.

```
for p in 0 .. n-1:
    rest = s without s[p]
    if rest is non-empty, has even length, and first half == second half:
        answer YES
answer NO
```

It is the definition, so it is correct. But each deletion builds a string of `n - 1` letters and compares 2 halves: `O(n)` work, done `n` times. For `n = 2 · 10^5` that is about 4 · 10^10 steps. We keep it as the checker for our stress test.

### Optimal

Let `n = 2m + 1` with `m ≥ 1`. After deleting the letter at index `p`, the result `r` has `2m` letters, and we need `r[0..m-1] = r[m..2m-1]`.

**Observation 1: 1 half is always untouched.** If `p ≥ m`, the deletion happens at index `m` or later, so the first `m` letters of `s` are exactly the first half of `r`. Then `w` must be `s[0..m-1]`. If `p ≤ m`, the deletion happens at index `m` or earlier, so the last `m` letters of `s` are exactly the second half of `r`. Then `w` must be `s[m+1..2m]`. Every `p` is in at least 1 of these 2 cases (`p = m` is in both). So there are only 2 candidates for `w`, and each one we can read straight from `s`.

That turns the problem into 2 checks of the same kind:

- **Keep the first half:** can we delete 1 letter of `s[m..2m]` (`m + 1` letters) to get `s[0..m-1]`?
- **Keep the second half:** can we delete 1 letter of `s[0..m]` (`m + 1` letters) to get `s[m+1..2m]`?

**Observation 2: "delete 1 letter to get `w`" needs only 1 walk.** Call the longer string `L`, with 1 letter more than `w`. Walk from the left while `w[i] = L[i]`. Let `i` be the first position where they differ (or `i = m` if they never differ). Then delete `L[i]` and compare the rest: `w[i..] = L[i+1..]`.

Why is deleting at the first difference enough? Suppose some deletion at position `q` works. Before `q`, `w` and `L` agree, so the first difference `i` is at `q` or later. Between `q` and `i`, the deletion at `q` says `L[k+1] = w[k]`, and the walk says `w[k] = L[k]`, so `L[k] = L[k+1]` for every `k` from `q` to `i - 1`. All the letters `L[q], ..., L[i]` are equal, and deleting any 1 of them gives the same string. So deleting `L[i]` also works. This is exactly what Example 3 showed with `aaa`.

```
one_off(w, L):              # len(L) = len(w) + 1
    i = 0
    while i < len(w) and w[i] == L[i]: i += 1
    return w[i..] == L[i+1..]

answer(s):
    if n is even or n == 1: return NO
    m = n / 2
    return one_off(s[0..m-1], s[m..2m]) or one_off(s[m+1..2m], s[0..m])
```

On `xabcabc` (`m = 3`): keep the first half means `w = xab` and `L = cabc`. They differ at once (`x` vs `c`); delete `c` and compare `xab` with `abc`: no. Keep the second half means `w = abc` and `L = xabc`. They differ at once; delete `x` and compare `abc` with `abc`: yes. Answer YES.

The cost: each check walks at most `m + 1` letters, so a string costs `O(n)`, and all strings together cost `O(sum of n)` = about 4 · 10^5 letter comparisons.

**Wrong turn 1: "at most 1" instead of "exactly 1".** A natural first program checks "is `s` already `w + w`?" and "can 1 deletion make it `w + w`?". **But this gives the wrong answer!** On sample 1 it prints YES for `abab`, because `abab` is `ab` + `ab` with no deletion. The statement says Arjun **always** plays exactly 1 extra stroke, so 1 letter must go, and 3 letters cannot form 2 equal halves. Our tests have whole files of such even squares.

**Wrong turn 2: always keep the first half.** It feels natural to fix `w = s[0..m-1]` and look for the extra letter only in the rest. It works whenever the extra letter is late, which is half of all random cases. On `xabcabc` it prints NO instead of YES. The fix is Observation 1: there are 2 candidates, so check both.

**Wrong turn 3: "Yes." with a dot.** The logic is fine, but the program prints `Yes.` and `No.`, as if writing a sentence. "Any case" forgives `Yes`, not `Yes.`. Every line is a WA. The same happens with `YES!`, with `Yes, it is`, or with `Y`.

> **Note:** "Any case" changes how letters are compared, not which characters are allowed. Print the word, and only the word.

**What the verdict tells you.** The dot program fails on test 1, the very first sample, with a WA. When a program whose logic you trust gets WA on test 1, look at the output format before the algorithm: an extra dot, a wrong word, or a wrong case when case is not free. A WA on a later test, after the samples passed, points to the logic instead: an edge case like an even `n`, or a missed candidate like the second half.

**C++ details.** Pass the string by `const string&` and compare indices inside it. Do not build `s.substr(...)` for every candidate in a loop: 1 or 2 substrings per test case are fine, but 1 per deletion is the brute force again. Read with `cin >> n >> s` after `ios::sync_with_stdio(false)`.

**Java details.** `s.charAt(i)` comparisons, or `s.toCharArray()` once. Read with `BufferedReader`, since 1 line can hold 2 · 10^5 letters. Build the answers in a `StringBuilder`.

**Python details.** Slices like `s[:m]` copy letters, but each costs `O(m)` and we make a few per string, so the total stays `O(sum of n)`. Comparing 2 slices with `==` runs in C and is fast.

## Writing The Solution

A checklist from the statement, before typing:

- Is every even `n`, and `n = 1`, a NO?
- Are both candidates for `w` checked, the first `m` letters and the last `m` letters?
- Does `one_off` compare a string of `m` letters with a string of `m + 1` letters?
- Is every answer exactly `YES` or `NO`, 1 per line, with nothing else on the line?

We print `YES` and `NO` in upper case, as most statements show them. The checker would accept lower case too, but printing the words exactly as the statement writes them is a habit that never costs a WA.

[[code-tabs]]

The C++ and Java versions pass the start of `w`, the start of the longer part and `m` to `one_off`, so no substring is built. The Python version slices, which keeps the code short and is still linear. In every version both checks run for the dry run; a real solution may stop after the first YES.

## Testing / Reflection

Let's watch the code on sample 2: `abcxabc`, `xabcabc` and `abcde`.

[[visual:yes-case-dry-run]]

For `abcxabc`, `m = 3`. Keeping the first half, `w = abc` and the longer part is `xabc`: the first difference is at once, deleting `x` leaves `abc`, so `left_ok` is true. Keeping the second half, `w = abc` and the longer part is `abcx`: the walk matches 3 letters and then deletes the `x` at the end, so `right_ok` is true too. The answer is YES. For `xabcabc` only the second check works, as we saw. For `abcde`, `m = 2`: `ab` against `cde` fails, and `de` against `abc` fails, so the answer is NO.

First, run the 3 samples. Sample 1 catches the "at most 1" mistake, and sample 2 catches "keep the first half". Then check a few cases by hand:

- `aabab` (`m = 2`): the first half `aa` against `bab` fails, and the second half `ab` against `aab` works after deleting 1 of the 2 `a` letters. YES.
- `abcxabd`: both checks fail because `c` and `d` differ. NO.
- `aa`: even, NO. `a`: `n = 1`, NO.

Then the stress test: the brute force against our solution on many short strings over the letters `a` and `b`, where YES and NO both come up often.

```
for i in $(seq 1 300); do
  echo "$i 8 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Here `cmp` compares exactly, which is right: both programs print the same upper case words. The judge's checker is more forgiving than `cmp` only about case.

For time, the largest single string matters: 1 string of 199999 letters. Our C++ solution takes about 0.01 seconds on it, and the Python solution about 0.03 seconds, because each check is 1 walk plus 1 comparison of the rest.

> **Note:** If you print in a different case from the expected output, your own `cmp` or `diff` will report a difference even though the judge accepts it. Print in the same case as the samples, and your local tests stay simple.

**Time complexity:** O(n) per string, O(sum of `n`) over all test cases.

**Space complexity:** O(n) for the string.

Interesting observations:

- **"Exactly" removes cases.** "Exactly 1 deletion" makes every even `n` a NO before any work is done.
- **1 half is always safe.** Wherever 1 letter is deleted, 1 half of the result is a plain copy of 1 end of `s`. That leaves 2 candidates instead of `n`.
- **Delete at the first difference.** To test "`w` is `L` minus 1 letter", walk to the first mismatch and skip that letter. A run of equal letters makes several deletions equivalent.

Common mistakes:

- Answering YES for an even `n` that is already `w + w`.
- Checking only 1 half.
- Forgetting `n = 1`.
- Printing `Yes.`, `Y`, or a whole sentence.
- Building a new string for every possible deletion: `O(n^2)`.

Related problems in this chapter: `many-tests-light-reset` (the same `t` test cases with a sum limit) and `impossible-gives-minus-one` (another output rule: a fixed answer when there is no solution).

Interview follow-ups:

- **What if we must count how many positions can be deleted?** For each candidate `w`, the positions that work form 1 run of equal letters around the first difference. Count both runs, and do not count a position twice when it is in both.
- **What if we must print which letter to delete?** Return the index `i` (or `m + i`) from `one_off` instead of `true`. Any correct index is fine, so the checker would have to verify the deletion itself.
- **What if the bol must be played 3 times?** Then `n - 1 = 3m`. The deleted letter is at index `m` or later, and then the first `m` letters are `w`, or it is earlier, and then the last `m` letters are `w`. So there are still only 2 candidates; for each, walk `s` against `w + w + w` with 1 skip allowed.

**Read the output rules as carefully as the task: "any case" forgives letter case, never extra characters, and "exactly 1" is not "at most 1".**
