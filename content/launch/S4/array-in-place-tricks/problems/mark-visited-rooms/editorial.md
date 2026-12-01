## Problem

**Given `n` rooms where the note in room `r` names a room `note[r]` (1 to `n`), start in room 1 and keep walking to the room the note names. Stop when you walk into a room you have already visited. Print how many different rooms you visited and the first room you reached a second time.**

```
Input:
7
4 6 3 2 1 7 4

Output:
5 4
```

Room 1's note says 4, room 4's says 2, room 2's says 6, room 6's says 7, and room 7's says 4. Room 4 was already visited, so the walk stops there. The visited rooms are 1, 4, 2, 6 and 7: 5 rooms. The first repeat is room 4.

## Understand The Problem

Let's not jump to code. First, let's see what shape this walk always has.

Every room has **exactly 1 note**, so from every room there is exactly 1 next room. Start at room 1 and keep going. There are only `n` rooms, so after at most `n` moves we have seen `n + 1` room visits, and by the pigeonhole idea some room must appear twice. So **the walk always stops, after at most `n` new rooms.**

What does the walk look like? It goes along a "tail" of new rooms, then enters a loop and comes back to a room it has seen. The first repeated room is **where the tail meets the loop**. In Example 1 the tail is just room 1, and the loop is 4 → 2 → 6 → 7 → 4. If the note in room 1 leads straight back into room 1, there is no tail at all and the repeat is room 1. Drawn, the walk looks like the Greek letter rho: a line that ends in a circle.

Details that decide the output:

- **Room 1 counts as visited** from the start.
- **The repeated room is not counted again.** The count is the number of **different** rooms.
- **A note can name its own room.** Then the walk stops as soon as it reaches that room the second time, which is the very next move.
- **Some rooms are never visited.** In Example 1, rooms 3 and 5 are never reached. Their notes do not matter.

Why is the first repeat exactly the meeting point of tail and loop? Suppose the first repeated room is `x`. Before reaching `x` a second time, the walk visited only new rooms, so everything from the first visit of `x` to the second visit is 1 loop that starts and ends at `x`. The rooms before the first visit of `x` form the tail. No room of the tail is ever visited again, because after `x` the walk only goes round the loop. So the count is "rooms in the tail" plus "rooms in the loop", and in Example 1 that is 1 + 4 = 5.

> **Note:** "Each item points to exactly 1 item" is a pattern worth recognising on sight. Following the pointers from any start always gives a tail and then a loop. The same shape appears in "find the duplicate number" and in linked list cycle questions.

### Questions about the input

- How many rooms? **From 1 to 10^5.**
- What can a note be? **Any room from 1 to `n`,** including its own room. So every note is **positive**. Keep that fact; it is the key to the trick.
- Do 2 notes ever name the same room? **Yes, often.** That is how a walk can meet itself.

### Questions about the output

- How big can the count be? **From 1 to `n`.**
- Is the answer unique? **Yes.** The walk is fixed by the notes.
- What if room 1 names itself? **Print `1 1`.**

The shape of the solution:

```
r = 1 -> while r is not visited: mark r, count it, r = note[r] -> print count and r
```

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some cases by hand first.

**Example 1:** notes `4 6 3 2 1 7 4` → `5 4`.

**Why this example?** It has a tail (room 1) and a loop that does not include room 1, so the repeat is not the start room. Rooms 3 and 5 are never visited, which shows that the count is not simply `n`.

**Example 2:** notes `1 3 2` → `1 1`.

**Why this example?** Room 1's note names room 1. The walk stops after 1 move. It is the smallest possible answer and catches a program that counts the repeat.

**Example 3:** notes `2 3 4 1` → `4 1`.

**Why this example?** The walk visits every room and returns to room 1. The count is the largest possible, `n`, and the repeat is the start.

Let's start from index 0 on Example 1. We keep the notes in an array `a[1..7] = 4 6 3 2 1 7 4` (index 0 unused), and a list of visited rooms.

- Room 1: new. Visited {1}, count 1. Its note says 4.
- Room 4: new. Visited {1, 4}, count 2. Its note says 2.
- Room 2: new. Count 3. Note says 6.
- Room 6: new. Count 4. Note says 7.
- Room 7: new. Count 5. Note says 4.
- Room 4: **already visited.** Stop. Print `5 4`.

Observations:

- **We need 1 bit per room:** visited or not.
- **Each room is entered at most once before the stop,** so the walk takes at most `n + 1` steps.
- **We print the room where we stop,** not the room we stopped from.
- **The count goes up only for new rooms.**

### Brute force

The first idea many learners write keeps the visited rooms in a plain list and asks "is `r` in the list?" at every step.

```
order = []
r = 1
while r not in order:
    order.append(r)
    r = note[r]
print len(order), r
```

It is correct. But `r not in order` scans the whole list, so step `k` costs `k` comparisons. With a walk of `n` rooms that is about `n^2 / 2` comparisons, **5 · 10^9 for `n = 10^5`**. That is too slow for the limit.

The fix is to answer "visited?" in O(1): a **boolean array** `seen[1..n]`, or a hash set. Each step is O(1), the whole walk is O(n), and it passes all our tests. Our `brute.py` uses a set, because it is short and clearly right.

> **Note:** An extra `seen` array passes here, and in a contest it is the safe choice. The point of this chapter, and a favourite interview follow-up, is: "can you do it **without** the extra array?" When the values have a free bit, like a sign that is always positive, the array can mark itself.

### Optimal

Every note is between 1 and `n`, so every note is positive. The **sign** of `a[r]` carries no information. We can use it as the `seen` bit for room `r`:

- `a[r] > 0`: room `r` has not been visited;
- `a[r] < 0`: room `r` has been visited, and `abs(a[r])` is still its note.

The walk becomes:

```
r = 1, count = 0
while a[r] > 0:          // room r is new
    a[r] = -a[r]         // mark it
    count += 1
    r = abs(a[r])        // follow its note; it is negative now
print count, r
```

Let's walk Example 1. `a[1..7] = 4 6 3 2 1 7 4`.

- `r = 1`, `a[1] = 4 > 0`. Mark: `a[1] = -4`. Count 1. `r = abs(-4) = 4`.
- `a[4] = 2 > 0`. `a[4] = -2`. Count 2. `r = 2`.
- `a[2] = 6 > 0`. `a[2] = -6`. Count 3. `r = 6`.
- `a[6] = 7 > 0`. `a[6] = -7`. Count 4. `r = 7`.
- `a[7] = 4 > 0`. `a[7] = -4`. Count 5. `r = 4`.
- `a[4] = -2 < 0`. Room 4 is visited. Stop: print `5 4`.

The array now reads `-4 -6 3 -2 1 -7 -4`. The rooms with a minus sign are exactly the visited ones. Rooms 3 and 5 still have positive notes.

The 2 small examples take 1 line each. Example 2, `a[1..3] = 1 3 2`: `a[1] = 1 > 0`, mark it to -1, count 1, `r = abs(-1) = 1`; now `a[1] = -1 < 0`, stop and print `1 1`. The loop body ran once, and the repeat is the start. Example 3, `a[1..4] = 2 3 4 1`: rooms 1, 2, 3 and 4 are marked in turn, count 4, and room 4's note leads to room 1, whose note is already -2. Print `4 1`. Every note ended negative, which is the sign that the walk covered all the rooms.

**Why is it correct?** The loop keeps one rule true: a room's note is negative exactly when the walk has already left that room. We enter the loop body only for a room with a positive note, a new room, so `count` counts new rooms only. We leave the loop at the first room whose note is negative, which is the first room we reach for the second time. Since the walk must repeat within `n + 1` steps, the loop always ends.

Now the tempting wrong turns.

The first is **forgetting `abs`**. After `a[r] = -a[r]`, a learner writes `r = a[r]`. That `r` is negative. **But this gives the wrong answer!** Worse, it crashes: in Java, `a[-4]` throws `ArrayIndexOutOfBoundsException` (a runtime error); in C++, `a[-4]` reads memory outside the array, which is undefined behaviour and may print garbage or crash. The lesson: once you store a mark inside a value, **every** read of that value must remove the mark first. An alternative is to read the note before marking (`int nxt = a[r]; a[r] = -a[r]; r = nxt;`), but then the habit of `abs` is still needed the moment you read any other marked cell.

The second is **counting the repeat**. A loop written as "add 1, then check" counts the repeated room as if it were new. On Example 2 it prints `2 1` instead of `1 1`. Count only inside the "new room" branch.

The third is **stopping 1 step early**. A learner peeks at the next room's mark and stops when it is negative, then prints the **current** room: on Example 1 that prints `5 7`, the last new room. The repeat is the room we walk **into**, so print the room after the move.

The fourth is **mixing 0-based and 1-based rooms**. If you read the notes into `a[0..n-1]` and start at index 0 (that is room 1), every note must become `note - 1` before you use it as an index. Forget the `- 1` and the walk goes to the wrong rooms, and a note equal to `n` reads `a[n]`, 1 place past the end. Keeping `a[1..n]` with an unused `a[0]` makes the code match the statement.

> **Note:** Marking with the sign destroys the input. If the array is needed again, restore it at the end with 1 pass of `a[i] = abs(a[i])`. Say this out loud in an interview; it shows you know the cost of the trick.

**C++: sign marking, 1-based rooms.**

```cpp
vector<int> a(n + 1, 0);
for (int r = 1; r <= n; r++) cin >> a[r];
int r = 1, count = 0;
while (a[r] > 0) {
    int cur = r;
    a[cur] = -a[cur];   // mark room cur as visited
    count++;
    r = abs(a[cur]);    // the note is negative now
}
cout << count << " " << r << "\n";
```

`abs` on an `int` comes from `<cstdlib>`, included by `<bits/stdc++.h>`. Do not name a variable or function of your own `abs`.

**Java: the same with `Math.abs`.**

```java
int[] a = new int[n + 1];
for (int r = 1; r <= n; r++) a[r] = in.nextInt();
int r = 1, count = 0;
while (a[r] > 0) {
    int cur = r;
    a[cur] = -a[cur];   // mark room cur as visited
    count++;
    r = Math.abs(a[cur]); // the note is negative now
}
System.out.println(count + " " + r);
```

Notes are at most 10^5, so negating them never overflows an `int`.

## Writing The Solution

Sanity checks before you submit:

- Is the array 1-based, so that `a[r]` is the note of room `r`?
- Does the loop test the mark of the room you are **in**?
- Is `count` increased only for new rooms?
- Do you read the note with `abs` after marking it?
- Do you print the room you stopped **at**?

[[code-tabs]]

All 5 programs keep the notes 1-based, flip the sign to mark a room, follow `abs` of the note, and stop at the first negative note. Java reads with the `In` reader; JavaScript uses an `Int32Array` for the notes.

## Testing / Reflection

Let's run the code on Example 1 and watch the minus signs spread along the walk.

[[visual:visited-rooms-dry-run]]

5 notes turn negative, 1 per new room. The sixth look finds room 4's note already negative, and the walk stops there.

**Time complexity:** O(n). Each new room is marked once, and the walk makes at most `n + 1` looks. Reading the input is O(n) too.

**Space complexity:** O(1) besides the input array. The `seen` array version is O(n) extra; the list version is O(n) extra and O(n^2) time.

Interesting observations:

- **1 outgoing note per room means tail, then loop.** The first repeat is where the tail joins the loop.
- **A sign is a free bit** whenever every value is known to be positive.
- **Mark, then read with `abs`.** Every read of a marked value must undo the mark.
- **The count is the length of the tail plus the length of the loop.** In Example 1 the tail has 1 room and the loop has 4.

How we tested it:

- The brute force, with a separate set, checked every small test.
- Tests where room 1 names itself, or where the repeat is room 1, catch a count that includes the repeat.
- Tests with a long tail into a loop, where the repeat is not room 1 and not the last new room, catch "stop 1 step early".
- Every test makes a forgotten `abs` crash in Java, because room 1 is always marked first.
- Tests where some note equals `n` catch the 0-based index slip.
- Tests with 10^5 rooms, a walk through every room, check the speed.

Edge cases the tests cover on purpose: `n = 1` (the only note must name room 1), a note that names its own room in the middle of the walk, every note naming room 1, every note naming room `n`, a walk through all `n` rooms that ends on the last room, and a walk through all rooms that returns to room 1.

Common mistakes:

- `r = a[r]` after marking, without `abs`.
- Counting the repeated room.
- Printing the room before the repeat.
- Starting at room 0, or using notes as 0-based indexes without `- 1`.
- Marking with a sign when values can already be 0 or negative (then the sign is not free; use an offset or a `seen` array).

Related problems in this chapter: `duplicate-by-cycle-walk` (the same "tail and loop" walk, found with 2 pointers and no marks at all), `three-colour-flags` (in-place work with 3 indexes), and `majority-vote-candidate` (O(1) extra space with a counter).

Interview follow-ups:

- **What if you may not change the array?** Use Floyd's cycle walk: a slow pointer moves 1 note per step, a fast one 2 notes. They meet inside the loop; then a pointer from room 1 and a pointer from the meeting room, both moving 1 step, meet exactly at the first repeat. Still O(n) time and O(1) space, and the array stays untouched.
- **How long is the loop?** Once you know the repeat room `x`, walk from `x` until you return to it and count the steps. Here, the tail length is then `count - loop`.
- **What if values could be 0?** Then `-0` is 0 and the sign is not a free bit. Use an offset instead: add `n + 1` to mark, and read the note as `a[r] % (n + 1)`, in a 64-bit type if needed.
- **What if you start from every room?** Mark rooms with the number of the walk that visited them; a walk that meets a room marked by an earlier walk can stop early. That is how you count loops in a "functional graph".

**Revision card:** notes are 1..n, so the sign is free. `while (a[r] > 0) { a[r] = -a[r]; count++; r = abs(a[r]); }` then print `count r`. Do not count the repeat, read with `abs`, restore if needed. O(n) time, O(1) space.

**When every value is positive, its sign is a free seen-bit: mark as you go, read through `abs`, and stop at the first minus sign you walk into.**
