## Problem

**A robot starts on tile `(0, 0)` and follows a route of `n` steps, each `U`, `D`, `L` or `R`. Print the first step number after which the robot stands on a tile it has stood on before (the start tile counts), or `-1` if that never happens.**

```
Input:
10
URRDDLLURR

Output:
8
```

The robot goes `(0, 0) → (0, 1) → (1, 1) → (2, 1) → (2, 0) → (2, -1) → (1, -1) → (0, -1) → (0, 0)`. After step 8 it is back on the start tile, which it has already cleaned. No earlier step lands on an old tile, so the answer is 8. Steps 9 and 10 do not matter.

## Understand The Problem

Let's not jump to code. A first-something question has exact rules about where to stop, and we want them clear.

The robot's history is a list of tiles: the start, then 1 tile after each step. Step `k` takes it to the tile at position `k` of that list. We want the **smallest `k`** such that tile `k` equals one of the tiles `0, 1, ..., k - 1`. If no such `k` exists, we print `-1`.

The details that decide the output:

- **The start tile counts as visited.** In the example, the revisit is the start itself. A program that forgets the start prints something later, or `-1`.
- **We print a step number, counted from 1.** Step 1 is the first letter of the route.
- **"Before" means strictly before.** The tile the robot just stepped on must not count as "already visited" because of itself.
- **We stop at the first revisit.** Anything after it is ignored.
- **`-1` means every tile of the walk is different.** Then the walk visits `n + 1` different tiles.

The shape of the program:

```
read n and s -> walk from (0, 0); after each step ask "was I here before?" -> print the first step where the answer is yes, or -1
```

> **Note:** For "first time something happens" problems, decide before coding: what is counted from 0 or from 1, what is "before", and what to print when it never happens. Here: steps from 1, the start counts as before, and `-1`.

### Questions about the input

- How long is the route? **From 1 to 2 · 10^5 letters.**
- Which letters? **Only `U`, `D`, `L` and `R`.**
- How far can the robot go? **At most `n` tiles in each direction,** so coordinates stay between -2 · 10^5 and 2 · 10^5, and they can be negative.
- Can the route revisit tiles many times? **Yes,** but only the first revisit matters.

### Questions about the output

- What do we print? **One integer: a step number from 1 to `n`, or `-1`.**
- Can the answer be 1? **No.** After step 1 the robot is 1 tile away from the start, and it has seen only the start. The smallest possible answer is 2, as in `LR`.
- Is `-1` common? **It happens whenever the walk never crosses itself:** a straight line, a spiral going outward, a zigzag that keeps moving on.

These answers already tell us about the tests: straight and spiral walks for `-1`, and walks that return exactly to the start.

One more question is worth asking now: **could we use a grid of booleans instead of a set?** A tile has 2 coordinates, each from -2 · 10^5 to 2 · 10^5. A grid that covers every possible tile has about 400001 · 400001, that is 1.6 · 10^11, boxes. That does not fit in 256 MB, not even as bits. But the robot stands on at most `n + 1 = 200001` tiles. So we only need to remember the tiles it really visits, and a hash set stores exactly those.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `URRDDLLURR` → `8`.

**Why this example?** The first revisit is the start tile, after a loop of 8 steps that never goes straight back. It catches both a missing start and the idea that a revisit is only "a step followed by its opposite". The 2 letters after step 8 check that we stop.

**Example 2:** `UURRDD` → `-1`.

**Why this example?** The walk bends twice but never touches an old tile: `(0, 1)`, `(0, 2)`, `(1, 2)`, `(2, 2)`, `(2, 1)`, `(2, 0)`. The answer is `-1`, the "never happens" case.

**Example 3:** `LR` → `2`.

**Why this example?** The smallest possible answer. Step 1 goes to `(-1, 0)`, step 2 comes straight back to the start. It also has a negative coordinate.

Let's start from index 0 on Example 1, keeping a list of visited tiles:

- start: `(0, 0)`. Visited: `(0, 0)`.
- step 1 `U`: `(0, 1)`, new.
- step 2 `R`: `(1, 1)`, new.
- step 3 `R`: `(2, 1)`, new.
- step 4 `D`: `(2, 0)`, new.
- step 5 `D`: `(2, -1)`, new.
- step 6 `L`: `(1, -1)`, new.
- step 7 `L`: `(0, -1)`, new.
- step 8 `U`: `(0, 0)`. **Visited before!** The answer is 8. Stop.

Observations:

- **Until the answer, every tile is new.** So the first `k` steps plus the start are `k + 1` different tiles. The set we build never holds a repeat.
- **The question at each step is "is this tile in my set?"** That is a hash set lookup.
- **A tile is a pair `(x, y)`,** so we need a set of pairs or a packed key.
- **The order "check, then add" matters.** If we add the new tile first and then check, it always finds itself.

### Brute force

The plain way keeps every tile in a list and compares the new tile with all of them.

```
tiles = [(0, 0)]
for k = 1 to n:
    move (x, y) by s[k]
    for each t in tiles:
        if t == (x, y): print k and stop
    append (x, y) to tiles
print -1
```

It is clearly correct: at step `k` the list holds exactly tiles `0` to `k - 1`, and we compare the new one with all of them.

How slow is it? Step `k` compares with `k` tiles. When there is no revisit, as on a straight line, all `n` steps run, so the work is `1 + 2 + ... + n`, about `n^2 / 2`. For `n = 2 · 10^5` that is **2 · 10^10 comparisons**. Even in C++ that is many seconds, and the limit is 1 second. Our tests have long walks with no revisit, or with the revisit at the very last step, exactly to stop this.

### Optimal

Replace the list with a **hash set**. "Is `(x, y)` in the set?" is then O(1) on average, and the whole walk is O(n).

To put a pair in a hash set, we use the same trick as for counting different cells. Shift both coordinates by `OFF = 200000` so they are never negative, and pack them as

```
key = (x + OFF) * M + (y + OFF)        with M = 400001
```

Since the shifted `y` is at most 400000, which is less than `M`, 2 different tiles never get the same key. The key can reach about 1.6 · 10^11, so it must be 64-bit. In Python we do not need any of this: a tuple `(x, y)` goes straight into a `set`.

The loop is then:

```
seen = { key(0, 0) }
for k = 1 to n:
    move (x, y) by s[k]
    if key(x, y) is in seen: print k and stop
    add key(x, y) to seen
print -1
```

Let's walk Example 3, `LR`. `seen` starts with `(0, 0)`. Step 1: `(-1, 0)`, not in the set, add it. Step 2: `(0, 0)`, in the set. Print 2. The negative `x` of step 1 is fine because of the shift: `x + OFF = 199999`.

And Example 2, `UURRDD`: each of the 6 tiles is checked, none is in the set, each is added. The loop ends without a hit, so we print `-1`. The set ends with 7 tiles. Notice how the cost depends on the answer. When the answer is `k`, the loop does only `k` steps, so a robot that revisits early is cheap. The worst case for time is the walk that never revisits: all `n` steps run and the set grows to `n + 1` keys. That is still only 2 · 10^5 lookups.

**Why is it correct?** Before step `k`, `seen` holds exactly the keys of tiles `0` to `k - 1`: the start was added first, and each step adds its tile only after its check. So the check at step `k` asks precisely "is tile `k` among the earlier tiles?". The first `k` where it says yes is the answer, and if it never says yes, no tile repeats and `-1` is right.

Now the wrong turns.

The first: **"a revisit means going straight back"**. It is tempting to look only for a letter followed by its opposite, like `L` then `R`. On `LR` that works. **But this gives the wrong answer!** On Example 1 the robot comes back to the start after a loop of 8 steps, and no letter is ever followed by its opposite. The lesson: a revisit can close a loop of any length, so we must remember every tile, not just the last one.

The second: **forgetting the start**. If `seen` starts empty, the loop in Example 1 is never noticed, because the only old tile it reaches is `(0, 0)`. The program continues and prints a later step, or `-1`.

The third, in Java: **an `int[]` as a key**. `HashSet<int[]>` compiles, and `seen.add(new int[]{x, y})` runs. But arrays in Java do not override `equals` and `hashCode`. 2 arrays with the same numbers are 2 different objects, so `seen.contains(new int[]{x, y})` is always `false`, and the program prints `-1` every time. Use a packed `long`, or a `record Point(int x, int y)`, whose `equals` and `hashCode` compare the fields.

The fourth: **add, then check**. Writing `seen.add(key)` before `if (seen.contains(key))` makes every step find its own tile, so the program prints 1. A step never lands on its own tile "before".

> **Note:** In Java, only use a type as a `HashSet` element or `HashMap` key if its `equals` and `hashCode` compare contents: `Integer`, `Long`, `String`, `List`, and records do; arrays and your own classes without overrides do not.

**C++: packed key, check before insert, stop at the first hit.**

```cpp
const long long OFF = 200000, M = 400001;
unordered_set<long long> seen;
seen.reserve(2 * (n + 1));
long long x = 0, y = 0;
seen.insert((x + OFF) * M + (y + OFF));
int ans = -1;
for (int i = 0; i < n; i++) {
    char c = s[i];
    if (c == 'U') y++;
    else if (c == 'D') y--;
    else if (c == 'L') x--;
    else x++;
    long long key = (x + OFF) * M + (y + OFF);
    if (seen.count(key)) { ans = i + 1; break; }
    seen.insert(key);
}
cout << ans << "\n";
```

The loop index `i` is 0-based, so step number `i + 1` is printed. `break` stops at the first revisit, so later letters are never read.

**Java: the same with `HashSet<Long>` and the cast on a factor.**

```java
final int OFF = 200000, M = 400001;
HashSet<Long> seen = new HashSet<>(2 * (n + 1));
int x = 0, y = 0;
seen.add((long) (x + OFF) * M + (y + OFF));
int ans = -1;
for (int i = 0; i < n; i++) {
    char c = s.charAt(i);
    if (c == 'U') y++;
    else if (c == 'D') y--;
    else if (c == 'L') x--;
    else x++;
    long key = (long) (x + OFF) * M + (y + OFF);
    if (seen.contains(key)) { ans = i + 1; break; }
    seen.add(key);
}
System.out.println(ans);
```

The `(long)` cast sits on `(x + OFF)`, so the multiplication is done in 64 bits before anything can wrap around.

## Writing The Solution

The sanity checks:

- Is the start tile in the set before the first step?
- Is the check done **before** the insert?
- Is the printed step `i + 1` for a 0-based loop?
- Does the loop stop at the first hit, and print `-1` only when it never hits?
- Is the key unique (shift, a multiplier larger than the range) and 64-bit?

[[code-tabs]]

Python uses a set of tuples. C++ and Java pack the tile into a 64-bit key; JavaScript packs it into a plain number, exact because it stays under 2^53. C has no hash set, so it carries a small one: a table of 2^19 slots, more than twice the largest number of keys, with linear probing. Each key is stored plus 1, so that 0 can mean an empty slot. That is the whole idea of a hash set in 20 lines.

## Testing / Reflection

Let's run the code on Example 1 and watch the robot add 7 new tiles before it finds an old one.

[[visual:first-old-tile-dry-run]]

Steps 1 to 7 each add a new tile. Step 8 finds `(0, 0)`, the start, already in the set, and the loop stops with the answer 8.

**Time complexity:** O(n) on average. Each step is O(1) to move plus 1 hash lookup and at most 1 insert, and the loop stops at the first revisit or after `n` steps.

**Space complexity:** O(n) for the set, at most `n + 1` tiles.

Interesting observations:

- **The set never holds a repeat.** Until the answer, every tile is new; that is what "first revisit" means.
- **Order of operations is the whole trick.** Check, then add. Swap them and every step finds itself.
- **The start is a visited tile.** A loop back to the start is a revisit like any other.
- **Most random walks revisit quickly,** often within a handful of steps. The hard tests are the ones that never revisit, or revisit only at the end.
- **Every loop has an even length.** If step `k` lands on the tile of step `j`, the steps from `j + 1` to `k` go as many times left as right and as many times up as down, so `k - j` is even. That is why the answer is never 1: the shortest loop, out and straight back, has length 2.
- **This is cycle detection.** "Have I been in this state before?" with a set works for any process, as long as the state fits in a key.

How we tested it:

- The brute force, comparing with every earlier tile, checked every small test.
- Rectangles whose only revisit is the start, at the last step, catch a missing start and the "straight back" idea.
- Straight lines, outward spirals and long zigzags give `-1` at `n = 2 · 10^5` and make the list-based scan do 2 · 10^10 comparisons.
- A walk of `n - 1` steps right and 1 step left puts the answer at step `n`.
- The samples, with a revisit, catch the Java `int[]` key, which never finds anything.

Common mistakes:

- Not putting the start in the set.
- Inserting before checking.
- Printing a 0-based step.
- Looking only for a step that goes straight back.
- Using `int[]` as a Java set element.
- Keeping visited tiles in a list or vector.

Related problems in this chapter: `distinct-cells-on-walk` (the same walk, counting the different tiles instead of stopping), `digit-square-loop` (the same "have I seen this state?" question, where the state is a number), and `longest-consecutive-roll-numbers` (a set of single numbers).

Interview follow-ups:

- **What if you must also print which earlier step the robot was on that tile?** Use a map from key to the step when it was first visited. At the revisit, the old step is `first[key]`, and the loop has length `k - first[key]`.
- **What if the robot follows the route forever, repeating it?** After 1 full route it has moved by some `(dx, dy)`. If that is `(0, 0)`, it revisits within 2 rounds; if not, compare each tile with the tiles of the next rounds, which are shifted copies.
- **What if the floor is small, like 100 × 100 tiles, with walls?** A 2D boolean array is a perfectly good set there, and faster than hashing.
- **What if you need the first revisit for many routes, each of length 10^5?** Clear the set between routes, or store each key with a route number so you never clear it.
- **What if 2 robots walk at the same time, 1 step each per second, and you want the first second they stand on the same tile?** That is a different question: compare their positions at the same second, which needs no set at all. A set answers "ever before", not "at the same time".
- **What if the "state" is not a tile but a tile plus a direction?** Put both in the key. The set does not care what the state means, only that equal states give equal keys.

**Revision card:** put `(0, 0)` in the set; for each step move, then check, then insert; the first hit prints step `i + 1`; no hit prints `-1`; key `(x + OFF) * M + (y + OFF)` in 64 bits, or a tuple, or a Java record; O(n) on average.

**"Have I been here before?" is one set lookup, as long as you put the start in first, check before you insert, and choose a key whose equality really means "the same place".**
