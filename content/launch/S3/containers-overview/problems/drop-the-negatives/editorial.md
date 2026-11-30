## Problem

**A shop ledger has `n` entries in order. A negative entry is a refund. Print the ledger without the refunds, keeping the order of the rest (0 stays), or `NONE` if nothing is left. Then print how many entries were removed.**

```
Input:
6
12 -3 0 7 -8 5

Output:
12 0 7 5
2
```

-3 and -8 are refunds, so they go. 12, 0, 7 and 5 stay in the same order, and 2 entries were removed.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** "Remove some items from a list" sounds like the simplest task there is. It is also where many programs crash or slow down, because the list changes under the loop that walks it.

Break the statement into parts:

- **Remove every negative number.** 0 is not negative, so it stays.
- **Keep the order** of everything that stays.
- **Print 2 lines:** what is left (or `NONE`), and the count removed.

The shape of the solution:

```
list of numbers -> the same list with the negatives gone, plus a count
```

### Questions about the input

- How many entries? **1 to 10^5.**
- How big? **−10^6 to 10^6.** A 32-bit `int` is enough.
- Can 2 refunds be next to each other? **Yes**, and this matters a lot.

### Questions about the output

- What if every entry is a refund? **Print `NONE`** on the first line, then n.

## Coming Up With The Solution

Let's clean some ledgers by hand.

**Example 1:** 12 −3 0 7 −8 5 → `12 0 7 5`, removed 2.

**Why this example?** It has a 0, which must stay, and refunds that are not next to each other.

**Example 2:** 4 −1 −2 9 −6 → `4 9`, removed 3.

**Why this example?** −1 and −2 are next to each other. This is the case that breaks the "delete as you walk" loop below.

**Example 3:** −5 −5 −5 → `NONE`, removed 3.

**Why this example?** Everything goes. The first line must say `NONE`, not stay empty.

Observations:

- Whether an entry stays depends only on that entry, not on its neighbours.
- So one walk over the list is enough to decide everything.
- The hard part is not the decision. It is changing the list safely.

### Brute force

Search the list for the first negative number and delete it. Repeat until no negative is left.

```
removed = 0
while the list has a negative:
    j = index of the first negative
    delete a[j]
    removed = removed + 1
```

This is correct. But every search starts again from the front, and every delete shifts the rest of the list. With 10^5 refunds that is about 10^10 steps.

### Optimal

Do not delete one by one. Decide for each entry whether it stays, and **move the ones that stay forward** in a single pass. This is what each language gives us:

- **C++: the erase-remove idiom.** `remove_if(a.begin(), a.end(), isNegative)` walks the vector once and copies every kept number to the next free place at the front, in order. It does not change the size; it returns an iterator to the new logical end. Then `a.erase(newEnd, a.end())` cuts off the leftover tail. Both steps together are O(n). The count removed is `a.end() - newEnd`, taken before the erase.
- **Java: `removeIf`.** `list.removeIf(x -> x < 0)` does the same single pass on an `ArrayList`: O(n).
- **Or build a new list.** Walk the old one and append each kept number to a fresh list. Python and JavaScript do this (a loop with `append`, or `filter`). It costs O(n) extra memory, which is fine here.

```
kept = empty list, removed = 0
for each x in a:
    if x >= 0: kept.append(x)
    else:      removed = removed + 1
print kept (or NONE), then removed
```

Now the tempting wrong turn. Why not walk with an index and delete on the spot? `for (i = 0; i < a.size(); i++) if (a[i] < 0) a.erase(a.begin() + i);` **But this gives the wrong answer!** When `a[i]` is erased, the next number slides into position `i`. Then `i++` jumps past it, and it is never checked. On example 2, −1 is erased, −2 slides into its place and is skipped, so the output still contains −2. Every erase also shifts the whole tail, so this loop is slow as well.

Step by step on 4 −1 −2 9 −6: at i = 0, 4 stays. At i = 1, −1 is erased and the list becomes 4 −2 9 −6. Now i = 2 looks at 9, so −2 at index 1 is never seen. At i = 3, −6 is erased. The loop prints `4 -2 9` and says 2 were removed, but the right answer is `4 9` and 3.

> **Note:** If you really must erase by index while walking, either walk **backwards** (from the end to the front), or do `i++` only when you did **not** erase. Erase-remove is shorter and faster than both.

Java has its own version of this trap, and it crashes instead. Writing `for (Integer x : list) if (x < 0) list.remove(x);` changes the list behind the back of the hidden iterator that the for-each loop uses. On its next step the iterator sees the change and throws `ConcurrentModificationException`. The program stops with a runtime error.

> **Note:** In Java, the only safe ways to remove while walking are `Iterator.remove()` and `removeIf`. `Iterator.remove()` is correct, but on an `ArrayList` each call shifts the tail, so many removals cost O(n²). `removeIf` closes all the gaps in one pass.

## Writing The Solution

Sanity checks first:

- Does 0 stay?
- Is the order of the kept entries unchanged?
- Is the first line `NONE` when nothing is left?
- Is nothing deleted inside a loop that walks the same list?

[[code-tabs]]

C++ uses `remove_if` and `erase` on a `vector<int>`. Java reads with `StreamTokenizer` into an `ArrayList<Integer>` and calls `removeIf`. Python builds a new list in a loop, JavaScript uses `filter`, and C does the erase-remove idea by hand with a write index `w`.

## Testing / Reflection

Let's run the code on the second sample, 4 −1 −2 9 −6. Watch −1 and −2 both get dropped, even though they are neighbours.

[[visual:drop-negatives-dry-run]]

**Time complexity:** O(n): every entry is looked at once and moved at most once. The brute force was O(n²).

**Space complexity:** O(1) extra for erase-remove and `removeIf`; O(n) for the version that builds a new list.

Interesting observations:

- **Deleting one by one is the slow way.** Each delete in a vector shifts the tail; one compacting pass shifts each item once.
- **A loop and a change to the same list do not mix.** C++ skips items, Java throws.
- **`remove_if` does not remove.** It only moves the kept items forward. The `erase` is what shrinks the vector.

Common mistakes:

- Erasing at index `i` and then doing `i++`.
- Calling `list.remove` inside a Java for-each.
- Forgetting the `erase` after `remove_if`, so the old tail stays in the vector.

Related problems in this chapter: `erase-while-walking` (more about changing a list during a walk) and `collapse-adjacent-repeats` (another single pass that keeps some items and drops others).

Interview follow-ups:

- **What if we must keep only the first copy of each value?** Use the same compacting pass with a set of values already seen; keep an item only if it is new.
- **What if the list is a linked list?** Then deleting in the middle is O(1), so `Iterator.remove()` on a `LinkedList` is O(n) in total. With an `ArrayList`, `removeIf` is the better tool.

**Revision card:** remove in one compacting pass: C++ `a.erase(remove_if(...), a.end())`, Java `removeIf` (or `Iterator.remove`), or build a new list; never `erase(i)` then `i++`, never remove inside a Java for-each.

**Decide for each item, move the keepers forward once, and cut the tail.**
