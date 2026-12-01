## Problem

**You get the counts of the 26 letters in a bag. Print any word that uses every letter exactly once and reads the same from both ends (a palindrome), or `-1` if no such word exists. There are `t` bags.**

```
Input:
3
2 0 0 1 0 0 0 0 0 0 0 0 0 0 0 0 0 2 0 0 0 0 0 0 0 0
1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
2 3 4 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

Output:
ardra
-1
abccbccba
```

Bag 1 has 2 `a`, 1 `d` and 2 `r`. The word `ardra` uses exactly those 5 letters and reads the same backwards. So does `radar`, and the checker accepts it too. Bag 2 has 1 `a` and 1 `b`: the only rows are `ab` and `ba`, and neither is a palindrome, so the answer is `-1`. Bag 3 has 2 `a`, 3 `b` and 4 `c`, and `abccbccba` is one of many right answers.

This is a **construction** problem. We are not asked to count palindromes or to find the smallest one. We are asked to **build one**, any one, or to prove that none can exist.

## Understand The Problem

Let's read the input slowly, because it is not a word. It is a list of 26 numbers. The first number says how many `a` letters the bag holds, the second how many `b`, and the last how many `z`. Most of them are 0 in a real bag.

What must the output be?

- **A word of lowercase letters,** with no spaces.
- **Every letter of the bag is used exactly once.** If the bag has 3 `b`, the word has exactly 3 `b`. No letter may be added, and none may be left out.
- **The word reads the same from both ends.** Its first letter equals its last, the second equals the second last, and so on.
- **Or `-1`,** when no arrangement of the bag can read the same from both ends.

The shape of the solution, before we know it:

```
read 26 counts -> decide: can any palindrome exist? -> no: print -1 -> yes: build one and print it
```

> **Note:** "Print any valid answer" problems are judged by a **checker**, a small program that tests your output against the rules. It does not compare your word with the sample word. If the sample shows `ardra` and you print `radar`, you are still right. Never twist your program to copy the sample's exact choice.

### Questions about the input

- How many bags? **From 1 to 10^4.**
- How many letters in one bag? **At least 1, at most 2 · 10^5.**
- How many letters in all bags together? **At most 2 · 10^5.** So the total work over all bags is small, even with 10^4 bags.
- Can a count be 0? **Yes,** and most are. A letter with count 0 simply does not appear in the word.

### Questions about the output

- Is the answer unique? **No.** Bag 1 already has `ardra` and `radar`.
- Is `-1` ever right? **Yes,** as bag 2 shows. And it is right **only** when no palindrome exists: printing `-1` for a bag that has one is a wrong answer.
- How long is each output line? **Exactly the size of the bag,** or 2 characters for `-1`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

The habit for construction problems: **solve tiny cases by hand, and look for a rule that explains which ones fail.**

**Example 1:** counts `a = 2, d = 1, r = 2` → `ardra`.

**Why this example?** It is a real word game: the bag holds the letters of `radar`. It has 1 letter with an odd count, `d`, and that letter ends up in the middle. It also shows that our output does not need to be the famous word.

**Example 2:** counts `a = 1, b = 1` → `-1`.

**Why this example?** It is the smallest bag that fails. There are only 2 arrangements, so we can check all of them and be sure. A rule that explains the failure must explain this case first.

**Example 3:** counts `m = 3, o = 2` → `momom`.

**Why this example?** The odd letter has **3** copies, not 1. It has to give 1 copy to each side and keep 1 for the middle. A program that puts all 3 in the middle, or forgets the middle copy, fails here.

Let's start from index 0 on Example 1 and think about cells. The word has 5 cells, numbered 0 to 4. A palindrome needs cell 0 = cell 4 and cell 1 = cell 3. Cell 2 is its own mirror. So the 5 cells form 2 **mirror pairs** and 1 lonely middle cell:

```
cell:   0   1   2   3   4
pair:   A   B   *   B   A
```

Each mirror pair holds 2 copies of the same letter. The middle holds 1 letter. We have 2 `a`, 2 `r` and 1 `d`: put the `a` pair on A, the `r` pair on B, and `d` in the middle. That gives `a r d r a`. Swap A and B and we get `radar`.

Now Example 2 with the same picture. The word has 2 cells, 0 and 1, and they form 1 mirror pair. That pair needs 2 equal letters. We have 1 `a` and 1 `b`. No way. That is why it fails.

### Brute force

The first idea anyone has: try every arrangement of the letters, and print the first one that reads the same backwards.

```
for every different order w of the bag's letters:
    if w == reverse(w): print w, stop
print -1
```

It is correct by definition: it looks at every possible word, so if a palindrome exists it finds one, and if it finds none, none exists. That is exactly our `brute.py`, and it checks the small tests.

How slow is it? A bag of `L` different letters has `L!` orders. For `L = 10` that is 3628800, already slow in Python. For `L = 20` it is about 2.4 · 10^18. Our bags have up to 2 · 10^5 letters. Even with repeated letters, the number of different orders explodes. The brute force is a checking tool for bags of about 8 letters, nothing more.

The brute force also teaches us nothing about **when** the answer is `-1`. It just runs until it gives up. A real solution needs a rule.

### Optimal

**The invariant.** Look at the cell picture again. In a word of length `L`, the cells pair up: cell `i` with cell `L - 1 - i`. When `L` is even, every cell is in a pair. When `L` is odd, exactly 1 cell, the middle one, has no partner.

Now fix a letter, say `b`, and count how many times it appears. Every `b` in a mirror pair has a partner `b` across the middle. So the `b` letters in pairs come 2 at a time: an **even** number. The only extra `b` could sit in the middle cell. So:

- The count of every letter is even, **except** possibly the 1 letter in the middle cell.
- So **at most 1 count can be odd.**

That is a necessary condition. If 2 or more counts are odd, no palindrome exists, and we print `-1`. This is the **parity invariant**: whatever the order, the mirror pairs force even counts.

Notice that we never have to think about "even total" and "odd total" separately. If the total is even, the number of odd counts is even too (a sum of numbers is even exactly when an even number of them are odd), so "at most 1 odd" means "0 odd". If the total is odd, the number of odd counts is odd, so "at most 1" means "exactly 1". The single rule covers both.

**The construction.** Is the condition also enough? Yes, and the proof is a recipe:

1. For every letter, take `c // 2` copies and write them one after another. This is the **left half**. Any order works; going from `a` to `z` is the easiest.
2. If 1 letter has an odd count, it has 1 copy left over after step 1 (since `c = 2 · (c // 2) + 1`). Write it once. This is the **middle**.
3. Write the left half **reversed**. This is the **right half**.

Why is the result valid?

- **It reads the same from both ends.** The word is `left + mid + reverse(left)`. Reverse the whole thing: you get `reverse(reverse(left)) + mid + reverse(left)`, which is `left + mid + reverse(left)` again. The middle has length 0 or 1, so it is its own reverse.
- **It uses every letter exactly once.** Letter `x` appears `c // 2` times on the left, `c // 2` times on the right, and once more in the middle if `c` is odd. That is `2 · (c // 2)` for even `c`, which equals `c`, and `2 · (c // 2) + 1` for odd `c`, which also equals `c`.

So the rule is exact: **a palindrome exists if and only if at most 1 count is odd**, and when it exists, the recipe builds one.

Let's walk Example 3 with the recipe. Counts `m = 3, o = 2`. Odd counts: only `m`. Left half: `m` gives `3 // 2 = 1` copy, `o` gives `2 // 2 = 1` copy, so `left = "mo"`. Middle: `m`. Right: `"om"`. The word is `momom`. Count the letters: `m`, `m`, `m` and `o`, `o`. Correct. And `momom` backwards is `momom`.

Now the tempting wrong turns. Each one is a real bug we have seen in learners' code.

The first wrong turn is to believe that **all** counts must be even. It feels right because "a palindrome is made of pairs". **But this gives the wrong answer!** On `a = 2, b = 1` it prints `-1`, while `aba` is a perfectly good palindrome. The lesson: an odd-length word has 1 cell without a partner. Always draw the cells for both an even and an odd length before you write the rule.

The second wrong turn is in step 3: writing the left half **again** instead of reversed. For Example 1, `left = "ar"`, so the program prints `ar` + `d` + `ar` = `ardar`. Read it backwards: `radra`. Not the same. The letter counts are right, so a quick glance at the output looks fine, but the mirror is broken. It only works by luck when the left half is a single repeated letter, like `aa`. The lesson: a mirror image is the **reverse**, and you should test with at least 2 different letters in the half.

The third wrong turn is to lose the middle copy. A program that writes `c // 2` copies on each side, and nothing in the middle, prints `arra` for Example 1. The `d` has vanished. On Example 3 it prints `moom`, losing the third `m`. The opposite bug writes **all** `c` copies of the odd letter in the middle **and** `c // 2` on each side, which adds extra letters. The lesson: count each letter in your output against the input. That is exactly what a checker does, so write the check in your head too.

The fourth wrong turn is to think 2 odd letters can "share" the middle: 1 just left of the centre, 1 just right of it. But then those 2 cells are mirrors of each other and must hold the same letter. On Example 2 such a program prints `a` (or some word with the `b` missing). The rule is "at most 1", not "at most 2".

> **Note:** Before you trust a construction, run it on a bag where it should print `-1` and on a bag with an odd count of 3 or more. Most bugs in this problem live in exactly those 2 places.

**C++: count odd letters, then left + mid + reversed left.**

```cpp
int odds = 0, oddLetter = -1;
for (int i = 0; i < 26; i++)
    if (c[i] % 2 == 1) { odds++; oddLetter = i; }
if (odds > 1) { out += "-1\n"; continue; }
string left;
for (int i = 0; i < 26; i++) left.append(c[i] / 2, char('a' + i));
string right(left.rbegin(), left.rend());
string mid = oddLetter >= 0 ? string(1, char('a' + oddLetter)) : string();
out += left + mid + right + "\n";
```

`left.append(k, ch)` adds `k` copies of `ch` in one call. The reverse is built from the reverse iterators `rbegin()` and `rend()`.

**Java: the same with a StringBuilder.**

```java
int odds = 0, oddLetter = -1;
for (int i = 0; i < 26; i++)
    if (c[i] % 2 == 1) { odds++; oddLetter = i; }
if (odds > 1) { out.append("-1\n"); continue; }
StringBuilder left = new StringBuilder();
for (int i = 0; i < 26; i++)
    for (int j = 0; j < c[i] / 2; j++) left.append((char) ('a' + i));
String right = new StringBuilder(left).reverse().toString();
String mid = oddLetter >= 0 ? String.valueOf((char) ('a' + oddLetter)) : "";
out.append(left).append(mid).append(right).append('\n');
```

Note that `new StringBuilder(left).reverse()` makes a **copy** and reverses the copy. Calling `left.reverse()` directly would reverse `left` itself, and then appending `left` after it would print the reversed half twice. A small trap, but a real one.

## Writing The Solution

The idea is short, so the code is short. Sanity checks first:

- Do we count the odd counts over all 26 letters, and print `-1` only when there are 2 or more?
- Does the left half get `c // 2` copies of **every** letter, including the odd one?
- Is the odd letter written exactly once in the middle?
- Is the right half the **reverse** of the left, not a copy?
- Do we print exactly 1 line per bag, in order?
- Do we collect the output in a buffer, since there can be 10^4 lines and 2 · 10^5 letters?

[[code-tabs]]

All 5 programs read the 26 counts, count the odd ones, and print `-1` or `left + mid + reverse(left)`. The output is built in one string or buffer and written at the end. The Python version builds the left half from strings like `"r" * 1`, and uses `left[::-1]` for the reverse.

## Testing / Reflection

Let's run the code on Example 1, all 3 bags, and watch the halves grow.

[[visual:mirror-board-dry-run]]

Bag 1 adds `a`, then `r` to the left half and puts `d` in the middle: `ardra`. Bag 2 finds 2 odd counts and prints `-1` at once. Bag 3 adds `a`, `b` and `cc`, then puts the leftover `b` in the middle: `abccbccba`.

**Time complexity:** O(26 + L) per bag, where `L` is the number of letters in that bag. We look at 26 counts and write `L` characters. Over all bags that is O(26 · t + total letters), at most about 2.6 · 10^5 + 2 · 10^5 steps.

**Space complexity:** O(L) for the word we build.

**How would you write the checker?** This matters in every "print any answer" problem, because you need it to test your own construction. For each bag:

1. From the 26 counts, decide yourself whether a palindrome exists: at most 1 odd count. Do not trust the contestant's `-1`.
2. If the output is `-1`, accept only if none exists. If none exists, accept only `-1`.
3. Otherwise check that the token is only letters `a` to `z`, that its length is the bag's total, that each letter appears exactly `c` times, and that the word equals its reverse.
4. At the end, reject extra output.

Our `checker.py` does exactly that. A brute force that tries all orders on small bags is a second, independent check: it may print a different palindrome, and the checker accepts both.

Interesting observations:

- **Mirror pairs force parity.** Every letter in a pair comes 2 at a time, so counts are even except for the middle.
- **"At most 1 odd count" is both necessary and sufficient.** The invariant gives the `-1` rule; the recipe proves that every other bag works.
- **The order inside the left half is free.** That freedom is why so many answers are right.
- **Construction proofs have 2 parts:** the output has the property (it is a palindrome), and the output uses the input exactly (the letter counts match). Check both.

How we tested it:

- Bags where 2, 3, 7 or 26 counts are odd, all of which must print `-1`, catch the "at most 2" mistake.
- Bags with an odd total and 1 odd letter catch the "all counts even" belief.
- Bags whose odd letter has 3, 5 or 99999 copies catch the lost middle copy.
- Bags with 2 or more different letters in the half catch a copied instead of reversed right side.
- A bag with 200000 copies of 1 letter checks the longest output, and 10^4 small bags check the per-bag loop.

Common mistakes:

- Printing `-1` whenever any count is odd.
- Allowing 2 odd counts.
- Writing the left half twice instead of reversing it.
- Dropping the middle copy, or writing all copies of the odd letter in the middle.
- Reversing a StringBuilder in place and then using it twice.
- Comparing the output with the sample by eye and "fixing" a correct answer.

Related problems in this chapter: `zero-sum-distinct-values` (another "any valid list, or -1" construction, ruled by a different invariant), `array-with-mex-k` (build an array with a given missing number), and `coprime-seat-pairs` (pairs again, this time by parity of seat numbers).

Interview follow-ups:

- **What if you must print the smallest palindrome in dictionary order?** Our recipe already does: the left half goes from `a` to `z`, which is the smallest possible left half, and the left half decides the order.
- **What if you may remove letters, and want the longest palindrome?** Use all pairs, `2 · (c // 2)` copies of every letter, and add 1 middle letter if any count is odd.
- **What if you get a string instead of counts?** Count the letters first in O(n), then do the same.
- **What if the word must also not start with a given letter?** Choose the order of the left half so that letter is not first; it fails only if every pair is that letter.
- **How many different palindromes can you make?** Arrange the left half: the multinomial count of `(c_a // 2, c_b // 2, ...)`, since the right half and the middle are then forced.

**Revision card:** at most 1 odd count, or `-1`; left = `c // 2` copies of each letter; mid = the odd letter once; right = reverse of left; check counts and the reverse.

**When the output can be anything valid, find the invariant that every valid output must keep, then show a recipe that always meets it: the invariant gives you `-1`, the recipe gives you the answer.**
