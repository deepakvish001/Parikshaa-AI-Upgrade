## Problem

**Tags arrive one by one, mixed with questions `?`. For every `?`, print the `k` tags used most often so far, each with its count; equal counts go in alphabetical order. Print all tags if there are fewer than `k`, and `EMPTY` if there are none yet.**

```
Input:
10 2
chai
vada
chai
?
poha
vada
poha
?
idli
?

Output:
chai 2 vada 1
chai 2 poha 2
chai 2 poha 2
```

At the 1st `?`, chai has 2 posts and vada 1. At the 2nd, chai, poha and vada all have 2 posts. The tie goes by the alphabet, so the top 2 are chai and poha, and vada is left out. The new tag idli has only 1 post, so the 3rd answer does not change.

## Understand The Problem

This is a revision problem: the statement does not say which container to use. Let's read it slowly and list exactly what the program must do.

Break the statement into parts:

- **Counts are about everything so far.** At a `?`, we count every tag posted before it, not only the posts since the last `?`.
- **The order is "more posts first, then the alphabet".** 2 tags with the same count are ordered like words in a dictionary: `a` before `aa` before `ab` before `b`.
- **Each line shows at most `k` tags**, with their counts, as `tag count` pairs separated by spaces.
- **Fewer than `k` different tags?** Print all of them. **No tags yet?** Print `EMPTY`.
- **Posts and questions are mixed.** Counts keep changing between questions, so we cannot count once and answer everything at the end.

The shape of the solution, before we know it:

```
for each line:
    a tag -> add 1 to its count
    "?"   -> print the k best tags by (count desc, tag asc), or EMPTY
```

> **Note:** This problem has 2 jobs, and they need different tools. Job 1 is counting: "tag → how many posts". Job 2 is ordering: "which tags are the best right now". Most mistakes come from trying to do both with 1 container, or from redoing job 2 from scratch at every question.

### Questions about the input

- How many lines? **From 1 to 10^5.** Each is a tag or `?`.
- What is `k`? **From 1 to 10.** It is the same for every question.
- What is a tag? **1 to 8 lowercase letters.** So up to 10^5 different tags are possible.
- How many questions? The number of `?` lines times `k` is at most 5 · 10^4, which keeps the output small. But there can still be 5 · 10^4 questions when `k = 1`.
- How big can a count get? At most 10^5. It fits an `int` easily. But in Java it passes 127, and that matters, as we will see.

### Questions about the output

- How many lines? **1 per `?`.**
- What is on a line? Up to `k` pairs `tag count`, best first, or the word `EMPTY`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work a few small cases by hand.

**Example 1:** the sample above → `chai 2 vada 1`, then `chai 2 poha 2` 2 times.

**Why this example?** At the 2nd `?`, 3 tags are tied at 2 posts and only 2 fit. The answer depends only on the alphabet. A program that orders by count alone may print any 2 of the 3, and a program that reads ties in reverse prints `vada 2 poha 2`.

**Example 2:** `k = 3`, lines `?`, `zebra`, `apple`, `?` → `EMPTY`, then `apple 1 zebra 1`.

**Why this example?** The 1st question comes before any post, so the answer is `EMPTY`. At the 2nd, only 2 tags exist, fewer than `k = 3`, so both are printed, in alphabetical order since they are tied.

**Example 3:** `k = 2`, tag `y` posted 128 times, then tag `x` posted 128 times, then `?` → `x 128 y 128`.

**Why this example?** The counts tie at 128. In Java, comparing 2 `Integer` objects with `==` works up to 127 and fails from 128 on. With 127 posts each, a buggy Java program prints the right `x 127 y 127`. With 128 each, the same program prints `y 128 x 128`. Small tests never show this bug.

What did our hands do? We kept a tally: each tag with a count, adding 1 for each post. At a `?`, we looked for the biggest counts, broke ties by the alphabet, and read off the first `k`. The tally only changes by "+1 for 1 tag". So between 2 questions, the best list changes only a little, and only around the tags that were just posted.

Observations:

- Counting needs "find this tag's count fast", with any tag. That is a hash map.
- Ordering needs the tags sorted by (count descending, tag ascending), and only the first `k` of them, at every question.
- A post moves exactly 1 tag up in that order. Nothing else moves.

### Which tool and why

Let's compare the candidates for job 2, the ordering. Here `P` is the number of posts, `Q` the number of questions and `D` the number of different tags.

| Tool for the order | per post | per `?` | worst case here |
|---|---|---|---|
| sort all tags at every `?` | O(1) | O(D log D) | about 5 · 10^4 sorts of 5 · 10^4 tags |
| heap of size `k` over all tags at every `?` | O(1) | O(D log k) | about 2.5 · 10^9 steps |
| ordered set of (−count, tag), updated on every post | O(log D) | O(k) | fast |
| max-heap of (count, tag) with lazy delete | O(log P) | O(k log P) amortised | fast |

- **Sorting at every question** is the natural first idea, and it is correct. But the anti test has 5 · 10^4 different tags and then 5 · 10^4 questions. That is 5 · 10^4 full sorts. Far too slow.
- **A heap of size `k`** is the classic answer for "top `k` of a fixed list": walk all `D` tags once and keep the `k` best in a small heap. For 1 question that is great. But it still looks at every tag at every question, so it has the same problem as sorting.
- **An ordered set** of pairs (−count, tag) stays sorted while we change it. A post removes the tag's old pair and inserts the new one, in O(log D). A question walks the first `k` pairs, in O(k). This is the clean choice in C++ (`set<pair<int, string>>`) and Java (`TreeSet`).
- **A heap with lazy deletion** is the choice in Python and JavaScript, which have no ordered set. On every post we push a new entry (count, tag) and leave the old one in the heap. The old one is now "stale": its count is no longer the tag's real count. At a question we pop entries, throw away stale ones, keep the first `k` real ones, and push them back. Each stale entry is thrown away once, so this is fast too.

For job 1, the counting, a hash map is the right tool everywhere: C++ `unordered_map<string, int>`, Java `HashMap<String, Integer>`, a Python `dict`, a JavaScript `Map`.

> **Note:** "Top `k`" does not always mean "heap of size `k`". That heap is the best tool when the list is fixed and you ask once. When the counts keep changing and you ask many times, keep the whole order up to date instead, with an ordered set or a lazy heap, and each question costs only O(k).

### Brute force

First something we are sure is correct. Remember every post. At each `?`, count all the posts from scratch, sort the tags by (count descending, tag ascending), and print the first `k`.

```
posts = empty list
for each line:
    a tag -> append it to posts
    "?"   -> counts = tally of posts; sort by (-count, tag); print the first k, or EMPTY
```

This is clearly correct, and our `brute` checks the small tests with it. But each question recounts up to 10^5 posts. With 5 · 10^4 questions that is about 5 · 10^9 steps.

Keeping the counts in a hash map, and only sorting at each question, removes the recount. But the sort is still O(D log D) per question. That is our `wrong-sort-each`, and it runs far past its limit on the anti test.

### Optimal

Keep 2 containers side by side: a hash map `cnt` from tag to count, and an ordered set `board` of pairs (−count, tag).

```
cnt = empty hash map;  board = empty ordered set of (-count, tag)
for each line:
    a tag w -> c = cnt[w]
               if c > 0: remove (-c, w) from board
               cnt[w] = c + 1;  insert (-(c + 1), w) into board
    "?"     -> print the first k pairs of board as "tag count", or EMPTY if board is empty
```

Why is this correct? We keep 1 rule true after every line: "`board` holds exactly 1 pair for each tag posted so far, and that pair is (−its count, the tag)". A post of `w` changes only the count of `w`. So it removes the old pair of `w`, if there was one, and inserts the new pair. Every other pair is still right.

With the rule true, think about how pairs compare. A set of pairs compares the 1st parts first: −5 is smaller than −3, so a count of 5 comes before a count of 3. That is "more posts first". When the 1st parts are equal, it compares the tags, and a smaller tag comes first. That is "the alphabet". So the first `k` pairs of `board` are exactly the answer. If `board` has fewer than `k` pairs, we print them all.

A post costs 1 hash lookup and 2 set operations, O(log D). A question costs O(k). In total that is O(P log D + Q · k).

Now the tempting wrong turn. Writing −count feels clumsy, so many people store (count, tag) and read the set from the back with `rbegin()`. The largest count is at the back, so the biggest tags do come first. **But this gives the wrong answer!** Look at the 2nd question of Example 1. The set holds (2, chai), (2, poha) and (2, vada), in that order. Reading from the back gives vada, then poha. The answer is chai, then poha. Reading backwards reverses the tie order too, not only the count order. Storing −count keeps both orders the right way round.

The other famous trap is in Java, and it is our Example 3. Suppose the board entry keeps its count as an `Integer`, and the comparator is written like this:

```java
(a, b) -> a.c == b.c ? a.w.compareTo(b.w) : (a.c > b.c ? -1 : 1)
```

`a.c == b.c` on 2 `Integer` objects asks "are these the same object?", not "are these the same number?". Java keeps 1 shared `Integer` object for each value from −128 to 127. So for small counts, 2 equal counts happen to be the same object, and `==` is true. From 128 on, each boxing makes a new object. 2 counts of 128 are then 2 different objects, `==` is false, and the comparator says one is "bigger" when they are equal. The tie is never broken by the alphabet. Worse, `TreeSet.remove` uses the same comparator, so it can miss the old entry, and stale entries pile up. Use `int` fields, or compare with `a.c.equals(b.c)` or `Integer.compare(a.c, b.c)`.

Now let's look at each language.

**C++.** `unordered_map<string, int> cnt` counts. Here `cnt[w]` is exactly what we want: for a new tag it creates the count 0. Do remember the trap from the list, though: `cnt[w]` used only to *check* whether a tag exists also inserts it, which changes `size()` and can make a later loop wrong. Use `cnt.count(w)` or `cnt.find(w)` to check without inserting. The board is `set<pair<int, string>>`. `erase({-c, w})` removes 1 exact pair, and `insert` adds the new one. A range walk from `begin()` gives the order we need. The output goes into 1 `string`.

**Java.** `HashMap<String, Integer> cnt` counts, with `getOrDefault(w, 0)`. The board is a `TreeSet<Entry>`, where `Entry` has an `int c`, a `String w`, and a `compareTo` that uses `Integer.compare(o.c, c)` first and `w.compareTo(o.w)` second. Never change the count inside an entry that is already in the `TreeSet`. The set would not move it, and later searches would miss it. Remove the old entry and add a new one. The comparator `o.c - c` would also work here, since counts are at most 10^5, but subtraction can overflow for large values, so `Integer.compare` is the safe habit. Input is read line by line with a `BufferedReader`, and the output goes into a `StringBuilder`.

**Python.** A `dict` counts. Python has no ordered set, so the board is a `heapq` min-heap of (−count, tag), with lazy deletion. At a question, we pop until we have `k` real entries, skip any entry whose count is not the tag's current count, and push the real ones back.

**JavaScript.** A `Map` counts, and a small hand-written binary heap with lazy deletion keeps the order. Its "better" test is "larger count, or equal count and smaller tag". Strings compare with `<` in alphabetical order, which works here because every tag is lowercase.

**C.** There is no map or set. The reference reads all lines first, sorts the different tags and gives each its rank in the alphabet. A board entry then fits in 1 number: count · 2^17 plus a part that is larger for an earlier tag. A max-heap of these numbers, with lazy deletion, does the rest.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does a post remove the tag's old entry before adding the new one?
- Does the order put larger counts first, and smaller tags first among equal counts?
- Are counts compared as numbers, never as `Integer` objects with `==`?
- Does a question with fewer than `k` tags print them all, and with no tags print `EMPTY`?
- Does a question cost O(k), not a walk over every tag?
- Is all output collected in 1 buffer and printed once?

[[code-tabs]]

The C++ and Java code follow the plan line by line. A post looks up the old count, removes the old pair from the board, stores the new count, and inserts the new pair. A question walks the first `k` pairs of the board. C++ uses `unordered_map` and `set<pair<int, string>>` with −count, and 1 output `string`. Java uses `HashMap`, and a `TreeSet` of a small `Entry` class with an `int` count, and a `StringBuilder`. The Python version counts in a `dict` and keeps a lazy heap of (−count, tag).

## Testing / Reflection

Let's run the Python code on a small input with `k = 2`: chai, dosa, chai, `?`, idli, dosa, dosa, `?`. Watch the counts, the heap and the lines.

[[visual:trend-dry-run]]

The 3 posts give chai 2 and dosa 1, and each post pushes 1 entry. At the 1st `?`, the heap gives (−2, chai) and then (−1, chai). That 2nd entry is stale, because chai now has 2 posts, so it is skipped. Then comes (−1, dosa). The line is `chai 2 dosa 1`. Then idli gets 1 post and dosa reaches 3. At the 2nd `?`, the heap gives (−3, dosa), then (−2, chai), and the line is `dosa 3 chai 2`.

**Time complexity:** O(P log D + Q · k) with the ordered set, where `P` is the number of posts, `D` the number of different tags and `Q` the number of questions. Each post is 1 hash lookup and 2 set operations. Each question walks `k` pairs. With the lazy heap it is O((P + Q · k) log P): each pushed entry is popped at most once as stale, and each question pops and pushes back `k` real ones.

**Space complexity:** O(D) for the map and the set (O(P) for the lazy heap), plus the output.

Interesting observations:

- **2 jobs, 2 containers.** The hash map answers "what is this tag's count?", and the ordered set answers "who is on top?". Neither does both well.
- **Negating the count turns "descending" into "ascending"**, so the default order of pairs does the whole job, ties included.
- **`Integer ==` is a bug that hides below 128.** Tests with small counts pass. Only counts of 128 or more catch it.
- **Keeping the order up to date beats rebuilding it**, when there are many questions.

How we tested it:

- The brute force, which recounts and sorts at every question, checked every small test.
- Tests with many equal counts catch ordering by count alone and the reversed tie order.
- Tests where 2 tags tie at 128 or more catch the `Integer ==` comparator, while the same tests at 127 pass.
- A test with 5 · 10^4 different tags and then 5 · 10^4 questions makes the sort-at-every-question program run far past its limit.
- Questions before any post, and with fewer than `k` tags, check `EMPTY` and the short lines.

Common mistakes:

- Ordering by count only, so ties come out in any order.
- Reading a set of (count, tag) from the back, which reverses the ties.
- Comparing `Integer` counts with `==` in Java.
- Changing an object's key while it sits inside a `TreeSet`.
- Using `cnt[w]` in C++ only to check whether a tag exists.
- Sorting every tag, or scanning every tag with a heap, at every question.

Related problems in this chapter: `merged-distinct-list` (another "which container?" problem, with an ordered set kept up to date as values arrive) and `plate-stack-max` (another case where the first tool people reach for, a heap, is not the best one).

Interview follow-ups:

- **What if there is only 1 question, at the very end?** Then count with a hash map and pick the top `k` with a heap of size `k` (or `partial_sort` in C++): O(D log k) once.
- **What if a post can be deleted?** The same plan works with −1 instead of +1: remove the old pair, insert the new one, and drop the tag when its count reaches 0.
- **What if `k` is large, like 10^5?** Then each answer is long anyway. The ordered set still costs only O(k) per question, which is the size of the answer.

**Revision card:** for "top `k` by count, ties alphabetical, with counts that keep changing", use 2 containers: a hash map tag → count, and an ordered set of (−count, tag), C++ `set<pair<int, string>>` or a Java `TreeSet` with `Integer.compare`. A post removes the old pair and inserts the new one, O(log D); a question walks the first `k`, O(k). Never compare `Integer` with `==`, and never read a (count, tag) set backwards to get "descending".

**Count with a hash map, order with a sorted set, and keep the order up to date instead of rebuilding it.**
