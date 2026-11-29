## Problem

**A quiz night gives every team a name and a score, and a score can be negative. Print the name and score of the winner: the highest score, and on equal scores the name that comes first in dictionary order.**

```
Input:
5
meena 72
arjun 90
zoya 90
dev 65
bina 88

Output:
arjun 90
```

The highest score is 90. Both arjun and zoya have it, and arjun comes before zoya in the dictionary, so arjun wins.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** When there are 2 rules, ask which one is checked first. Here the score decides, and the name only breaks a tie. Mixing up that order is the most common bug in problems like this.

Break the statement into parts:

- **Each line is a pair:** a name and a score. The 2 values belong together.
- **Higher score wins.** This is the main rule.
- **On equal scores, the smaller name wins.** "Smaller" means dictionary order: `ab` comes before `abc`, and `abc` before `b`.
- **The reading order does not matter.** That is different from a "first one wins" rule.

The shape of the solution:

```
list of (name, score) pairs -> the one pair that is best by (score high, then name small)
```

### Questions about the input

- How many teams? **1 to 5 · 10^4.** So there is always a winner.
- What does a name look like? **1 to 8 lowercase letters.** Names may repeat.
- What scores are possible? **−10^9 to 10^9.** A 32-bit `int` holds them, but they can all be negative.

### Questions about the output

- What do we print? **One line: the name, a space, the score.**

## Coming Up With The Solution

Let's try some result sheets by hand.

**Example 1:** meena 72, arjun 90, zoya 90, dev 65, bina 88 → arjun 90.

**Why this example?** The tie at the top is between the first tied team read and a later one. A program that lets the later team replace the earlier one prints zoya.

**Example 2:** rohit −5, sunita −5, anil −7 → rohit −5.

**Why this example?** Every score is negative. A program that starts with a made-up best score of 0 never finds anyone better and prints nonsense.

**Example 3:** neel 100, abha 3, neel 100, kiran 99 → neel 100.

**Why this example?** abha has the smallest name but a tiny score. A program that compares names first picks abha. It also has the same team written 2 times, which must not confuse anything.

Observations:

- We can keep just one pair while we read: the best so far.
- A new pair replaces it if its score is higher, or if the scores are equal and its name is smaller.
- The best so far should start as the first real pair, not as a made-up one.

### Brute force

Put every pair in a list. Sort the list: higher score first, and on equal scores smaller name first. The first pair after sorting is the winner.

```
rows = all (name, score) pairs
sort rows by (score high to low, then name small to large)
print rows[0]
```

This is correct and simple. Sorting costs O(n log n), and we keep all n pairs in memory. For 5 · 10^4 pairs that is fast enough, but it does more work than needed: we sort everything just to find one pair.

### Optimal

Walk the list once and keep the best pair. The interesting part is how to write "better" so the rule lives in one place. Here a pair container helps.

In C++, `pair<A, B>` already knows how to compare: it compares `.first`, and only if those are equal does it compare `.second`. So we build a key `{-score, name}` for each line:

- A higher score gives a **smaller** `-score`, so it comes first.
- On equal scores, the smaller name comes first.

Now "better" is simply `key < best`. One `<` does both rules. The minus sign fits in `int` because scores are at least −10^9.

```
best = {-score0, name0}
for each next line:
    key = {-score, name}
    if key < best: best = key
print best.second, -best.first
```

In Java there is no `pair` class with this order. Our reference keeps each line in a `record Entry(String name, int score)` and gives it a method `beats(other)`: if the scores differ, the higher one wins; otherwise `name.compareTo(other.name) < 0`. Python gets the C++ behaviour for free, because tuples compare item by item too.

Now the tempting wrong turn. It feels natural to write the name first, `pair<string, int>{name, score}`, because the input has the name first. **But this gives the wrong answer!** Now the pair compares names first, and scores only for equal names. On example 3 it picks abha with 3 points. The order of fields inside a pair is the order of the rules.

> **Note:** `pair` and `tuple` compare left to right. Put the field that decides **first** on the left, and the tie breaker on the right. Flip the sign of a field when you want "larger wins" but use `<`.

The second trap is the tie direction. Writing `if (score >= best_score) best = this line` lets the **last** tied team win, whatever its name. On example 1 that prints zoya, not arjun. Equal scores must go to the name check.

> **Note:** In Java, never compare `String`s with `<` or `==`. Use `compareTo`. And if you store scores in a `List<Integer>`, compare them with `equals` or unbox them first: `==` on two `Integer` objects above 127 can be false even when the values match.

## Writing The Solution

Sanity checks first:

- Does the score decide first and the name only on a tie?
- Does `best` start as the first real pair?
- Is a later team with an equal score and a **larger** name ignored?
- Is the input read fast? C++ turns off sync; Java uses `BufferedReader` and `StringTokenizer`.

[[code-tabs]]

C++ uses `pair<int, string>` with the `{-score, name}` key. Java uses a `record` with a `beats` method, because records have no built-in order. Python uses a tuple key. C and JavaScript write the 2 conditions out by hand; `strcmp` in C and `<` on strings in JavaScript both give dictionary order for lowercase letters.

## Testing / Reflection

Let's run the code on the first sample. Watch zoya tie with arjun and fail to replace him.

[[visual:best-pair-dry-run]]

**Time complexity:** O(n · L), where L ≤ 8 is the name length: each line is compared once. The brute force was O(n log n · L) because of the sort.

**Space complexity:** O(1) besides reading: we keep only the best pair.

Interesting observations:

- **The order inside a pair is a priority list.** First field first, second field only on a tie.
- **A minus sign turns "largest" into "smallest".** That lets one `<` handle "high score, small name".
- **Ties decided by value, not by position**, do not care about reading order. Only the comparison matters.

Common mistakes:

- Putting the name first in the pair.
- Using `>=`, so the last tied team wins.
- Starting from a made-up best of 0 when scores can be negative.

Related problems in this chapter: `sort-pairs-by-second` (the same key idea used to sort a whole list) and `three-key-ranking` (a `tuple` with 3 rules).

Interview follow-ups:

- **What if the larger name should win a tie?** Then one `<` on `{-score, name}` no longer fits. Compare the scores first, and on a tie take the new line when `name > best_name`.
- **What if you must print the top 3 teams?** Sort all keys with `sort`, which uses the same pair order, and print the first 3. That is O(n log n).

**Revision card:** key = `{-score, name}` and keep the smallest; a pair compares `.first` then `.second`; Java has no pair order, so write `beats` with `compareTo`.

**Put the deciding rule first in the pair, and one comparison does the whole job.**
