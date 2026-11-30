## Problem

**Remove every number divisible by `d` from a list, keeping the order of the rest. Print how many were removed and the list. Then double every even number that is left, in place, and print the list again.**

```
Input:
8 3
4 9 6 7 12 10 5 2

Output:
3
4 7 10 5 2
8 7 20 5 4
```

The numbers 9, 6 and 12 are divisible by 3, so 3 cards go. The rest close up in their old order: 4 7 10 5 2. In round 2 the even numbers 4, 10 and 2 become 8, 20 and 4, each in its own place. The odd numbers 7 and 5 stay as they are.

## Understand The Problem

Let's not jump to code. Removing a few items from a list sounds like 3 lines. But removing items **while you walk** the same list is one of the most common sources of bugs in C++ and Java. So let's read slowly.

Break the statement into parts:

- **Round 1 removes items.** Every card divisible by `d` leaves. The others keep their order and close the gaps.
- **Round 1 also counts.** Line 1 is the number of cards removed.
- **Round 2 changes items in place.** An even card is replaced by twice its value, at the same position. Nothing is added or removed.
- **The list can become empty.** Then lines 2 and 3 say `EMPTY`.

The shape of the solution, before we know it:

```
read the list -> remove every multiple of d, count them -> print
              -> double every even item where it stands -> print
```

> **Note:** In an interview, when you hear "remove while walking", say the 3 dangers out loud: skipping an item, breaking the iterator, and making the loop O(n^2). Then explain how your code avoids each one.

### Questions about the input

- How many numbers? **From 1 to 10^5.**
- How big is `d`? **From 1 to 10^6.** With `d = 1` every number is divisible, so everything goes. With `d` larger than every number, nothing goes.
- How big is a number? **From 1 to 10^6.** After doubling it is at most 2 · 10^6, which still fits easily in an `int`.
- Can numbers repeat? **Yes.** Equal numbers are separate cards. Each one is checked on its own.

### Questions about the output

- How many lines? **Always 3.** Line 1 is printed even when it is 0.
- What if the list is empty? **Print `EMPTY`** on lines 2 and 3.
- How much output? **Up to 2 lines of 10^5 numbers.** We build it in one string and print once.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's run a few small cases by hand.

**Example 1:** `d = 3`, cards `4 9 6 7 12 10 5 2` → removed 3, then `4 7 10 5 2`, then `8 7 20 5 4`.

**Why this example?** It has 2 removable cards next to each other, 9 and 6. That pair is exactly where the most common removal bug shows up, as we will see. It also has even and odd cards for round 2.

**Example 2:** `d = 5`, cards `10 15 3 20 25` → removed 4, then `3`, then `3`.

**Why this example?** Most of the list goes, and the removable cards come in pairs. Only 1 odd card is left, so round 2 changes nothing. It checks that line 3 can equal line 2.

**Example 3:** `d = 1`, cards `7 2 9 4` → removed 4, then `EMPTY`, then `EMPTY`.

**Why this example?** Every card goes. The list is empty after round 1, so we must print `EMPTY` 2 times. It also checks that round 2 does not crash on an empty list.

What did we do by hand in round 1? We walked from left to right. Each card was either kept or thrown away. A kept card moved left to fill the gaps. How far did it move? By exactly the number of cards thrown away before it. In Example 1, 10 had 3 removed cards before it (9, 6 and 12), so it moved from position 6 to position 3.

Observations:

- The kept cards **never change their order**. They only move left.
- The new position of a kept card is "how many cards were kept before it". So a single counter can say where the next kept card goes.
- Round 2 does not move anything. It only needs to **reach the real items** and change them.

### Brute force

The plain way does what the story says: walk the list, and when a card is divisible, erase it right there.

```
i = 0
while i < size of list:
    if list[i] is divisible by d:
        erase list[i]          # the rest of the list slides 1 place left
        removed += 1
        # do NOT move i: a new item has just slid into position i
    else:
        i += 1
```

This is correct, and the comment in it is the important part. When `list[i]` is erased, every later item slides 1 place to the left. So the item that was at `i + 1` is now at `i`, and we must check position `i` again.

How fast is it? An erase in the middle of a `vector` or `ArrayList` shifts every item after it. That is O(n) per erase. If the removable cards come first, the first erase shifts about n items, the next about n − 1, and so on: about n^2 / 2 moves in all. For n = 10^5 that is 5 · 10^9 moves. Moving memory is very fast hardware work, so C++ can still get through this in about a second, but it is the wrong shape of code, and it gets 100 times slower for every 10 times more cards.

Python shows the cost more clearly. A natural Python draft is `for x in list(a): if x % d == 0: a.remove(x)`. But `a.remove(x)` first **searches** for `x` from the front of the list. With 50000 kept cards in front of 50000 removable ones, every search walks past the 50000 kept cards: about 2.5 · 10^9 steps. That runs out of time.

> **Note:** "Erase 1 item" is O(n) on a `vector` or `ArrayList`, because everything after it must shift. Doing it inside a loop over the same list is O(n^2). Only the ends are cheap: `pop_back` and `remove(size - 1)` are O(1).

### Optimal

The observations give a better plan. Keep 2 positions:

- a **read** position `i`, which visits every card once, and
- a **write** position `w`, the place where the next kept card goes.

For each card: if it is not divisible by `d`, copy it to position `w` and move `w` on. If it is divisible, do nothing. At the end, the first `w` places hold exactly the kept cards, in order. Cut the list down to size `w`. The number removed is `n − w`. Each card is looked at once and copied at most once, so the whole round is O(n).

Here is Example 1 with `d = 3`:

| i | card | divisible? | action | w after |
|---|---|---|---|---|
| 0 | 4 | no | write at 0 | 1 |
| 1 | 9 | yes | skip | 1 |
| 2 | 6 | yes | skip | 1 |
| 3 | 7 | no | write at 1 | 2 |
| 4 | 12 | yes | skip | 2 |
| 5 | 10 | no | write at 2 | 3 |
| 6 | 5 | no | write at 3 | 4 |
| 7 | 2 | no | write at 4 | 5 |

So `w = 5`, the list is `4 7 10 5 2`, and 8 − 5 = 3 cards were removed.

**Proof that it is right.** Before each step, the first `w` places hold the kept cards among `a[0..i−1]`, in their old order. A kept card is written at place `w`, right after them, which keeps the claim true. A removed card changes nothing. And `w ≤ i` always, so we never overwrite a card we have not read yet. When `i` reaches `n`, the first `w` places are exactly the kept cards.

You do not have to write this loop yourself. Both main languages have it built in.

- **C++: the erase-remove idiom.** `remove_if(v.begin(), v.end(), pred)` runs the read/write loop above. It does **not** shrink the vector. It returns an iterator to the end of the kept part, and the items after it are leftovers. Then `v.erase(that, v.end())` cuts the tail off in 1 step. Together: `v.erase(remove_if(v.begin(), v.end(), [d](int x) { return x % d == 0; }), v.end());`. The small `[d](int x) { ... }` is a lambda: a tiny function that says "remove this item?".
- **Java: `removeIf`.** `list.removeIf(x -> x % d == 0);` does the same job for an `ArrayList` in O(n). It first marks which items to drop, then moves the kept ones forward once. It returns `true` if anything was removed; we get the count as `n − list.size()`.

Why does `remove_if` not shrink the vector by itself? Because it only gets 2 iterators, not the vector. An iterator can read and write items, but it cannot change the size of the container it points into. So the algorithm does the moving, and the container's own `erase` does the cutting. This split is common in the C++ library: algorithms work on ranges of items, and only the container can change its own size.

Now the tempting wrong turn. Many people write round 1 with a plain index loop and `erase`:

```cpp
for (size_t i = 0; i < v.size(); i++) {
    if (v[i] % d == 0) v.erase(v.begin() + i);
}
```

It looks fine, and on many lists it even works. **But this gives the wrong answer!** Look at Example 1. At `i = 1`, the card 9 is erased. Now 6 slides into position 1. Then the loop does `i++`, so the next check is position 2, which is now 7. The 6 is never checked, and it stays in the list. The output becomes `4 6 7 10 5 2`, and the count says 2 instead of 3. The bug appears whenever 2 removable cards stand next to each other.

Java has its own trap. A for-each loop looks like the safest way to walk a list:

```java
for (Integer x : list) {
    if (x % d == 0) list.remove(x);   // removes while the for-each is walking
}
```

A for-each over an `ArrayList` uses a hidden `Iterator`. The list keeps a counter of how many times it was changed, and the iterator remembers that counter. When `list.remove(x)` changes the list behind the iterator's back, the next step of the loop sees a different counter and throws `ConcurrentModificationException`. The program stops with a runtime error. There is one odd case: if the removed card is the second-to-last one, the loop simply ends early without an error, which hides the bug in some small tests.

The safe way to remove during a hand-written walk in Java is the iterator's own `remove`:

```java
Iterator<Integer> it = list.iterator();
while (it.hasNext()) {
    if (it.next() % d == 0) it.remove();
}
```

This is correct, because the iterator knows about its own change. In C++ the same thing is `it = v.erase(it);`, which returns the position of the next item, and you move `it` on only when you keep. But on a `vector` or `ArrayList` both of these still shift the rest of the list on every removal. They fix correctness, not speed. `remove_if` and `removeIf` fix both.

> **Note:** On a `std::list` or Java `LinkedList`, erasing through an iterator really is O(1), because nothing needs to shift. That is one of the few jobs where a linked list is the better container.

**Round 2: reach the real items.** Doubling looks trivial, but there is a trap in each language.

- In C++, `for (int x : v)` gives `x` as a **copy** of each item. `x *= 2` changes the copy, and the vector stays the same. Line 3 would repeat line 2. Write `for (int& x : v)`: the `&` makes `x` a reference to the item inside the vector, so `x *= 2` changes the vector.
- In Java, `for (int x : list)` or `for (Integer x : list)` also gives a copy. And an `Integer` cannot be changed at all: `x *= 2` makes a new `Integer` and stores it only in the loop variable. So walk by index: `list.set(i, x * 2)` puts the new value into the list.

**What about Python, JavaScript and C?** In Python the clean way is `a[:] = [x for x in a if x % d != 0]`: build the kept items in 1 pass, then put them back into the same list. JavaScript has `a.filter(...)`, also 1 pass. Avoid `del a[i]` or `splice(i, 1)` inside a loop for the same reason as `erase`. C has no library help, so the C reference writes the read/write loop by hand, exactly as in the table above.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does round 1 remove in **1 pass**: `erase(remove_if(...), end())` in C++, `removeIf` in Java?
- Is nothing ever removed from the list **inside a for-each** over that list?
- Is the count `n − size after round 1`?
- Does round 2 loop **by reference** (`int&`) in C++ and use **`set(i, ...)`** in Java?
- Is an empty list printed as **`EMPTY`** on both lines?
- Is the input read fast and the output built in one string and printed once?

[[code-tabs]]

The C++ and Java code have the same 3 parts: remove in 1 pass, print, double in place, print. In C++ the lambda `[d](int x) { return x % d == 0; }` copies `d` into itself, so it can use it. In Java the lambda `x -> x % d == 0` can use `d` because `d` is never changed after it is read.

> **Note:** Since C++20 there is a shorter form: `std::erase_if(v, pred)` does the whole erase-remove in 1 call and returns the count removed. Judges with older compilers may not have it, so the reference uses the classic 2-step form.

## Testing / Reflection

Let's run the code on the cards `3 8 6 12 5 10` with `d = 4`. We watch the list after round 1, the lines printed, and each doubling.

[[visual:erase-dry-run]]

Round 1 removes 8 and 12 in 1 pass, so the list is `3 6 5 10` and line 1 is 2. Round 2 doubles 6 and 10 where they stand. The last line is `3 12 5 20`.

**Time complexity:** O(n). Round 1 reads each card once and copies each kept card once. Round 2 visits each kept card once. Compare erasing one by one: O(n^2) in the worst case.

**Space complexity:** O(1) extra in C++ and Java, because both rounds work inside the same list. The output string is O(n).

Interesting observations:

- **Removing many items is cheaper than removing 1 item many times.** 1 pass with a write position beats n separate erases.
- **The danger of "erase while walking" is the walk, not the erase.** After an erase, the positions and iterators of the walk are out of date.
- **A loop variable is a copy unless you ask for a reference.** `int&` in C++; index and `set` in Java.

How we tested it:

- The brute force, which erases one card at a time correctly, checked every small test.
- Tests with removable cards side by side catch the `i++` after `erase` bug.
- Tests with a removal at the end, and a removal at the second-to-last place, cover both ways a Java for-each reacts to a change.
- `d = 1` empties the list, and a `d` larger than every card removes nothing.
- 2 large tests put 50000 kept cards in front of 50000 removable ones, which makes any "search from the front for each removal" solution run out of time.

Common mistakes:

- `erase(begin() + i)` followed by `i++`.
- `list.remove(x)` inside `for (Integer x : list)`.
- `for (int x : v)` without `&` in round 2.
- Forgetting that `remove_if` alone does not shrink the vector: without the `erase`, the leftovers are still printed.
- Printing nothing, instead of `EMPTY`, for an empty list.

Related problems in this chapter: `drop-the-negatives` (the same 1-pass removal with a different rule) and `collapse-adjacent-repeats` (a removal where the rule looks at the previous kept item).

Interview follow-ups:

- **What if the order of the kept cards does not matter?** Then erase in O(1): copy the last item into the hole and `pop_back()`. Each removal is O(1), but the order is lost.
- **What if you also need the removed cards, in order?** Use `stable_partition` in C++, which puts the kept cards first and the removed cards after them, both in their old order. In Java, build 2 lists in 1 walk.
- **What if the list is a `std::list` and you hold iterators to its items elsewhere?** Erasing from a `std::list` keeps every other iterator valid. With a `vector`, an erase makes every iterator after the erased place invalid.
- **What if round 2 must add a new card after every even card, instead of doubling it?** Inserting in the middle is O(n) per insert again. Build a new list in 1 pass and swap it in.

**Revision card:** remove in 1 pass with `erase(remove_if(...), end())` or `removeIf`, count `n − size`, change in place with `int&` or `set(i, ...)`, never `remove` inside a for-each, never `erase(i)` then `i++`.

**Do not erase while you walk. Walk once, keep what stays, cut the rest off in 1 step, and change items only through a real reference.**
