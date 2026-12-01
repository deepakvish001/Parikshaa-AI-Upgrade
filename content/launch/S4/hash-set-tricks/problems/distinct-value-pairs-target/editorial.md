## Problem

**Given the numbers on `n` cards and a target `T`, count the different pairs of numbers `{u, v}` with `u ≤ v` and `u + v = T` that 2 different cards can make. A pair of a number with itself needs 2 cards with that number.**

```
Input:
7 6
1 5 3 3 7 -1 5

Output:
3
```

The 3 jodis are `{1, 5}`, `{3, 3}` and `{-1, 7}`. The pair `{1, 5}` can be made with either card showing 5, but it is 1 pair of numbers, so it counts once. `{3, 3}` is allowed because there are 2 cards showing 3.

## Understand The Problem

Let's not jump to code. A pair-sum problem looks familiar, and that is exactly why it is easy to answer a slightly different question by mistake. So let's read the statement slowly and mark the parts that decide the answer.

- **We count pairs of numbers, not pairs of cards.** If 3 cards show 1 and 2 cards show 5, there are 6 ways to pick 2 cards that add up to 6, but only 1 jodi: `{1, 5}`.
- **A jodi has no order.** `{1, 5}` and `{5, 1}` are the same jodi. Writing it with `u ≤ v` is just a way to name it once.
- **A jodi uses 2 different cards.** `{3, 3}` needs 2 cards with 3. One card with 3 cannot pair with itself.
- **The numbers can be negative or 0, and so can `T`.** `{-1, 7}` is a jodi for `T = 6`, and `{0, 0}` is a jodi for `T = 0` when there are 2 zeros.
- **The answer can be 0.** If no 2 cards add up to `T`, print 0.

> **Note:** In an interview, the first question for any "count the pairs" task is "pairs of what?". Pairs of positions, pairs of values, ordered or unordered: each one is a different problem with a different answer. Ask before you code.

The shape of the solution, before we know it:

```
read n, T and the n numbers -> count the different jodis -> print 1 number
```

### Questions about the input

- How many cards? **From 1 to 2 · 10^5.** With 1 card the answer is 0.
- How big is a number? **From -10^9 to 10^9.** It can be 0 or negative.
- How big is `T`? **From -2 · 10^9 to 2 · 10^9.** That is exactly the range of a sum of 2 cards.
- Can numbers repeat? **Yes,** any number of times. This is the heart of the problem.
- Are the cards in any order? **No.** They come as they come, not sorted.

### Questions about the output

- What do we print? **1 integer, the number of different jodis.**
- How big can it get? Every jodi uses a different smaller number `u`, and the larger number `v = T - u` is fixed by `u`. So 2 jodis never share a number, and there are at most `n / 2` of them: **at most 10^5.** That fits in an `int`.
- Is there any overflow risk? **Yes, in the middle of the work.** The partner of `x` is `T - x`. With `T = 2 · 10^9` and `x = -10^9` it is `3 · 10^9`, which is more than `2,147,483,647`, the largest `int`. So `T`, the card numbers and `T - x` should be 64-bit: `long long` in C++, `long` in Java.

Now we know exactly what to count. Let's find a way to count it.

## Coming Up With The Solution

Let's try a few small decks by hand.

**Example 1:** Sample 1, `T = 6`, cards `1 5 3 3 7 -1 5` → `3`.

**Why this example?** It has everything at once: a jodi of 2 different numbers (`{1, 5}`), a jodi of a number with itself that is allowed (`{3, 3}`, 2 copies), a jodi with a negative number (`{-1, 7}`), and a repeated jodi (the second 5 makes `{1, 5}` again). It is small enough to keep in your head.

**Example 2:** Sample 2, `T = 10`, cards `5 4 6 6` → `1`.

**Why this example?** The number 5 is its own partner, `5 + 5 = 10`, but only 1 card shows 5. So `{5, 5}` is **not** a jodi. Meanwhile `{4, 6}` can be made 2 ways (with either 6) and still counts once. The answer is 1.

**Example 3:** Sample 3, `T = -4`, cards `1 2 3` → `0`.

**Why this example?** No 2 cards add up to `T`. The answer is 0, and the code must print 0, not nothing.

**Example 4:** `T = 0`, cards `0 0 3 -3` → `2`.

**Why this example?** Both kinds of jodi appear: `{0, 0}` from 2 zeros, and `{-3, 3}` from 2 different numbers. It is small, but it breaks one popular shortcut that we will meet below.

Let's start from card 0 and do Example 1 by hand, the way a person would. A person keeps a list of the numbers already seen, and for each new card asks "is my partner already on the list?".

- Card 0 shows 1. Its partner is `6 - 1 = 5`. Seen so far: nothing. No jodi. Now seen = {1}.
- Card 1 shows 5. Its partner is `6 - 5 = 1`. 1 is seen. **Jodi `{1, 5}`.** Seen = {1, 5}.
- Card 2 shows 3. Its partner is `6 - 3 = 3`. 3 is not seen yet (this card is not "seen" until we finish with it). No jodi. Seen = {1, 5, 3}.
- Card 3 shows 3. Its partner is 3, and 3 is seen: the earlier card. **Jodi `{3, 3}`.** Seen stays {1, 5, 3}.
- Card 4 shows 7. Its partner is `6 - 7 = -1`. Not seen. Seen = {1, 5, 3, 7}.
- Card 5 shows -1. Its partner is `6 - (-1) = 7`. Seen. **Jodi `{-1, 7}`.** Seen = {1, 5, 3, 7, -1}.
- Card 6 shows 5. Its partner is 1, seen. The jodi is `{1, 5}` again. **We already have it,** so the count stays 3.

The answer is 3.

Observations:

- **"Is my partner already there?" is a set question.** We only need to know whether a number was seen, not how many times or where.
- **Checking before adding solves `{x, x}` for free.** When card `i` asks for its partner, the set holds only the cards before it. So a number finds itself only if an earlier card has the same number: exactly the "2 copies" rule.
- **The same jodi can be found many times.** Card 6 found `{1, 5}` again. So we need a second set: the jodis already found.
- **A jodi is named by its smaller number.** Once `T` is fixed, `u` decides `v = T - u`. So the pair `{u, v}` can be stored as the single number `min(u, v)`. This is a pair key, like `x * BIG + y` from the lesson, but here the pair is so tied together that 1 number is already a unique name.

**A wrong turn first.** The quickest idea is: "put all the numbers in a set, then for each number `x` in the set, check whether `T - x` is in the set too, and count it when `x ≤ T - x`." Try Example 2: the set is {5, 4, 6}. For `x = 4`, `T - x = 6` is in the set: count 1. For `x = 5`, `T - x = 5` is in the set (it is `x` itself!): count 2. **But this gives the wrong answer!** The answer is 1, because only 1 card shows 5. A set of all numbers has forgotten how many cards showed each number, so it cannot tell "5 once" from "5 twice". **Lesson: when a number can be its own partner, the check must not let a card pair with itself. Either check before you insert, or keep counts.**

**A second wrong turn.** "Count the pairs with a counting map, like in the pair-sum problem: for each card, add the number of earlier cards that show its partner." On the deck `1 1 1 5 5 5` with `T = 6`, every 5 meets 3 earlier 1s, so this gives 9. **But this gives the wrong answer!** The question asks for different pairs of numbers, and there is only 1: `{1, 5}`. **Lesson: "how many pairs of cards" and "how many different pairs of numbers" are different questions. Copies multiply the first and do not change the second.**

**A third wrong turn.** "Use a count map. For each different number `x`, check if its partner is there (2 copies if `x` is its own partner). Every jodi `{u, v}` is found twice, once from `u` and once from `v`, so divide by 2." On Example 4, the different numbers are 0, 3, -3. 0 is its own partner with 2 copies: hit. 3 finds -3: hit. -3 finds 3: hit. That is 3 hits, and `3 / 2 = 1`. **But this gives the wrong answer!** The answer is 2. The jodi `{0, 0}` is found only once, from its single number, so halving cuts it in half. **Lesson: before you divide by 2 "because of symmetry", check that every item really is counted twice. The middle case, `u = v`, often is not.**

### Brute force

The plain way follows the statement word for word: try every pair of different cards, and keep the pairs of numbers that add up to `T` in a set, so each jodi is kept once.

```
jodis = empty set of pairs
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        if a[i] + a[j] == T:
            add (min(a[i], a[j]), max(a[i], a[j])) to jodis
print size of jodis
```

It is clearly correct: `i < j` means 2 different cards, so `{3, 3}` is found only when there are 2 threes, and the set of `(smaller, larger)` pairs removes repeats.

How slow is it? It checks `n(n - 1) / 2` pairs. For `n = 2 · 10^5` that is about `2 · 10^10` checks. Even at 10^9 simple steps per second that is 20 seconds, against a limit of 1 second. Our C++ version of it runs far over the limit on the large tests. It is a fine checker for decks of a few thousand cards.

Where is the waste? For each card `i` the inner loop scans all the other cards to answer 1 question: "is the number `T - a[i]` among them?". A hash set answers that question in O(1) on average.

### Optimal

Walk the cards once, keeping 2 sets.

- `seen`: the numbers on the cards before the current one.
- `found`: the jodis found so far, each stored as its smaller number.

For each card `x`:

1. Compute the partner `need = T - x`, in 64 bits.
2. If `need` is in `seen`, the jodi `{x, need}` exists. Add `min(x, need)` to `found`. If it is already there, the set ignores the copy.
3. Add `x` to `seen`. This comes **after** the check, so a card never pairs with itself.

The answer is the size of `found`.

Let's walk Example 4 with this plan, `T = 0`, cards `0 0 3 -3`:

| card | x | need | need in seen? | found after | seen after |
|---|---|---|---|---|---|
| 0 | 0 | 0 | no | {} | {0} |
| 1 | 0 | 0 | yes | {0} | {0} |
| 2 | 3 | -3 | no | {0} | {0, 3} |
| 3 | -3 | 3 | yes | {0, -3} | {0, 3, -3} |

`found` has 2 entries: the jodi named 0 is `{0, 0}`, and the jodi named -3 is `{-3, 3}`. The answer is 2, and nothing was halved.

And Example 2, `T = 10`, cards `5 4 6 6`: card 0 (5) needs 5, and `seen` is empty, so no jodi. Card 1 (4) needs 6, not seen. Card 2 (6) needs 4, seen: `found = {4}`. Card 3 (6) needs 4 again: `found` stays `{4}`. The single 5 never finds a partner, because when it looked, it was not in `seen` yet, and no later card shows 5. The answer is 1.

**Why is it correct?** Take any jodi `{u, v}` that exists: there are 2 different cards `i < j` with `a[i] + a[j] = T`. When the loop reaches card `j`, card `i` is already in `seen`, and `T - a[j] = a[i]`, so the check succeeds and `min(u, v)` goes into `found`. So every real jodi is in `found`. In the other direction, something goes into `found` only when a card meets an earlier card with the partner number: 2 different cards, so it is a real jodi. And 2 different jodis have different smaller numbers, because the smaller number fixes the other one as `T - u`. So the size of `found` is exactly the number of jodis.

**A picture that helps.** Draw the number line and fold it at `T / 2`. Every number lands on top of its partner: for `T = 6`, 1 lands on 5, -1 lands on 7, and 3 lands on itself, because 3 sits exactly on the fold. A jodi is a fold point where both sides have a card. Away from the fold, "both sides" means 2 different numbers, so 1 card on each side is enough. On the fold itself, both sides are the same number, so it needs 2 cards. Naming each jodi by its smaller number is the same as naming it by the side of the fold that is left of `T / 2`, or on it. That is why `min(x, need)` never gives 2 names to 1 jodi.

> **Note:** The order "check, then insert" is the whole trick for `{x, x}`. Swap the 2 lines and a single card with `x = T / 2` finds itself in `seen` and becomes a fake jodi. Many pair problems hide the same trap, so make "check before insert" a habit.

**C++.**

```cpp
unordered_set<long long> seen, found;
for (int i = 0; i < n; i++) {
    long long x = a[i];
    long long need = t - x;
    if (seen.count(need)) found.insert(x < need ? x : need);
    seen.insert(x);
}
cout << found.size() << '\n';
```

`seen.count(need)` is 1 or 0 for an `unordered_set`, so it works as "is it there?". Calling `reserve` before the loop avoids rehashing while 2 · 10^5 numbers go in.

**Java.**

```java
HashSet<Long> seen = new HashSet<>(), found = new HashSet<>();
for (int i = 0; i < n; i++) {
    long x = a[i];
    long need = t - x;
    if (seen.contains(need)) found.add(Math.min(x, need));
    seen.add(x);
}
System.out.println(found.size());
```

Java boxes each `long` into a `Long` object for the set. That is slower than C++, but 2 · 10^5 numbers are still well within the 2 second limit. The partner must be computed as a `long`: `t - x` with `int` would wrap for `T = 2 · 10^9` and `x = -10^9`.

**Other ways to count, and the trade-off.**

- **A count map over the different numbers.** Count each number, then for each different number `u` check its partner `v = T - u`: count it when `u < v` and `v` is present, or when `u = v` and the count of `u` is at least 2. Using `u < v` (instead of halving) makes each jodi counted once from its smaller end. Also O(n), and it shows the "2 copies" rule in plain sight.
- **Sort, then 2 pointers.** Sort the numbers. Put `lo` at the start and `hi` at the end. If `a[lo] + a[hi]` is too small, move `lo` right; if too big, move `hi` left; if equal, count 1 jodi and skip every copy of both numbers. Because `lo < hi` are different positions, `{x, x}` is counted only when there are 2 copies. This is O(n log n) and needs no hashing at all, which is why our C solution uses it: C has no built-in hash set.
- **The 2 pointers on Example 1.** Sorted, the cards are `-1 1 3 3 5 5 7`. First `-1 + 7 = 6`: jodi 1, and both ends move past their copies. Now `1 + 5 = 6`: jodi 2, and `lo` skips the 1 while `hi` skips both 5s. Now `lo` and `hi` stand on the 2 threes, at different positions: `3 + 3 = 6`, jodi 3. The pointers meet and the walk ends with 3, the same answer.
- **Which one to pick?** Hashing is O(n) on average and keeps the cards in their order, which matters when the question also asks "which card first". Sorting is O(n log n), has no bad cases, uses no extra hash memory, and lists the jodis in order for free. For counting, both are fine at 2 · 10^5. Knowing both is the point: when hashing is awkward (C, or numbers that are hard to hash), sorting is the backup.

**Complexity boxes.** The brute force is O(n²). What could be better? O(n log n) means sorting, and we just saw that it works. O(n) means 1 pass with O(1) work per card, which a hash set gives on average. We cannot do better than O(n), because every card has to be read: a single unread card could complete a jodi.

## Writing The Solution

The plan is short, so the code is short. Sanity checks first:

- Is `need = T - x` computed in 64 bits?
- Is the check `need in seen` done **before** `x` goes into `seen`?
- Is each jodi stored once, as its smaller number, so repeats do not add to the count?
- Is the answer the size of `found`, not the number of successful checks?
- With 1 card, or with no jodi, does the code print 0?
- Is the input read fast? 2 · 10^5 numbers need `ios::sync_with_stdio(false)` in C++ and the small `In` reader in Java.

**Test it against the brute force.** A stress test is the fastest way to trust a counting solution. Make random decks with 1 to 10 cards and numbers from -5 to 5, choose `T` as the sum of 2 random cards (so jodis exist), and compare the fast answer with the brute force. With such small numbers, copies and `x = T / 2` show up all the time, so the 3 wrong turns above are caught in a few tries.

[[code-tabs]]

The C++, Java, Python and JavaScript versions are the same loop with 2 sets. The C version sorts and walks 2 pointers instead, because C has no built-in hash set; it gives the same answers and is a good example of the trade-off from the section above. JavaScript numbers are 64-bit floats that hold every whole number up to about 9 · 10^15 exactly, and our numbers stay below 3 · 10^9 in size, so plain numbers are safe in its `Set`.

## Testing / Reflection

Let's run the code on Sample 1. We watch each card ask for its partner, and the 2 sets grow.

[[visual:distinct-value-pairs-target-dry-run]]

The jodis are found at the cards 5, 3, -1 and the last 5. The last one is `{1, 5}` again, so `found` stays at 3 numbers: 1, 3 and -1. The program prints 3.

**Time complexity:** O(n) on average: each card does 1 lookup and at most 2 inserts in a hash set, each O(1) on average. For `n = 2 · 10^5` that is a few hundred thousand set operations, against about `2 · 10^10` checks for the brute force.

**Space complexity:** O(n) for the 2 sets. `seen` holds at most `n` numbers, and `found` at most `n / 2`.

Interesting observations:

- **Check, then insert.** The order of 2 lines decides whether a card can pair with itself.
- **A pair can sometimes be named by 1 number.** When `u + v = T` is fixed, `min(u, v)` is a unique name for `{u, v}`. In general a pair needs a pair key (`set<pair>` or `x * BIG + y`), but always ask whether the pair is already fixed by one part.
- **Copies change the card count, not the number count.** A jodi made 6 ways is still 1 jodi.
- **Halving is risky.** The `u = v` jodi is seen from 1 end only.
- **Sorting is a real alternative.** O(n log n) with no hashing, and in C it is the natural choice.

How we tested it:

- The brute force over all pairs of cards checked every small test.
- Decks where `T / 2` is on exactly 1 card catch the "set of all numbers" shortcut.
- Decks with many copies, like `1 1 1 5 5 5`, catch counting pairs of cards.
- Decks with a real `{x, x}` jodi next to ordinary jodis catch dividing by 2.
- `T = 2 · 10^9` with `x = -10^9` makes `T - x = 3 · 10^9`, which does not fit in an `int`.
- A deck of 1.3 · 10^5 different numbers where every number has a partner gives the largest answer.
- 2 · 10^5 cards with short numbers and many jodis catch the O(n²) double loop.

Common mistakes:

- Putting `x` into the set before checking for its partner.
- Counting pairs of cards (with a count map) instead of different pairs of numbers.
- Dividing by 2 when the `{x, x}` jodi is counted once.
- Computing `T - x` in a 32-bit `int`.
- Counting every successful check instead of the size of `found`.

Related problems in this chapter: `next-number-present-count` (another "is the partner there?" question, with the partner `x + 1`), `in-two-of-three-registers` (sets per list, and when sorting is the better tool) and `close-readings-nearby` (a set that only holds a window of recent cards).

Interview follow-ups:

- **What if we must print the jodis, not count them?** Store them in `found` and sort `found` at the end, or use the sorted 2-pointer method, which finds them in increasing order of `u`.
- **What if the question is pairs of cards?** Then copies matter: use a count map and add, for each card, the count of earlier cards with the partner number. The answer can then reach about `n² / 2` and needs 64 bits.
- **What if the target is a difference, `v - u = D`?** The partner of `x` is `x + D` (or `x - D`). For `D = 0`, the same "2 copies" rule appears.
- **What if there are many targets, one per question?** Sort once and run 2 pointers per question, O(n) each; or, when the numbers are few, precompute the answer for every possible sum.
- **What if an adversary chooses the numbers to slow down your hash set?** Use a sorted method, or a hash with a random seed. For learning purposes the plain set is fine.

**Revision card:** walk the cards; `need = T - x` in 64 bits; if `need` is in `seen`, add `min(x, need)` to `found`; then add `x` to `seen`; print the size of `found`. O(n) average. Traps: inserting before checking, counting card pairs, halving, `int` overflow.

**When a pair can be made from one item twice, check the set before you insert, and decide what "different pairs" means before you count them.**
