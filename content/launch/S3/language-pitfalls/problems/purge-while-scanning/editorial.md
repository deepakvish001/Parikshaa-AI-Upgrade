## Problem

**Given `n` photo scores and a limit `t`, walk the album once from left to right and delete every photo whose score is below `t` or equal to the photo just before it in the album as it stands at that moment; print how many photos are left and their scores.**

```
Input:
8 4
6 2 6 8 8 5 3 5

Output:
3
6 8 5
```

The 2 is below 4, so it goes. After that, the first 6 stands right before the second 6, so the second 6 is a copy and goes too. The second 8 copies the first 8. The 3 is below 4. The last 5 then stands right after the kept 5, so it goes as well. Only 6, 8 and 5 are left.

## Understand The Problem

Let's not jump to code. The statement has 1 phrase that decides everything: "the photo just before it in the album as the album stands at that moment". Let's read the statement slowly and pull out every fact.

Break the statement into parts:

- **There is exactly 1 pass, from the first photo to the last.** Each photo is looked at once. We never go back to a photo we have already passed.
- **A photo goes for 1 of 2 reasons.** Its score is below `t`, or its score equals the score of its left neighbour.
- **The left neighbour is taken from the album as it is now, not as it was at the start.** When a photo is deleted, the 2 photos around it become neighbours. In the sample, the original neighbour of the second 6 is the 2. But the 2 was deleted a moment earlier, so the real neighbour is the first 6.
- **A score of exactly `t` is sharp.** Only scores strictly below `t` are blurry.
- **The output has 2 lines.** The count `k`, then the `k` scores. If nothing is left, the second line is the word `NONE`.

The shape of the solution, before we know it:

```
read n, t, scores -> 1 pass deciding keep or delete -> print the count and the album that is left
```

> **Note:** This chapter is about language traps. The logic here is short on purpose. The tempting wrong solutions do not fail on the logic. They fail because they delete from a list while they walk over that same list.

### Questions about the input

- How many photos? **Up to 4 · 10^5.** So an O(n^2) idea can reach about 8 · 10^10 steps, which is far too slow for 1 second.
- How big are the scores? **From 1 to 10^6.** Every value fits easily in an `int`. There is no overflow trap in this problem.
- Can `t` be larger than every score? **Yes.** Then every photo goes and we print `0` and `NONE`.

### Questions about the output

- What if the album ends up empty? **Print `0` on the first line and `NONE` on the second.** An empty second line would be a wrong answer.
- Are the kept photos printed in their original order? **Yes.** The pass never moves a photo. It only deletes.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small albums by hand, and watch what our hands do.

**Example 1:** `t = 4`, scores `6 2 6 8 8 5 3 5` → `6 8 5`.

**Why this example?** Every rule appears. A low photo (2, 3), a plain copy (the second 8), and 2 copies that only become neighbours after a low photo between them is deleted (the second 6 and the last 5).

**Example 2:** `t = 10`, scores `4 9 2 7` → `0` and `NONE`.

**Why this example?** The album becomes empty. This checks the special second line. It also shows that the very first photo can be deleted.

**Example 3:** `t = 3`, scores `5 5 5 1 5 6` → `5 6`.

**Why this example?** A chain of copies. The 2nd 5 copies the 1st. The 3rd 5 is compared with the album as it is now, where the 2nd 5 is already gone, so its neighbour is the 1st 5, and it goes too. Then the 1 goes, and the last 5 also touches the kept 5.

What did our hands do? When we reached a photo, every photo on its left was already decided. Some were kept, some were deleted for good. The deleted ones are no longer in the album. So the photo "just before it as the album stands" was always **the last photo we kept**. We never needed the original neighbour.

Observations:

- The pass only ever needs 1 earlier photo: the last kept one.
- A deleted photo never comes back and never matters again.
- If no photo has been kept yet, the current photo has no left neighbour, so only the `t` rule can delete it.

### Brute force

Let's first write something we are sure is correct. It does exactly what the statement says, on a real list.

```
album = the n scores
pos = 0
while pos < length of album:
    x = album[pos]
    if x < t or (pos > 0 and album[pos - 1] == x):
        delete album[pos]          # the next photo slides into pos, so pos stays
    else:
        pos = pos + 1
```

Look at the delete branch. After `del album[pos]`, the photo that was at `pos + 1` is now at `pos`. So we must not move `pos`. We move only after a keep. This is the heart of the whole problem, and the brute force gets it right.

Why is it slow? Deleting from the middle of an array list shifts every element after it 1 place left. If almost every photo is deleted from the front, the shifts add up to about `n^2 / 2` moves. With `n = 4 · 10^5` that is 8 · 10^10. We keep the brute force only as a checker for the small tests.

### Optimal

The observation says: compare with the last kept photo. So we do not delete at all. We build a new list of the photos that stay.

```
kept = empty list
for each score x, from left to right:
    if x < t:                          the photo is blurry, skip it
    else if kept is not empty and last of kept == x:   a copy, skip it
    else:                              append x to kept
print length of kept, then kept (or NONE)
```

Why is this correct? Think of the album the statement talks about. At the moment we reach photo `x`, the photos on its left that are still in the album are exactly the photos we have appended to `kept`, in the same order. So the photo just before `x` in the album is the last element of `kept`. Both rules then match the statement word for word. The photos on the right of `x` are not touched yet, so they are the same in both pictures. By induction over the pass, `kept` is the album at every step, and at the end it is the answer. Each photo costs O(1), so the pass is O(n).

Now the part this chapter is really about. Many people do not build a new list. They delete from the list they are walking over. That can be done right, but each language has a trap.

**The Java trap: `remove` inside for-each.** Here is the tempting wrong turn. A Java programmer reads the scores into an `ArrayList<Integer>` and writes the pass with a for-each loop:

```
int i = 0, last = -1;
for (int x : album) {
    if (x < t || x == last) album.remove(i);
    else { last = x; i++; }
}
```

The logic even tracks `last`, the last kept photo, and keeps `i` in step with the album. It looks careful. **But this gives the wrong answer!** In fact it does not give any answer. On sample 1 it stops with:

```
Exception in thread "main" java.util.ConcurrentModificationException
	at java.base/java.util.ArrayList$Itr.checkForComodification(ArrayList.java:1095)
```

A for-each loop over a list uses a hidden `Iterator`. The list keeps a counter of changes, and the iterator remembers the value it saw at the start. After `album.remove(i)`, the counters differ, so the next call to `next()` throws. The judge reports a runtime error.

It gets stranger. On the album `2 7 7 7` with `t = 1`, the first delete hits the 2nd last photo. The hidden iterator then checks `hasNext()`, which compares its position with the new, smaller size. They are equal, so the loop simply ends, with no exception. The last 7 is never looked at. The program printed `2 7 7`, while the right answer is `2 7`. So the same bug can crash or silently skip, depending on where the first delete falls. Our tests include both cases.

The safe Java forms: an explicit `Iterator` with `it.remove()`, which updates the iterator's own counter; `album.removeIf(...)`, when the rule depends only on the element itself; or, as in our reference, a new list or array.

> **Note:** `removeIf` does not fit this problem directly. Its test sees 1 element at a time, and our copy rule needs the last kept element. You can still use it with a variable outside the lambda, but a plain new list is clearer and just as fast.

**The index trap: `i++` after a delete.** A Java programmer who knows about for-each switches to an index loop:

```
for (int i = 0; i < album.size(); i++) {
    int x = album.get(i);
    if (x < t || (i > 0 && album.get(i - 1) == x)) album.remove(i);
}
```

There is no exception now. But after `album.remove(i)`, the next photo slides into position `i`, and the loop does `i++` anyway. So that photo is never checked. On sample 1 the 2 is removed, the second 6 slides into its place and is skipped, and the program prints `6 6 8 5 5`. A wrong answer. The fix is the brute force's rule: move on only after a keep.

**The C++ trap: `erase` without using its return value.** In C++ the same idea is written with iterators:

```
for (auto it = v.begin(); it != v.end(); ++it)
    if (*it < t || (it != v.begin() && *prev(it) == *it)) v.erase(it);
```

After `v.erase(it)`, the iterator `it` is invalid. Using it again, even for `++it`, is undefined behaviour. On our machine with GCC, a vector iterator happens to stay at the same address, which now holds the next photo, and `++it` jumps over it. Sample 1 printed `6 6 8 5 5`, the same wrong album as the Java index loop. On another compiler, or for a `list` or a `set`, it may crash instead. Never rely on what the undefined version does.

The rule is: `erase` returns an iterator to the element after the erased one. So write `it = v.erase(it);` and do **not** do `++it` in that same step:

```
for (auto it = v.begin(); it != v.end(); ) {
    if (bad) it = v.erase(it);
    else ++it;
}
```

`map` and `set` follow the same rule: `it = m.erase(it)` gives the next element in key order.

> **Note:** The same family of bugs appears when you add while looping. A `push_back` can move a vector's whole buffer to a bigger block, and then every iterator, pointer and reference into it is invalid. In Java, adding inside a for-each also throws `ConcurrentModificationException`. Loop by index and read the size again each step when the list can grow.

**The cost trap: correct, but too slow.** The loop with `it = v.erase(it)` is correct. Our tests still give it a time limit exceeded. On a vector, every `erase` shifts the whole tail 1 place left. When all 400000 photos are deleted from the front, that is about 8 · 10^10 moves. On our machine it took 6.2 s against a 1 s limit. Java's `ArrayList.remove` and Python's `del` shift the same way. For a vector, the fast ways are a new vector, as in our reference, or the erase-remove idiom with `remove_if`, which moves each kept element at most once.

**Python and JavaScript.** Both reference versions build a new list with `append` or `push`. Removing from a Python list while a `for` loop walks it does not raise an error at all. It silently skips the element after each removal, like the Java index loop. So the habit is the same in every language: do not change the list you are walking over.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Do we compare with the last **kept** photo, not with the original neighbour `a[i - 1]`?
- Is the test `x < t`, so a score equal to `t` stays?
- When nothing has been kept yet, do we skip the copy test?
- Is the second line `NONE` when the album is empty?
- Is there no `remove` or `erase` on the list we are walking?

[[code-tabs]]

The C++ code reads each score and either counts it as gone or does `kept.push_back(x)`. `kept.back()` is the photo just before. The Java code does the same with an `int` array and a `size` counter, so there are no `Integer` objects and no list changes at all. The Python version appends to a module-level list `kept`. Each version builds the whole output in 1 string and prints it once.

## Testing / Reflection

Let's run the code on sample 1 and watch the album grow.

[[visual:burst-dry-run]]

Photo 1 has score 6. Nothing is kept yet, and 6 is not below 4, so it stays. Photo 2 has score 2, below 4: deleted. Photo 3 has score 6. The last kept photo is 6, so it is a copy: deleted. Photo 4 has score 8 and stays. Photo 5 has score 8, a copy of the kept 8: deleted. Photo 6 has score 5 and stays. Photo 7 has score 3, below 4: deleted. Photo 8 has score 5, and the last kept photo is 5: deleted. The album left is `6 8 5`, so we print `3` and `6 8 5`.

Now compare the wrong ideas on the same input. Comparing with the original neighbour `a[i - 1]` would keep photo 3, because its original neighbour is the 2. It would keep photo 8 for the same reason. That gives `6 6 8 5 5`, the same as the skipping loops, by a different road.

**Time complexity:** O(n). Each photo is read once, and each step is 1 comparison and at most 1 `push_back`.

**Space complexity:** O(n) for the kept list. The input is read into memory once as well.

Interesting observations:

- **"As it stands now" means "the last kept one".** In a 1 pass filter, everything on the left is already final. That turns an in-place delete into a simple append.
- **The bug changes shape with the position.** In Java, `remove` inside for-each throws in most cases, but when the first delete hits the 2nd last element the loop ends quietly and skips the last one.
- **Undefined is not the same as "it worked on my machine".** The C++ `erase` without reassigning happened to skip 1 element with GCC. A different container or compiler can crash.
- **Correct and fast are 2 separate checks.** `it = v.erase(it)` fixes the logic but keeps the O(n) shift of every vector erase.

How we tested it:

- The brute force, which deletes in place exactly like the statement, checked every small test.
- Samples 1 and 3 have copies that only become neighbours after a delete, so comparing with `a[i - 1]` fails.
- Every sample deletes early in the album, so the Java for-each version throws at once.
- 1 edge test deletes the 2nd last photo first, which is the quiet skip case.
- The anti tests delete almost every photo from the front of 400000 or 300000 photos, which is too slow for any delete-in-place loop.
- Several tests delete everything, so the `NONE` line is checked, and 1 large test deletes nothing.

Common mistakes:

- Calling `list.remove` inside a Java for-each loop.
- Doing `i++` (or `++it`) right after a delete.
- Calling `v.erase(it)` and then using the old `it`.
- Comparing with the original neighbour instead of the last kept photo.
- Using `<=` instead of `<`, which deletes the photos with score exactly `t`.
- Printing an empty line instead of `NONE`.

Related problems in this chapter: `cascade-cleanup-stream` (closing a whole subtree without changing a set while you loop over it) and `lookup-without-insert` (a container that changes when you only meant to read it).

Interview follow-ups:

- **What if the album must be cleaned in place, with O(1) extra memory?** Use 2 indices on the same array. `w` is the next place to write. For each `r` from left to right, keep `a[r]` if it is at least `t` and (`w == 0` or `a[w - 1] != a[r]`), and then write it to `a[w]` and do `w++`. At the end, the first `w` elements are the album. Each element moves at most once, so it is O(n). In C++ you can finish with `v.resize(w)`.
- **What if the copy rule compares with the next photo instead of the previous one?** Walk from right to left and compare with the last kept photo on the right. The same idea works in the other direction.
- **What if the album is a `std::list` or a Java `LinkedList`?** Then a delete is O(1) once you stand on the node, so `it = lst.erase(it)` or `iterator.remove()` is fast. The iterator rules do not change.

**Revision card:** in a 1 pass filter, "the element just before, as the list stands" is the last element you kept, so append the kept ones to a new list. If you delete in place: Java uses `it.remove()` or `removeIf`, never `list.remove` inside for-each; C++ uses `it = v.erase(it)` with no `++it` in that step; an index loop moves on only after a keep. A vector erase shifts the tail, so many erases are O(n^2).

**Never change a list while you walk over it: keep the survivors in a new list, and compare with the last one you kept.**
