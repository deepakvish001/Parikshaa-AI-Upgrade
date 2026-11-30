## Problem

**A deck starts with `n` numbered cards, listed from top to bottom. Run `q` commands: `top x` puts card `x` on top, `bottom x` puts it at the bottom, and `draw-top` and `draw-bottom` take a card from that end and print it (or `NONE` if the deck is empty). At the end, print the deck from top to bottom, or `EMPTY`.**

```
Input:
3 6
4 7 2
top 9
bottom 5
draw-top
draw-bottom
top 1
draw-bottom

Output:
9
5
2
1 4 7
```

After `top 9` and `bottom 5` the deck is 9 4 7 2 5. The draws take 9 from the top and 5 from the bottom. Then 1 goes on top and 2 leaves from the bottom, so 1 4 7 is left.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** Cards come in and go out at **both** ends. A stack works at 1 end only, and a queue adds at 1 end and removes at the other. A container that adds and removes at both ends in O(1) is a **deque**, short for "double-ended queue".

Break the statement into parts:

- **`top x`** and **`bottom x`** add 1 card at that end.
- **`draw-top`** and **`draw-bottom`** remove 1 card from that end and print it. On an empty deck, print `NONE` and change nothing.
- **The last line** is the whole deck from top to bottom, separated by spaces, or `EMPTY`.

The shape of the solution:

```
deck = deque of the n cards (front = top)
top x       -> push x at the front
bottom x    -> push x at the back
draw-top    -> if empty: NONE, else print the front and remove it
draw-bottom -> if empty: NONE, else print the back and remove it
at the end  -> print the deque from front to back, or EMPTY
```

### Questions about the input

- How many cards and commands? **1 to 2 · 10^5 cards at the start, 1 to 10^5 commands.**
- How big are the card numbers? **1 to 10^9.** That fits in a 32-bit `int`, and we never add them.
- Can numbers repeat? **Yes.** We print numbers, so 2 cards with the same number are fine.

### Questions about the output

- One line per draw, in order, then 1 last line with the deck. Adds print nothing.

## Coming Up With The Solution

Let's run some commands by hand.

**Example 1:** the sample above → `9`, `5`, `2`, `1 4 7`.

**Why this example?** It uses all 4 commands, so it checks that each end is the right one.

**Example 2:** deck `8`, then `draw-bottom`, `draw-top`, `draw-bottom`, `bottom 3` → `8`, `NONE`, `NONE`, `3`.

**Why this example?** The only card leaves, and then 2 draws find an empty deck. A card added after that is the whole deck.

**Example 3:** deck `6 6`, then `draw-top`, `draw-top` → `6`, `6`, `EMPTY`.

**Why this example?** The deck ends empty, so the last line is `EMPTY`, not a blank line.

Observations:

- Every change is at an end. Nothing is inserted in the middle.
- So we need O(1) work at the front and at the back. An array gives that only at the back.

### Brute force

Keep the cards in a plain array with the top at index 0. Adding or drawing at the bottom is cheap. Adding or drawing at the top shifts every card 1 place.

```
top x       -> insert x at index 0 (shift all cards right)
draw-top    -> remove index 0 (shift all cards left)
```

This is correct, but slow. In C++ it is `vector::insert(begin(), x)`. With 2 · 10^5 cards and 10^5 `top` commands it moves about 2.5 · 10^10 numbers. Even with fast memory copies, that takes about 2 seconds, over the limit.

### Optimal

Use a deque. All 4 changes are O(1), and we can still walk it from end to end at the end.

The 2 main languages name the calls differently.

- **C++:** `std::deque<int>`. `push_front(x)` and `push_back(x)` add. `front()` and `back()` read. `pop_front()` and `pop_back()` remove, and they return `void`. So read `front()` or `back()` first, then pop. Calling any of these 4 on an empty deque is undefined behaviour, so check `empty()` first. A deque also allows `deck[k]`, so printing is a simple loop.
- **Java:** `ArrayDeque<Integer>`. `addFirst(x)` and `addLast(x)` add. `pollFirst()` and `pollLast()` remove and return the card, or `null` if the deque is empty. The `for (int c : deck)` loop goes from first to last.

> **Note:** Decide once which end is the top, and write it in a comment. Here the front (C++) or first end (Java) is the top. Every bug in this problem comes from forgetting that choice in 1 line.

Here is the tempting wrong turn. A student puts `top x` at the front, but later writes `draw-top` with `back()` and `pop_back()`. It feels right, because a "stack of cards" grows upward and `back` sounds like "the last card added". **But this gives the wrong answer!** In the sample, the deck is 9 4 7 2 5 with 9 at the front. The first `draw-top` should print 9, but it prints 5, the bottom card. After that, every line is off.

> **Note:** Java's `ArrayDeque` has 2 ways to remove from each end. `pollFirst()` and `pollLast()` return `null` when the deque is empty. `removeFirst()` and `removeLast()` throw `NoSuchElementException`. On the second sample, `removeFirst()` crashes on the first `draw-top`, a runtime error.

> **Note:** `ArrayDeque` does not accept `null`. `addFirst(null)` throws a `NullPointerException`. This is why `null` from `pollFirst()` can safely mean "empty": a real card is never `null`.

## Writing The Solution

Sanity checks first:

- Does `draw-top` take the card that the last `top x` put there?
- Does a draw on an empty deck print `NONE`, with no crash?
- Does the last line list the cards from top to bottom, and say `EMPTY` for an empty deck?

[[code-tabs]]

C++ uses `std::deque<int>` with the front as the top, and checks `empty()` before every draw. Java uses `ArrayDeque<Integer>` with `addFirst`, `addLast`, `pollFirst` and `pollLast`, and a `null` check. Python's `collections.deque` has `appendleft`, `append`, `popleft` and `pop`. JavaScript and C have no deque. They keep an array of `n + 2q + 2` slots with the cards in the middle and 2 indexes, so both ends can grow.

## Testing / Reflection

Let's run the code on the first sample. The deck starts as 4 7 2, with 4 on top.

[[visual:two-end-deck-dry-run]]

**Time complexity:** O(n + q): each command is O(1), and the last line prints at most n + q cards. The brute force was O(q · (n + q)).

**Space complexity:** O(n + q) for the deck.

Interesting observations:

- **A deque does the work of a stack and a queue at once.** Use only 1 end and it is a stack. Add at 1 end and remove at the other, and it is a queue.
- **In C++, `std::stack` and `std::queue` are built on `std::deque` by default.** They just hide the calls you should not use.
- **Java has 1 class for all 3.** `ArrayDeque` is Java's stack, queue and deque. The method names pick the end.

Common mistakes:

- Mixing up the ends: putting cards on top at the front, but drawing the top from the back.
- Using `removeFirst()` or `removeLast()` without an empty check (Java), or `pop_front()` on an empty deque (C++).
- Using `vector::insert(begin(), x)`, a Python list's `insert(0, x)` or JavaScript's `unshift`: correct, but O(n) each.

Related problems in this chapter: `recent-calls-deque` (a deque that drops old items from the front) and `rotate-queue-k` (moving cards from 1 end to the other).

Interview follow-ups:

- **What if we also need to read the card at position k from the top?** C++ `deque` allows `deck[k]` in O(1). Java's `ArrayDeque` has no index access, so you would keep your own circular array.
- **What if the deck is cut: the top k cards move to the bottom?** Pop k cards from the front and push each at the back. That is O(k). A circular array can do it in O(1) by moving the start index.

**Revision card:** adds and removes at both ends are a deque. C++ `std::deque`: `push_front` / `push_back`, read `front()` / `back()`, then `pop_front()` / `pop_back()`, all after an `empty()` check. Java `ArrayDeque`: `addFirst` / `addLast`, `pollFirst` / `pollLast` with a `null` check. Mixed-up ends are WA, `removeFirst()` on empty is RE, `vector::insert(begin())` is TLE.

**Pick which end is the top once, and every call follows from that choice.**
