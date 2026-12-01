## Problem

**Riya has `n` stickers and Kabir has `m` stickers, each with a player id. A twin page needs 1 sticker from Riya and 1 from Kabir with the same id, and every sticker can be used on at most 1 page. Print the largest number of twin pages they can fill.**

```
Input:
5 6
4 7 4 9 4
4 9 9 4 4 2

Output:
4
```

Id 4: Riya has 3 copies and Kabir has 3, so 3 pages. Id 9: Riya has 1 and Kabir has 2, so only 1 page, because Riya's single 9 can be used once. Id 7 is only Riya's and id 2 is only Kabir's, so they make no page. In all `3 + 1 = 4` pages.

## Understand The Problem

Let's not jump to code. The words "each sticker used once" carry the whole problem, so let's read them slowly.

The story: Riya and Kabir in Kolkata both collect cricket stickers, and they are making a shared album. A **twin page** shows the same player twice: 1 sticker from Riya's pile and 1 from Kabir's pile, with the **same id**. A sticker that is glued on a page is gone.

The parts that matter:

- **A page pairs 1 sticker from each child,** never 2 from the same child.
- **The ids must be equal.**
- **Each sticker is used at most once.** If Riya has 1 sticker of id 9 and Kabir has 2, only 1 page with id 9 is possible.
- **We want the largest number of pages,** and we print only that number.

So for every id, the number of pages is limited by the child who has **fewer** copies of it. If Riya has `ra` copies of an id and Kabir has `kb`, that id gives **`min(ra, kb)` pages**. And different ids never compete for the same sticker, so the answer is the sum of `min(ra, kb)` over all ids.

The shape of the solution, before we know it:

```
count Riya's copies of every id -> count Kabir's copies -> for every id add the smaller count -> print
```

> **Note:** When a problem says "each item can be used once", ask: do the choices compete with each other? Here a sticker of id 4 can only ever go to a page of id 4, so the ids are independent and we can solve each id alone. When choices do compete, a simple sum of minimums is not enough.

### Questions about the input

- How many stickers? **Each child has from 1 to 10^5.** The lists can have different lengths.
- How big is an id? **From 1 to 10^9.** Too large for an array indexed by the id, so we use a map.
- Can ids repeat inside one list? **Yes, that is the point.** Repeats decide `min(ra, kb)`.
- Are the lists sorted? **No.**

### Questions about the output

- Can the answer be 0? **Yes,** when no id is in both lists.
- What is the largest answer? **At most `min(n, m)`,** because every page uses 1 sticker of each child. That is at most 10^5, so an `int` is enough.
- Is there a choice to make? **No.** For each id, taking `min(ra, kb)` pages is both possible and the most possible, so the answer is a single number.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** Riya `4 7 4 9 4`, Kabir `4 9 9 4 4 2` → 4.

**Why this example?** It has an id where both have the same count (4), an id where Kabir has more (9), and ids that only 1 child has (7 and 2). Every kind of id is there once.

**Example 2:** Riya `5 5 5`, Kabir `5 8` → 1.

**Why this example?** Riya has 3 copies of 5, Kabir only 1. The answer is 1, not 3. A program that lets Kabir's single 5 be used again and again prints 3 here.

**Example 3:** Riya `6 6 3 3`, Kabir `6 6 6 3 1` → 3.

**Why this example?** It limits from both sides: for id 6 Riya is short (2 against 3), for id 3 Kabir is short (2 against 1). A program that only checks "does the other child have this id at all?" prints 4, and one that counts the shared ids prints 2.

Let's start from index 0 on Example 1 and pair stickers by hand. Walk Kabir's list from the left and, for each sticker, look for an unused sticker of Riya's with the same id:

- Kabir's 4: Riya has an unused 4 (position 1). Use it. Pages 1.
- Kabir's 9: Riya has an unused 9 (position 4). Use it. Pages 2.
- Kabir's 9: Riya's only 9 is used. No page.
- Kabir's 4: Riya has an unused 4 (position 3). Use it. Pages 3.
- Kabir's 4: Riya has an unused 4 (position 5). Use it. Pages 4.
- Kabir's 2: Riya has no 2. No page.

4 pages, the same as the sum of minimums. That is the brute force: for each of Kabir's stickers, search Riya's whole list for an unused match.

Observations:

- **Only the counts per id matter,** not the positions. Which 4 of Riya's goes with which 4 of Kabir's changes nothing.
- **For every id the answer is `min(ra, kb)`,** and the ids add up.
- **Grabbing any match is safe.** When Kabir's sticker finds an unused copy in Riya's pile, using it can never hurt a later page, because only stickers of the same id could have used it, and they are all equal.
- **So we need counts per id, for numbers up to 10^9:** a hash map.

### Brute force

```
used = all false
pages = 0
for each sticker y of Kabir:
    for i = 1 to n:
        if not used[i] and a[i] == y:
            used[i] = true, pages = pages + 1, stop this search
print pages
```

Clearly correct, and it is our `brute.py`: each of Riya's stickers is marked when it is used, so nothing is used twice. But for each of Kabir's `m` stickers it may scan all `n` of Riya's. With `n = m = 10^5` and few matches that is about **10^10 steps**, far beyond 1 second.

### Optimal

The scan inside the brute force asks only 1 question: "how many unused copies of id `y` does Riya still have?" A map answers that in O(1).

So build `left[x]` = the number of Riya's stickers with id `x`, in 1 pass. Then walk Kabir's list. For a sticker with id `y`:

- if `left[y] > 0`, use 1 of Riya's copies: `left[y] = left[y] - 1` and `pages = pages + 1`;
- otherwise this sticker of Kabir's has no partner left, and we skip it.

This is the same greedy as the brute force, but the search is 1 map lookup instead of a scan.

Let's walk Example 1. Riya's counts: `left = {4: 3, 7: 1, 9: 1}`.

- Kabir's 4: `left[4] = 3 > 0`. Now `left[4] = 2`, pages 1.
- Kabir's 9: `left[9] = 1 > 0`. Now `left[9] = 0`, pages 2.
- Kabir's 9: `left[9] = 0`. Skip.
- Kabir's 4: `left[4] = 2 > 0`. Now `left[4] = 1`, pages 3.
- Kabir's 4: `left[4] = 1 > 0`. Now `left[4] = 0`, pages 4.
- Kabir's 2: 2 is not in the map, so `left[2]` is 0. Skip.

We print 4.

**Why is it correct?** Fix any id `x`. Riya has `ra` copies and Kabir has `kb`. Each of Kabir's copies takes 1 of Riya's while some are left, so the first `min(ra, kb)` of Kabir's copies make a page and the rest are skipped. Exactly `min(ra, kb)` pages for id `x`, which is the most possible for that id. Ids never touch each other's counts, so the total is the sum of `min(ra, kb)`, the largest possible.

There is a second way that some find clearer: build 2 maps, `ra` for Riya and `kb` for Kabir, then for every id in `ra` add `min(ra[x], kb[x])` (with 0 when `x` is not in `kb`). It does the same work. The 1-map version saves memory and is the "use it up" pattern you will meet again whenever a resource can be spent only once.

Which list should go into the map? Either works, because `min(ra, kb)` does not care about the order. But the map costs memory for every distinct id in it, so if 1 list is much shorter, count the shorter one and walk the longer one. With `n = m = 10^5` here it makes no difference, and our programs simply count Riya's list.

And when is a plain array better than a map? If the ids were at most, say, 10^6, an array `left[0..10^6]` of counts would do the same job without any hashing, and it would be several times faster. Here an id can be 10^9, and an array of 10^9 counts needs about 4 GB, far more than the 256 MB limit. That is the rule from the lesson: an array when the values are small and dense, a map when they are large or sparse. Sorting both lists, as the C program does, is the third option: no extra memory for a map, at the price of O(n log n) time.

Now the tempting wrong turns.

The first is to **use a set**. "Does Riya have this id?" sounds like a set question, so we put Riya's ids in a set and count Kabir's stickers whose id is in it. On Example 2 walking Kabir's list, it still prints 1. **But this gives the wrong answer!** On Example 1 it counts Kabir's 4, 9, 9, 4, 4: 5 pages, but Riya has only 1 sticker of id 9. A set remembers that an id exists, not how many copies are left. The lesson: when items get used up, you need counts, not presence.

The second is to **count the shared ids**: the size of the intersection of the 2 sets. On Example 1 the ids in both lists are 4 and 9, so it prints 2. But id 4 alone fills 3 pages. The lesson: "how many ids do they share" and "how many pairs can they make" are different questions; the second one needs the multiplicities.

The third is the **sorted walk that forgets to move both**. Sort both lists and walk them together like a merge: if the ids are equal, make a page; otherwise move the pointer with the smaller id. This is a good O(n log n) solution, and it is how our C program works. But if on equal ids you move only Riya's pointer, Kabir's sticker stays where it is and pairs with Riya's next copy too. On Example 2 that prints 3: Kabir's single 5 glued on 3 pages. Each page uses 1 sticker of **each** child, so both pointers must move.

> **Note:** A quick test for any "each item used once" solution: give 1 child many copies of an id and the other child just 1. The answer must be 1. Then swap the children. Both directions must give 1, and many wrong solutions fail only one of them.

**C++: Riya's counts in a map, used up by Kabir's stickers.**

```cpp
unordered_map<long long, int> left;
left.reserve(2 * n + 1);
for (long long x : a) left[x]++;
int pages = 0;
for (int j = 0; j < m; j++) {
    auto it = left.find(b[j]);
    if (it == left.end() || it->second == 0) continue;
    it->second--;
    pages++;
}
cout << pages << "\n";
```

We use `find` and not `left[b[j]]` for the check. `left[y]` would create an entry with count 0 for every id that Riya does not have, which is harmless for the answer but fills the map with useless keys.

**Java: the same with `merge` and `getOrDefault`.**

```java
HashMap<Long, Integer> left = new HashMap<>(2 * n + 1);
for (long x : a) left.merge(x, 1, Integer::sum);
int pages = 0;
for (int j = 0; j < m; j++) {
    int c = left.getOrDefault(b[j], 0);
    if (c == 0) continue;
    left.put(b[j], c - 1);
    pages++;
}
System.out.println(pages);
```

`merge(x, 1, Integer::sum)` puts 1 for a new key and adds 1 to an old one. `getOrDefault(y, 0)` returns 0 for an id Riya never had, so no `null` check is needed. The keys are `Long` and `b[j]` is a `long`, so they match.

## Writing The Solution

The plan: count Riya's copies, then let Kabir's stickers use them up. Sanity checks:

- Do you store a **count** per id, not just presence?
- Do you **decrease** the count when a page is made?
- Do you skip Kabir's sticker when the count is 0, without going negative?
- In a sorted walk, do **both** pointers move on equal ids?
- Is the answer 0 when no id is shared?

[[code-tabs]]

The Python, C++, Java and JavaScript programs build Riya's counts with a hash map and spend them while walking Kabir's list. The C program sorts both lists with `qsort` and walks them together, moving both pointers on equal ids and the smaller one otherwise.

## Testing / Reflection

Let's run the code on Example 1 and watch Riya's counts being used up.

[[visual:stickers-dry-run]]

Each of Kabir's stickers either takes 1 of Riya's remaining copies and makes a page, or finds none left and is skipped. The second 9 and the 2 are skipped; the other 4 stickers make 4 pages.

**Time complexity:** O(n + m) on average: 1 pass to count Riya's stickers and 1 pass over Kabir's, each step 1 map operation. For `n = m = 10^5` that is about 2 · 10^5 operations, against about 10^10 for the brute force. The sorting version is O(n log n + m log m).

**Space complexity:** O(n) for the map of Riya's ids.

Interesting observations:

- **Pairs across 2 lists by equal value = sum of `min` of the counts.** The child with fewer copies decides each id.
- **Independent ids make greedy safe.** Any unused match is as good as any other.
- **A set loses the multiplicity.** Use counts whenever items get used up.
- **Walking the shorter list is enough** for the sum of minimums, but walking either list gives the same answer.
- **The answer never passes `min(n, m)`.** That is a free sanity check on any output.

How we tested it:

- The brute force, marking used stickers one by one, checked every small test.
- Tests where 1 child has many copies of an id and the other has few catch the set lookup and the sorted walk that moves only 1 pointer, in both directions.
- Tests with ids that repeat on both sides catch counting distinct shared ids.
- Tests with odd ids for Riya and even ids for Kabir have answer 0.
- Tests where Kabir's list is Riya's list shuffled have answer `n`, the largest possible.
- Tests with `n = m = 10^5` and few matches make the brute force do about 10^10 steps.

Common mistakes:

- Using a set instead of a count map.
- Counting distinct shared ids.
- Forgetting to decrease the count, or letting it go negative.
- In the sorted walk, moving only 1 pointer on a match.

Related problems in this chapter: `matching-jersey-pairs` (pairs of equal values inside 1 list), `poster-words-from-clippings` (the same "use up the counts" idea with words, and an answer that names the first missing word), and `tiffin-pair-earliest` (pairs that add up to a target, with a map of first positions).

Interview follow-ups:

- **What if you also need the list of shared ids, each as many times as it pairs?** The same walk: append `y` to an output list every time a page is made.
- **What if there are 3 children and a page needs 1 sticker from each?** The answer for each id becomes `min` of 3 counts.
- **What if Riya's list is huge and does not fit in memory, but Kabir's does?** Count Kabir's list instead and stream Riya's through it. The sum of minimums does not care which side is counted.
- **What if a page needs 2 stickers of the same id from Riya and 1 from Kabir?** Then id `x` gives `min(ra / 2, kb)` pages, with integer division.

**Revision card:** count Riya's ids in `left`; for each of Kabir's ids `y`: if `left[y] > 0`, decrease it and add a page. Answer = sum of `min(ra, kb)` over ids. O(n + m). Traps: a set (no counts), distinct shared ids, a sorted walk that moves only 1 pointer.

**When each item can be used once, count it, spend it, and let the smaller pile decide.**
