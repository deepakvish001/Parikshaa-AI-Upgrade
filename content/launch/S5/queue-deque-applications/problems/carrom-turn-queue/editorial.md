## Problem

**Players take turns in a round-robin line: the front player plays and goes to the back. Players may also leave from anywhere in the line and join again later at the back. Answer "who plays now" (`T`) and "who is next" (`N`) without searching the line on every leave.**

```text
Input    Output
10       4
J 4      9
J 7      9
J 9      4
T        9
L 7
N
T
J 7
T
T
```

After `T` the line is `7 9 4`. Player 7 leaves from the front, so 9 is next. When 7 comes back, they join behind everyone: `4 9 7`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. A queue is fast at both ends and slow in the middle. The moment a problem says "remove this item from wherever it is", ask: "do I really need to remove it now, or only make sure it is never used?" That question leads to a classic trick called **lazy deletion**.

Let's break the statement into its **key parts**:

- The turn order is a **queue**; a turn moves the front player to the back. That is **round robin**.
- `L x` removes a player **from anywhere**, not only from the front.
- A player who left may `J` again later, and then stands **at the back**, like a new player.
- `T` prints the player who plays and moves them to the back; `N` only looks.
- Up to `100000` commands, and a leave must not search the line.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
void joinPlayer(int x);   // x joins at the back
void leavePlayer(int x);  // x leaves from wherever they stand
int takeTurn();           // front plays and goes to the back; -1 if empty
int nextPlayer();         // who is next; -1 if empty
```

We don't know every line yet. But three of the four are plain queue operations. Only `leavePlayer` breaks the queue rules, and that is where all the thinking goes.

### Questions about the input

- Can `L x` name a player who is not in the line? **No.** The statement promises that `x` is in the line.
- Can `J x` name a player who is already in the line? **No.** But it can name a player who was in the line before and left.
- Can a player leave and join many times? **Yes**, any number of times.
- Can `T` or `N` come when the line is empty? **Yes.** Print `EMPTY`.

### Questions about the speed

- How long can the line be? **Up to about `100000` players.**
- How many leaves? **Tens of thousands.** A search per leave would be about `10^9` steps.
- So what must a leave cost? **`O(1)`**, or at least `O(1)` on average over the run.

### Questions about the state

- What does the program need to know about each player? **Whether they are in the line, and which entry in the queue is theirs now.**
- Can the queue hold entries of players who are not in the line? **In our solution, yes, for a while.** They are harmless as long as nobody treats them as alive.
- What decides the turn order? **Only the alive entries**, in queue order.

### Questions about the output

- Does `T` change the line? **Yes**: the player moves to the back. `N` does not change who plays next.
- If the front player has left, who is "next"? **The first player in line who is still there.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
J 1, J 2, J 3, J 4, L 1, L 2, L 3, T   ->  4
```

**Why this example?** The three players at the front all leave. The turn must skip **all three** and give it to 4. A solution that skips only one would let a player who left play.

```text
J 1, J 2, J 3, L 1, J 1, T, T, T, T   ->  2, 3, 1, 2
```

**Why this example?** Player 1 leaves while standing at the front and joins again at once. Now 1 must stand **behind 3**, not at the old front place. The first turn is 2's, then 3's, then 1's. This is the case that breaks most quick fixes.

```text
J 6, J 8, L 6, N, N, T, N   ->  8, 8, 8, 8
```

**Why this example?** After 6 leaves, `N` must look past 6. Asking twice must give the same answer. After 8 plays, 8 is alone, so 8 is next again.

We will use the first sample for the hand run: it has joins, a turn, a leave of the player at the front, a question, and a player who comes back.

Some observations:

- A queue cannot remove from the middle in `O(1)`. But a player who left only matters when they reach the **front**: before that, nobody looks at them.
- So we can leave a "dead" entry in the queue and throw it away when it reaches the front. This is **lazy deletion**: we delay the delete until it is cheap.
- To know whether an entry is dead, we must remember, per player, which entry is their **current** one. A player who leaves and rejoins has **two** entries in the queue, an old one and a new one, and only the new one is alive.

### Brute force

The most direct idea: keep the line as a list in turn order and really remove the player on `L x`:

```python
line.append(x)            # J x
line.remove(x)            # L x: searches the list
x = line.pop(0)           # T: front plays...
line.append(x)            # ...and goes to the back
line[0]                   # N
```

It is correct, and it is our brute force for small tests. But `remove(x)` walks the list until it finds `x`, and then shifts everything after it. Our anti tests build a line of `45000` players and then make about `27500` of them leave and join again. That is about `1.2 · 10^9` steps for the searches alone. A C++ `std::list` with `list::remove` walks the **whole** list each time, even after it finds the player, and takes several seconds.

### A first lazy idea, and why it is not enough

Let's try lazy deletion with a simple mark: `present[x]` is true while `x` is in the line.

- `J x`: `present[x] = true`, push `x`.
- `L x`: `present[x] = false`. Do not touch the queue.
- `T` and `N`: pop from the front while the front player is not present.

It works until a player leaves and comes back while their old entry is still in the queue. Take the second example: `J 1, J 2, J 3, L 1, J 1`. The queue now holds `1 (old), 2, 3, 1 (new)`, and `present[1]` is true. The old entry at the front looks alive, so the first `T` gives the turn to 1, from their **old** place. Wrong: 1 should be behind 3.

**Lesson: a mark per player cannot tell two entries of the same player apart. We need a mark per entry.**

### Optimal

Give every join a **ticket** with a fresh number, a **stamp**. A global counter `clock` goes up by one on every join.

- `J x`: `clock += 1`, `stamp[x] = clock`, push the ticket `(x, clock)`.
- `L x`: `stamp[x] = 0`. The queue is not touched.
- A ticket `(x, s)` is **alive** exactly when `stamp[x] == s`. A ticket of a player who left has `stamp[x] = 0`; an old ticket of a player who came back has an older `s` than `stamp[x]`. Both are dead.
- Before `T` or `N`, **clean the front**: while the queue is not empty and the front ticket is dead, pop it.
- `T`: clean, then pop the front ticket `(x, s)` and push it back at the back, **with the same stamp**: it is still x's current ticket.
- `N`: clean, then look at the front.

```python
def join_player(x):
    global clock
    clock += 1
    stamp[x] = clock
    line.append((x, clock))


def leave_player(x):
    stamp[x] = 0


def clean_front():
    while line and stamp.get(line[0][0], 0) != line[0][1]:
        line.popleft()


def take_turn():
    clean_front()
    if not line:
        return -1
    x, s = line.popleft()
    line.append((x, s))
    return x
```

Let's run it by hand on the first sample, from index 0:

```text
command  action                                  line (front .. back)        stamp            printed
J 4      clock 1                                 (4,1)                        4:1
J 7      clock 2                                 (4,1) (7,2)                  4:1 7:2
J 9      clock 3                                 (4,1) (7,2) (9,3)            4:1 7:2 9:3
T        front (4,1) alive: to the back           (7,2) (9,3) (4,1)                             4
L 7      stamp[7] = 0, queue untouched            (7,2) (9,3) (4,1)            7:0
N        (7,2) dead: pop; (9,3) alive             (9,3) (4,1)                                   9
T        (9,3) alive: to the back                 (4,1) (9,3)                                   9
J 7      clock 4                                 (4,1) (9,3) (7,4)            7:4
T        (4,1) alive: to the back                 (9,3) (7,4) (4,1)                             4
T        (9,3) alive: to the back                 (7,4) (4,1) (9,3)                             9
```

Look at player 7. Their first ticket `(7,2)` is thrown away by `N`, the first time anyone looks at the front after 7 left. Their second ticket `(7,4)` is a new entry at the back. The output is `4, 9, 9, 4, 9`, as expected.

> **Note:** The stamp is what makes rejoining safe. An old ticket `(x, 2)` can never come back to life, because `stamp[x]` only ever gets **new** numbers: 0 when `x` leaves, and a fresh `clock` value when `x` joins again. Old stamps are never reused.

Now the second sample. The first `T` finds an empty queue: `EMPTY`. `J 5` makes ticket `(5,1)`, `L 5` sets `stamp[5] = 0`, and `J 5` makes ticket `(5,2)` with `stamp[5] = 2`. The queue is `(5,1) (5,2)`. The next `T` throws away `(5,1)`, because `1 ≠ 2`, and plays `(5,2)`, which goes to the back: the queue is just `(5,2)`. The next `T` plays 5 again. `L 5` sets the stamp to 0, and `N` throws away `(5,2)` and finds nothing: `EMPTY`.

Here is the queue of the second example after `J 1, J 2, J 3, L 1, J 1`, with the dead ticket marked:

```text
front                                   back
(1,1) dead   (2,2) alive   (3,3) alive   (1,4) alive
stamp: 1 -> 4, 2 -> 2, 3 -> 3
```

Player 1 has two tickets. Only `(1,4)` matches `stamp[1] = 4`, so only that one is alive. The first `T` throws away `(1,1)` and gives the turn to 2. With yes/no marks, both tickets of player 1 would look alive, and 1 would play first.

**Why a stamp in the player's record, and not a "dead" flag on the ticket?** It is tempting to mark the ticket itself as dead when its player leaves. But to mark it, we would first have to **find** it in the queue, and finding it is exactly the search we wanted to avoid. The stamp turns the question around: the leave writes to the player's record, which we can reach directly by the player's number, and the ticket is checked against that record later, when it is at the front and costs nothing to reach. Every lazy deletion works like this: the delete writes somewhere easy to reach, and the check happens where the item is cheap to look at.

**Why is it always right?** Keep this rule true after every command: "the alive tickets in the queue, read from front to back, are exactly the players in the line, in turn order, each once". 

- `J x` adds one alive ticket at the back, and `x` was not in the line before: still each player once.
- `L x` kills x's only alive ticket by clearing the stamp. The alive tickets are now the line without `x`, in the same order.
- Cleaning the front pops only dead tickets: the alive ones and their order do not change.
- `T`, after cleaning, takes the first alive ticket, which belongs to the first player in turn order, and moves it to the back: exactly a round-robin turn.

So `T` and `N` always see the right player at the front after cleaning.

**Why is it fast?** Count tickets, not commands. Each `J` pushes one ticket, and each `T` pushes one ticket back (after popping it). So at most `q` tickets are ever pushed. Each ticket is popped at most once, either when it is thrown away as dead or when it takes a turn. One single `T` can pop thousands of dead tickets, but every dead ticket is popped only once in the whole run. So all the cleaning together costs at most `q` pops: **amortized `O(1)`** per command.

### Another fast idea: a linked list with a pointer per player

There is a second correct `O(1)` solution, from the linked list chapters. Keep the turn order as a **doubly linked list**, and keep for each player a pointer to their node. Then `L x` unlinks the node in `O(1)` with no search, `J x` adds a node at the tail, and `T` moves the head node to the tail. It works, and it has no dead entries at all.

Why do we prefer the stamped queue here? It needs only arrays of numbers, no node objects and no pointer fixing, so it is shorter and harder to get wrong. And the idea of lazy deletion carries over to places where a linked list does not help, such as heaps, where you cannot unlink an element from the middle. Both are good answers in an interview; it is worth knowing both.

### Wrong turns

The first wrong turn is the yes/no mark from above. It passes every test where nobody rejoins while an old ticket is still waiting, and fails on the second example.

A second wrong turn: clean with `if` instead of `while`.

```cpp
if (!line.empty() && stampOf[line.front().first] != line.front().second)  // wrong here
    line.pop_front();
```

On the first example, `J 1, J 2, J 3, J 4, L 1, L 2, L 3, T`, this throws away only `(1,1)`; the front is now `(2,2)`, which is also dead, but the code does not look again. Player 2 plays although they left. **Lesson: lazy deletion leaves runs of dead entries. The clean-up must be a loop that stops only at an alive entry or an empty queue.**

A third wrong turn: clean before `T` but not before `N`. Then `N` can name the dead front player. On the first sample, `N` right after `L 7` would print 7, who has left.

### A closer look at the cleaning loop

The cleaning loop is the heart of the solution, so let's read it once more, condition by condition:

```text
while the queue is not empty
  and the front ticket (x, s) has s != stamp[x]:
    pop the front ticket
```

The first condition stops the loop on an empty queue, so we never read the front of nothing. The second condition says "this ticket is not x's current one". It is true in two different situations, and both must be thrown away: `x` left and did not come back (`stamp[x] = 0`, and no real stamp is 0), or `x` left and came back (`stamp[x]` is a newer number). A ticket that passes the test is the first alive ticket, and the loop stops there. Since the clock starts at 1, a real stamp is never 0, so a cleared stamp can never match a ticket by accident.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does every `J` get a **fresh** stamp from a counter that only grows? Yes.
- Does `L` only clear the stamp, with no search? Yes.
- Do both `T` and `N` clean the front with a `while` loop first? Yes.
- Does `T` push the **same** ticket back, with the same stamp? Yes; a new stamp would also work, as long as `stamp[x]` is updated to it, but keeping the ticket is simpler.
- Is the ring big enough? At most `q` tickets are ever pushed, and the queue never holds more than that, so `q + 1` slots are enough.

A few notes on the languages:

- **Python**: a `deque` of tuples and a dictionary for the stamps. `stamp.get(x, 0)` treats a player who never joined as 0.
- **C++**: a `deque<pair<int, int>>` and a `vector<int>` of stamps, size `100001`.
- **Java**: two parallel `int[]` rings, `who` and `tag`, instead of a queue of objects. They are faster and use less memory than `ArrayDeque<int[]>`.
- **C and JavaScript**: the same two parallel rings, with `head` and `size`.

One more detail: the queue in C, Java and JavaScript is a ring of `q + 1` slots, but it never wraps in a harmful way. A turn pops from `head` and pushes at `head + size`, so the ring keeps sliding forward, and `% cap` brings both ends back to the start of the array. The size never passes the number of tickets pushed so far, which is at most `q`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking: the four functions together are about twenty lines, and the only loop is the cleaning loop.

## Testing / Reflection

Let's watch the code on the first sample, step by step: a leave only clears a stamp, the old ticket is thrown away when it reaches the front, and the rejoined player gets a new ticket at the back.

[[visual:carrom-turns-dry-run]]

### What is the time complexity?

Every command except the cleaning is `O(1)`. The cleaning pops dead tickets, and each ticket is popped at most once over the whole run. At most `q` tickets are ever pushed. So the whole run is `O(q)`, and the time complexity is **amortized `O(1)`** per command.

| version | `L x` | `T` / `N` | worst test |
|---|---|---|---|
| list, search and remove | `O(n)` | `O(1)` | about `1.2 · 10^9` steps |
| yes/no marks | `O(1)` | amortized `O(1)` | wrong after a rejoin |
| stamped tickets | `O(1)` | amortized `O(1)` | about `2 · 10^5` steps |

Let's count the anti test. It first adds `45000` players, then repeats "a random player leaves and joins again" about `27500` times, with a few turns. The search-and-remove idea walks the whole line of about `45000` players for every leave: about `27500 · 45000 ≈ 1.2 · 10^9` steps. The stamped queue does `O(1)` work per command, and the cleaning pops at most one dead ticket per leave over the whole run: about `10^5` steps in total.

### What is the space complexity?

The ring holds at most `q` tickets, and the stamp array has one cell per possible player: `O(q + 100000)`.

### Interesting observations

- The queue can hold more tickets than there are players in the line: dead tickets wait until they reach the front. That is the price of lazy deletion, and it is bounded by the number of joins.
- The stamp can be any number that is never reused. The index of the command in the input works too.
- A turn does not create garbage: it moves an alive ticket. Only leaves create dead tickets, one per leave.
- If nobody ever leaves, the solution is the plain round-robin queue of the lesson: the stamps are always alive, and the cleaning loop never pops anything. Lazy deletion costs nothing when it is not needed.
- If many players leave at once, the next `T` pays for all of them in one go. A single command can be slow, but the total never grows, because each dead ticket is paid for only once.
- Lazy deletion appears again, almost unchanged, with priority queues: in shortest-path algorithms, an old entry is left in the heap and skipped when it comes out.
- The order of the alive tickets never changes except by a turn, which moves the front one to the back. Joins add at the back and leaves only kill. That is why the turn order stays fair: everybody who stays in the line gets a turn once per round.

### How to test your own code

Before you submit, try these small cases by hand:

- `J 1, J 2, J 3, J 4, L 1, L 2, L 3, T`: must print 4.
- `J 1, J 2, J 3, L 1, J 1, T, T, T, T`: must print 2, 3, 1, 2.
- `J 6, J 8, L 6, N, N`: must print 8, 8.
- `J 3, L 3, J 3, L 3, J 3, T, N`: must print 3, 3. Here three tickets of player 3 sit in the queue, and only the last is alive.

### Where this shows up for real

Operating systems run programs in round robin: each ready program gets a short slice of the processor and goes to the back. A program that finishes or goes to sleep must leave the ready queue, often from the middle. Game servers rotate turns among the players who are still connected, and players drop out and reconnect all the time. Both often use the same trick: mark the old entry as dead and skip it when it comes up, with a generation number, which is our stamp, so that a reconnected player is not confused with their old session.

### Common mistakes

- Searching the line on every leave.
- One yes/no mark per player instead of one stamp per ticket.
- `if` instead of `while` when cleaning the front.
- Forgetting to clean before `N`.
- Giving a rejoining player their old stamp back, which revives the old ticket.
- Starting the clock at 0, so the first ticket has stamp 0 and looks the same as "not in the line".
- A ring of size `100000` when up to `q` tickets can be in it at once, or a ring with no `% cap`.

### Edge cases our tests check

An empty line, one player playing again and again, three dead tickets in a row at the front, a player who rejoins while the old ticket is at the front, `N` asked twice, the only player leaving and returning, players who leave and rejoin many times, long random runs with many rejoins, bursts of leaves, and anti tests with `45000` players and `27500` leave-and-rejoin pairs.

### Interview follow-ups

- "Also print how many players are in the line." Keep a counter: `+1` on `J`, `-1` on `L`. The dead tickets do not count, so the size of the queue is the wrong number to print.
- "Two carrom boards, each with its own line, and a player can be in only one line at a time." Keep two queues of tickets and one stamp array: a ticket is alive only if its stamp matches, whichever queue it is in.
- "Print the whole turn order at the end." Walk the queue from front to back and print only the alive tickets: `O(q)` once.
- "Each player has a priority, and the highest priority plays first." The same lazy deletion works with a priority queue instead of a queue; you will meet it in the heap chapters.

**Reflection: a queue cannot delete from the middle, but it does not need to. Leave the dead entry where it is, give every entry a stamp so that old and new entries of the same player can be told apart, and throw dead entries away only when they reach the front. Each entry is thrown away once, so the whole run stays linear.**
