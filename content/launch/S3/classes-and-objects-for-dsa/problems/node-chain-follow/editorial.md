## Problem

**Card `i` shows a number `value` and the number `next` of the card after it (0 means the end). Starting at card `h`, print the values of the cards in the order the hunt visits them.**

```
Input:
5 3
40 0
10 5
70 2
20 0
55 1

Output:
70 10 55 40
```

The hunt starts at card 3, which shows 70 and says "go to card 2". Card 2 shows 10 and says "go to card 5". Card 5 shows 55 and says "go to card 1". Card 1 shows 40, and its next is 0, so the hunt ends. Card 4 is a decoy: no card on the path points to it.

## Understand The Problem

Let's not jump to code. The task sounds simple, and it is, but there are 2 small traps in it. Let's read slowly and ask questions first.

> **Note:** In an interview, when the input has "the index of the next item", ask 2 things at once: "is the index 0-based or 1-based?" and "what marks the end?" Here it is 1-based, and 0 marks the end.

Break the statement into parts:

- **A card is 2 numbers that belong together.** `value` is what we print. `next` is where we go.
- **Cards are numbered from 1 to `n`.** The number of a card is its line in the input: the first card line is card 1.
- **`next = 0` means stop.** 0 is never a card number, so it can safely mean "no next card".
- **Some cards are never visited.** They may point anywhere, even at each other or at a card on the path. We simply never reach them.
- **The path never repeats a card.** So the hunt ends after at most `n` cards.

The shape of the solution, before we know it:

```
read n cards -> start at card h -> print and follow next until it is 0
```

This structure has a name. A chain of items where each item knows where the next one is, is called a **linked list**. Here the link is a card number, an index into an array. In the S5 chapter on linked lists, the link will be a pointer or a reference to another object. The idea of "follow the link until the end" is the same.

### Questions about the input

- How many cards? **From 1 to 10^5.**
- Where does the hunt start? **At card `h`, with 1 ≤ h ≤ n.**
- How big is a value? **From 0 to 10^9.** It fits in an `int`. A value of 0 is a normal value, not an end marker.
- What can `next` be? **From 0 to `n`.** 0 is the end; anything else is a card number.
- Can the path loop back? **No.** The statement promises that no card is visited twice.

### Questions about the output

- How many numbers do we print? **As many as the hunt visits: at least 1 (card `h` itself) and at most `n`.**
- Can it be just 1 number? **Yes,** when card `h` has next = 0.
- What do we print, card numbers or values? **Values.** That is a common slip.

Now we know the task: store the cards so that "go to card x" is fast, and walk.

## Coming Up With The Solution

Let's follow a few hunts by hand.

**Example 1:** `n = 5, h = 3`, cards `(40, 0), (10, 5), (70, 2), (20, 0), (55, 1)` → `70 10 55 40`.

**Why this example?** The path jumps around: 3, 2, 5, 1. It does not follow the card numbers, and 1 card is a decoy. A solution that just prints the cards in input order fails at once.

**Example 2:** `n = 3, h = 2`, cards `(5, 0), (8, 0), (9, 1)` → `8`.

**Why this example?** The hunt is a single card. Card 3 points to card 1, but nobody points to card 3, and card 2 ends at once. The loop must handle a path of length 1.

**Example 3:** `n = 4, h = 4`, cards `(11, 0), (22, 1), (33, 2), (44, 3)` → `44 33 22 11`.

**Why this example?** The path runs from the last card down to the first. Every link is "the card before me". This is the kind of test where index mistakes show up clearly.

What did we do by hand? We kept a finger on the **current card**. We read its value, then looked at its next, and moved the finger to that card. When next was 0, we stopped. We never needed to look at the other cards.

Observations:

- At each step we need only 1 thing: "give me card number x". If that is instant, each step is instant.
- The walk visits each card at most once, so there are at most `n` steps.
- 2 numbers per card belong together, so they should be stored together, as 1 object.

### Brute force

The plain way is to keep the cards in a list and, at each step, search for the card we want:

```
cards = list of (number, value, next)
want = h
while want != 0:
    for each (number, value, next) in cards:
        if number == want:
            print value
            want = next
            stop searching
```

This is correct. It finds the right card every time, because every card is in the list with its number. But each search can look at all `n` cards, and the hunt can be `n` cards long. In the worst case that is n · n = 10^10 checks for n = 10^5. Even C++ needs many seconds for that.

> **Note:** "Search the whole list for the item with this number" is a sign that the number should be an index. When the numbers are 1 to `n`, an array gives direct access in O(1).

The brute force is still a good checker for small tests.

### Optimal

Card `i` is always the `i`-th card line of the input. So if we put card `i` at index `i` of an array, then "give me card x" is just `nodes[x]`. No search at all.

**The type.** A card is 2 `int` fields, `value` and `next`. In C++:

```cpp
struct Node {
    int value;
    int next;
};
vector<Node> nodes(n + 1);   // nodes[0] is never used
```

In Java a record fits: `record Node(int value, int next) {}`, and an array `Node[] nodes = new Node[n + 1]`. A record is right here because a card never changes after we read it. In Python, the reference uses a small class with `__slots__ = ("value", "next")`, which keeps each object small and fast.

**Why size n + 1?** Arrays start at index 0, but the cards start at 1. We have 2 choices:

- Make the array 1 longer and leave `nodes[0]` empty. Then card `i` is at index `i`, and a link `next` is used exactly as it is.
- Make the array exactly `n` long, store card `i` at index i − 1, and subtract 1 from **every** index we use: the head and every link.

Both are correct. The first is safer, because there is nothing to forget. It costs 1 unused slot. The reference uses it.

**The walk.** A loop with 1 variable, `cur`, the current card:

```
cur = h
while cur != 0:
    print nodes[cur].value
    cur = nodes[cur].next
```

Let's run it on Example 1. cur = 3: print 70, cur = 2. Print 10, cur = 5. Print 55, cur = 1. Print 40, cur = 0. Stop. Output: 70 10 55 40. Correct.

Let's also check Example 3, where every link points backwards. The array holds nodes[1] = (11, 0), nodes[2] = (22, 1), nodes[3] = (33, 2) and nodes[4] = (44, 3). cur = 4: print 44, cur = 3. Print 33, cur = 2. Print 22, cur = 1. Print 11, cur = 0. Stop. Output: 44 33 22 11. Correct again, and not a single − 1 was needed anywhere.

Why is the loop guaranteed to end? Each step moves to a new card, because no card is visited twice. There are only `n` cards, so after at most `n` steps the next must be 0. That same fact gives the running time: at most `n` steps, each O(1).

Now the tempting wrong turn. Say you store the cards the second way, card `i` at index i − 1, and you remember to start at h − 1. But inside the loop you write `cur = nodes[cur].next`, forgetting the − 1. It looks fine, and it even passes Example 2, where the hunt is a single card. **But this gives the wrong answer!** Look at Example 1. We start at index 2, card 3, and print 70. Its next is 2, meaning card 2. But the code goes to **index** 2, which is card 3 again. It prints 70 again and again. If the code has a guard against running too long, it stops after a while and prints `70 70 70 70 70 70`. Without a guard it never stops. Mixing 0-based storage with 1-based links is the classic off-by-one bug of this problem.

The second wrong turn is recursion. A walk is easy to write recursively:

```
def walk(cur):
    if cur == 0: return
    print nodes[cur].value
    walk(nodes[cur].next)
```

It is correct, and on the samples it works. But each card adds 1 nested call, and a hunt can be 10^5 cards long. Python stops at about 1000 nested calls by default and raises `RecursionError`. You can raise the limit with `sys.setrecursionlimit`, and newer Python versions often survive that. But older ones can crash the whole program when the real call stack runs out, and every call costs memory. In Java, a recursion 10^5 deep can end with `StackOverflowError` on a small default stack. In C++ it usually fits in the stack, but a longer chain would not. A loop needs 1 variable, whatever the length. There is no reason to recurse here.

> **Note:** If a recursion only goes one way, one call after another with no branching, it is a loop in disguise. Write the loop.

**Value or reference?** Look at the line `const Node& node = nodes[cur];` in the C++ reference. The `&` makes `node` a second name for the card inside the vector, so nothing is copied. Without the `&`, `Node node = nodes[cur];` would copy the 2 fields. For 8 bytes that is cheap, but for a big struct it is not, and the habit matters. In Java, `Node node = nodes[cur];` always copies a **reference**: `node` and `nodes[cur]` are 2 names for the same object. Nothing is copied, and because a record can't change, nothing can go wrong through the second name.

**1 array of objects, or 2 arrays of numbers?** You could also keep 2 plain arrays, `value[]` and `next[]`, with no type at all. That works, and in Java it even saves memory: `Node[]` holds 10^5 references plus 10^5 separate objects, each with its own header, while 2 `int[]` arrays hold just the numbers. In C++ there is no such cost: `vector<Node>` stores the 2 fields of every card side by side, 8 bytes per card, 800 KB for 10^5 cards. The type wins on clarity. `nodes[cur].next` says what it means, and a third field later, like a colour or a time, is 1 line, not a new array to keep in step.

**Index links and pointer links.** Here `next` is a number, and the array is the memory. In the linked list chapter, `next` will be a pointer (`Node* next` in C++) or a reference (`Node next` in Java). Index links have real advantages in contest code. The whole list is 1 array, built without `new` for each node. Copying the list is copying the array. And the links stay valid when the array is saved or sent. That is why you will see this style often, also for trees and graphs.

## Writing The Solution

The plan is short. Sanity checks before the code:

- Is card `i` stored at **index `i`**, with an array of size **n + 1**?
- Does the walk use a **loop**, not recursion?
- Does it stop at **next = 0**, not at value = 0?
- Does it print **values**, not card numbers?
- Is the input read fast? There can be 10^5 lines. Is the output built in 1 string?

[[code-tabs]]

The C++ and Java code is the same line by line: read all cards into the array, then 1 loop from `h`. C uses the same struct and loop. JavaScript keeps small objects `{ value, next }` in an array of size n + 1; values up to 10^9 are exact in a `Number`. In every language the walk is 3 lines.

> **Note:** Read everything first, then walk. The head card can point to a card that comes later in the input, so you can't walk while you are still reading.

## Testing / Reflection

Let's run the code on the first sample: 5 cards, head 3. We watch `cur` and the value of each card.

[[visual:chain-dry-run]]

The walk starts with cur = 3 and prints 70. The link moves cur to 2, which prints 10. Then cur = 5 prints 55, and cur = 1 prints 40. Card 1's link is 0, so cur becomes 0 and the loop ends. Card 4, the decoy, was never touched. 4 cards were visited, so the loop ran 4 times.

**Time complexity:** O(n) to read the cards, and O(k) for the walk, where k ≤ n is the length of the hunt. In all O(n).

**Space complexity:** O(n) for the array of cards and the output.

Interesting observations:

- **The card number is the address.** Because cards are numbered 1 to `n`, the number itself tells us where the card is stored. That turns an O(n) search into an O(1) lookup.
- **The end marker must be a value that is never a real card.** 0 works because cards start at 1. With 0-based cards, the end marker is usually −1.
- **A loop beats recursion for a chain.** Same logic, no depth limit.

How we tested it:

- The brute force, searching the list at every step, checked every small test.
- Chains of 10^5 cards, in order, in reverse and in random order, check speed and catch the recursive walk. A chain of 2000 cards is enough to break Python's default limit.
- Small tests with links that jump around catch the off-by-one. Decoys that point into the path, or at themselves, check that only the path is printed.

Common mistakes:

- Following `next` without the − 1 when the array is 0-based.
- Walking with recursion.
- Printing the card numbers instead of the values.
- Stopping when the value is 0 instead of when next is 0.
- Trying to walk while still reading the input.

Related problems in this chapter: `edge-list-sort` (another small type with 3 fields kept in 1 array) and `duplicate-point-pairs` (a type where "equal" must mean equal fields, not the same object).

Interview follow-ups:

- **What if the path could loop?** Keep a `visited` array of `n + 1` flags. Before visiting a card, check its flag; if it is already set, the path has a loop. That is O(n) time and O(n) extra memory. There is also a way with 2 fingers, one moving 1 step at a time and one moving 2, which needs no extra memory; it comes in the linked list chapter.
- **What if the head is not given?** The head is the only card on the path that no card points to. Count, for every card, how many cards point to it. With a single chain through all cards, the head is the card with count 0.
- **What if you must print the hunt backwards?** Walk forwards and collect the values in a list, then print the list from the end. No recursion needed.
- **What if the prize is the total of all values on the path?** Add them up in the same loop. But the total can reach 10^5 · 10^9 = 10^14, far above an `int`, so the sum needs `long long` in C++ and `long` in Java. Each value fits in 32 bits; their total does not.
- **How do you insert a new card after card x?** Put the new card at index n + 1, set its next to `nodes[x].next`, and set `nodes[x].next` to n + 1. That is 2 link changes, O(1), and no card moves. This is the main strength of linked lists over plain arrays.

**Revision card:** Node(value, next) in an array of size n + 1, card i at index i; cur = h; while cur ≠ 0, print and follow next; O(n); never recurse 10^5 deep; never mix 0-based storage with 1-based links.

**Store each card where its number says, and the hunt walks itself: 1 finger, 1 loop, 1 step per card.**
