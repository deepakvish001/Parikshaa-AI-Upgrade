## Problem

**A parking lot has `c` spaces. A register lists `q` events in order: `A t` (a new car arrives at second `t`) or `L x t` (car `x` goes away at second `t`). Follow the rules and print, for every car, the second at which it got a space, or `-1` if it never got one.**

```
Input:
2 9
A 1
A 2
A 2
A 3
L 1 5
A 5
L 3 6
L 2 8
L 4 9

Output:
1
2
5
6
8
```

Cars 1 and 2 park at once. Cars 3 and 4 wait. At second 5 car 1 leaves and car 3 takes its space at once, before car 5 (which arrives in the same second) can. Later car 4 parks at 6 and car 5 at 8.

## Understand The Problem

The story: the parking lot behind Tulsi Baug market in Pune. Guard Ganesh writes every event in a register. The task is to replay that register and say when each car got a space. There is no clever trick here. The whole difficulty is to do **exactly** what the statement says, in the right order, with nothing forgotten.

This is what simulation problems look like. The statement is long, and every sentence is a rule. If you skip 1 sentence, your program is wrong on some test, even if the rest is perfect. So the first job is to turn the statement into a checklist.

**Checklist from the statement.** We read the statement sentence by sentence and write each rule as a numbered step:

1. Cars are numbered 1, 2, 3, ... in the order of their `A` lines. The `L` lines do not get numbers.
2. On `A t`: if a space is free, the car parks at second `t`.
3. On `A t`: if no space is free, the car joins the **back** of the waiting line.
4. On `L x t` for a **parked** car: the space goes at once, at second `t`, to the car at the **front** of the waiting line.
5. On `L x t` for a parked car when **nobody waits**: the space becomes free.
6. On `L x t` for a **waiting** car: the car gives up. It leaves the line and never parks. No space is freed, because it never had one.
7. Lines are handled strictly in register order, even inside 1 second.
8. A car that is still waiting when the register ends never got a space: it prints `-1`.

Rules 6, 7 and 8 are the ones people miss. Each of them has a wrong solution in our tests.

**The tie rule, said exactly.** Rule 4 says "at once, at that same second". Rule 7 says "in register order". Together they settle every tie. Suppose car 1 leaves at second 5 and car 5 arrives at second 5, and the `L` line is written first. Then the `L` line is handled first: its space goes to the front of the waiting line right away. When the `A` line comes, the lot is full again, so car 5 waits. If instead the `A` line were written first, car 5 would find the lot full and join the back of the line; then the `L` line would give the space to the front of the line. In both orders, a car that was already waiting gets the space before the new car. This is fair, and it is what a real guard would do.

**What "-1" covers.** 2 kinds of cars never get a space: a car that gives up (rule 6) and a car that is still waiting at the end (rule 8). Both print `-1`. The statement says it in 2 different sentences, so it is easy to handle only 1 of them.

**The limits.** `q` is at most 6·10^4 and the seconds go up to 10^9. The seconds fit in a 32-bit `int` (10^9 < 2147483647), and we never add or multiply them, so overflow is not a danger here. We only copy a second from the register into the answer. Still, our C++ and Java code store them in `long long` and `long`, which costs nothing.

> **Note:** In a simulation problem, the statement is the specification. Read it once for the story, then a second time with a pen, and number every rule. When your code is ready, go down the list and point at the line of code that does each rule.

The shape of the solution:

```
read c, q -> for each register line: apply rule 2, 3, 4, 5 or 6 -> print got[x] for every car
```

## Coming Up With The Solution

**State.** Before writing code, decide what the program must remember between 2 register lines. Here it is:

- `free`: how many spaces are empty right now.
- `state[x]` for every car: `WAITING`, `PARKED` or `GONE`.
- `got[x]` for every car: the second it got a space, or `-1`.
- The waiting line, in order, front first.

That is all. Every rule in the checklist reads or changes only these 4 things. If you can name the state, the code almost writes itself.

Let's work through the samples by hand with this state.

**Example 1:** the sample above, `c = 2`.

**Why this example?** It has the tie. Car 1 leaves at second 5, and car 5 arrives at second 5. Let's follow the state. After the first 4 lines: cars 1 and 2 are parked, `free = 0`, the line is `[3, 4]`. Line `L 1 5`: car 1 is parked, so rule 4 applies. The front of the line is car 3: it parks at 5, the line is `[4]`. Line `A 5`: no space is free, so car 5 joins the line: `[4, 5]`. Line `L 3 6`: car 4 parks at 6. Line `L 2 8`: car 5 parks at 8. Line `L 4 9`: the line is empty, so `free` becomes 1. The answers are `1 2 5 6 8`.

**Example 2:** `c = 1`, lines `A 4`, `A 4`, `A 6`, `L 2 7`, `A 7`, `L 1 9`, `A 10` → `4 -1 9 -1 -1`.

**Why this example?** It has both kinds of `-1`. Car 1 parks at 4. Cars 2 and 3 wait. At 7 car 2 goes away while it is still waiting: rule 6. Nothing is freed; car 1 still holds the only space. Car 4 arrives at 7 and waits behind car 3. At 9 car 1 leaves and car 3 parks. Car 5 arrives at 10 and waits. The register ends with cars 4 and 5 in the line. Car 2 gave up, cars 4 and 5 were still waiting: all 3 print `-1`.

**Example 3:** `c = 1`, lines `A 3`, `A 3`, `L 1 3`, `L 2 3` → `3 3`.

**Why this example?** Everything happens in 1 second. Car 1 parks, car 2 waits, car 1 leaves and car 2 gets the space, and then car 2 leaves. The last line is `L 2 3`, and car 2 is **parked** at that moment, not waiting. A program that thinks "everything in second 3 happens together" gets confused here. A program that handles 1 line at a time has no problem.

**Corner cases**, listed before any code:

- `c` larger than the number of cars: nobody ever waits.
- `c = 1` and many cars: a long line, most cars may end with `-1`.
- The car at the front of the line gives up just before a space frees: the space must go to the **next** waiting car.
- Several cars at the front have given up: skip all of them.
- A car parks and leaves in the same second.
- A leave and an arrival in the same second while someone waits (Example 1).
- A give-up while the lot is full: no space appears.

### Brute force

The most direct program keeps the waiting cars in a plain list. When a car gives up, it searches the list and removes it. When a space frees, it removes the first element.

```
for each register line:
    if A: number the car; if parked count < c: park it now; else append it to waiting
    if L x:
        if x is in waiting: remove x from waiting          (rule 6)
        else: x leaves; if waiting is not empty:
                  y = waiting.pop(0); park y now           (rule 4)
```

This is correct: it is the checklist word for word. Its cost is the problem. `x in waiting` and `waiting.remove(x)` look at every element, and `pop(0)` shifts every element left. With a line of 3·10^4 cars and 3·10^4 give-ups, that is about 10^9 small steps in the worst case. In C++ a `vector::erase` from the middle has the same cost. On our limits it often survives, because these moves are fast memory copies, but it is not a habit to keep. We use it only as a checker for small tests.

### Optimal

2 small ideas make every rule O(1).

**Idea 1: a line with a head index.** Keep an array `line` with every car that ever waited, in order, and an index `head`. The waiting line is `line[head], line[head + 1], ...`. Adding a car is `line.append(x)`. Taking the front is `line[head]` and then `head += 1`. Nothing is ever shifted. In C++ a `deque<int>` does the same job. In Java an `int[]` with `head` and `tail` is the fastest.

**Idea 2: lazy removal.** When a waiting car gives up, we do **not** search for it in the line. We only set `state[x] = GONE`. Later, when a space frees and we need the front of the line, we first skip every car at the front whose state is `GONE`:

```
while head < len(line) and state[line[head]] == GONE:
    head += 1
```

Each car is skipped at most once, because `head` only moves forward. So all the skipping over the whole register costs at most O(`q`) in total.

Now every rule of the checklist becomes a few lines. Here is the full plan:

```
free = c, got = [], state = [], line = [], head = 0
for each register line:
    if A t:
        x = next car number; got[x] = -1
        if free > 0: free -= 1; park(x, t)            (rule 2)
        else: state[x] = WAITING; line.append(x)      (rule 3)
    if L x t:
        if state[x] == WAITING: state[x] = GONE       (rule 6)
        else:
            state[x] = GONE
            skip GONE cars at the front
            if line not empty: park(front, t)         (rule 4)
            else: free += 1                           (rule 5)
print got[1..m]
```

`park(x, t)` is a small helper: it sets `state[x] = PARKED` and `got[x] = t`. Writing it once means rule 2 and rule 4 cannot drift apart.

There is 1 more fact that keeps the code short. **While `free > 0`, nobody is waiting.** A space becomes free only in rule 5, and rule 5 runs only when the line is empty. And a car joins the line only when `free = 0`. So on an `A` line we only need to look at `free`; we never have to check the line too.

Why does rule 7, "strictly in order", come for free? Because the loop reads 1 line, finishes everything that line causes (including the handover to the front of the line), and only then reads the next line. We never look ahead and we never wait for the end of a second.

**Wrong turn 1: handle 1 second at a time.** A tempting design: read all the lines of a second, let leaves add free spaces and let arrivals take free spaces, and serve the waiting line at the end of the second. It feels tidy, because "it all happens at second 5 anyway". **But this gives the wrong answer!** On Example 1, the leave of car 1 at second 5 adds a free space, and car 5, arriving in the same second, takes it at once. Car 3, which has waited since second 2, is served only "at the end of second 5", when there is no space left. The program prints `1 2 -1 8 5` instead of `1 2 5 6 8`. It breaks the tie rule: the new car jumps the line. On Example 3 it also goes wrong: car 2 is still "waiting" when its own `L` line comes, so the batch program thinks it gave up and prints `-1` for it.

**Wrong turn 2: forget the cars still waiting at the end.** Many programs fill `got` with zeros (the default in C++ `vector` and Java arrays) and write `-1` only in rule 6, when a car gives up. Then a car still waiting at the end keeps its 0. Example 2 prints `4 -1 9 0 0`. The fix is simple: start every answer at `-1`. Then rule 8 needs no code at all; a car that never parks is already right.

**Wrong turn 3: treat every `L` line as a parked car leaving.** If you skip rule 6, an `L` line for a waiting car is handled like rule 4: a space "frees" and goes to the front of the line. That space does not exist. Worse, the front of the line is often the very car that gave up. In Example 2, car 2 gives up at 7, and this program parks car 2 at 7. It prints `4 7 9 -1 -1`. Always ask "parked or waiting?" before you free anything.

> **Note:** Each wrong turn above skips exactly 1 item of the checklist: rule 7, rule 8 and rule 6. That is how simulation bugs look. The code is not "almost right"; it is right for 7 rules and silent about the 8th.

**C++.** Read the type with `char type; cin >> type;` and then the numbers. Use `deque<int>` for the line, or a `vector<int>` with a `head` index. Write `park` as a lambda, `auto park = [&](int x, long long t) { ... };`, so it can see `state` and `got`. Build the output in 1 `string` and print it once.

**Java.** `Scanner` is too slow for 6·10^4 lines with mixed letters and numbers. Read bytes with a `DataInputStream` and a small `readLong` helper, or use `BufferedReader` with `StringTokenizer`. Use plain `int[]` arrays for `state` and the line, and a `static` helper `park`. Avoid `ArrayDeque<Integer>` in tight loops when an `int[]` is enough: it boxes every number.

## Writing The Solution

Before typing, check:

- Is `got` filled with `-1` when a car arrives, not with 0?
- Does an `L` line first check whether the car is waiting or parked?
- Does a freed space go to the front of the line **inside the same loop step**?
- Are gone cars skipped at the front before the handover?

[[code-tabs]]

All 5 versions follow the same checklist. An `A` line gives the car its number and either parks it or appends it to the line. An `L` line for a waiting car only marks it gone. An `L` line for a parked car marks it gone, skips gone cars at the front of the line, and gives the space to the first car still waiting, or adds it to `free`. At the end, every car's `got` value is printed in 1 go.

## Testing / Reflection

Let's watch the Python version on a small register with 1 space: `A 2`, `A 2`, `A 3`, `L 2 4`, `L 1 4`, `A 4`, `L 3 6`, `L 4 7`.

[[visual:parking-dry-run]]

Car 1 parks at second 2. Cars 2 and 3 find the lot full and wait, so `line` is `[2, 3]` with `head = 0`. At second 4 car 2 gives up: only its state changes, and the line array stays the same. Then car 1 leaves at second 4. The front of the line is car 2, which is gone, so `head` moves past it. The next car, car 3, gets the space at second 4. Car 4 arrives in the same second, after the leave, so it waits. At second 6 car 3 leaves and car 4 parks. At second 7 car 4 leaves; nobody waits, so `free` becomes 1. The output is `2 -1 4 6`.

The corner cases by hand:

- `c = 60000` with 3 cars: `free` never reaches 0, every car parks at its arrival second.
- 2 cars that give up at the front: the `while` loop skips both, and the space goes to the third car.
- A give-up while the lot is full: `free` stays 0, so the next arrival waits.

Then a stress test against the brute force on small random registers. Our generator puts many lines in the same second, so ties happen all the time:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Our solution agreed on all 300. The "1 second at a time" version differed on 32 of them, and the "every `L` frees a space" version on 85.

> **Note:** A stress test only finds a bug if the generator makes the risky situation. Here that means many lines in the same second and many give-ups. With seconds that are all different, the "1 second at a time" bug would never show.

**Time complexity:** O(`q`). Each register line does O(1) work, plus the skipping at the front of the line, which is at most 1 step per car over the whole run.

**Space complexity:** O(`q`) for `got`, `state` and the line.

Interesting observations:

- **Name the state first.** 4 things, `free`, `state`, `got` and the line, are enough to apply every rule.
- **Mark, don't search.** Removing from the middle of a line is slow and fiddly. Marking a car gone and skipping it later is O(1) and very hard to get wrong.
- **Pick defaults that are already right.** Starting `got` at `-1` handles every car that never parks, with no extra code.

How we tested it:

- The brute force checked small registers with lots of same-second lines.
- Leave-then-arrive in 1 second catches the batch version.
- Registers that end with a long line catch the zero default.
- Many give-ups catch "every `L` frees a space".
- Registers of 6·10^4 lines check the speed.

Common mistakes:

- Serving the waiting line at the end of a second instead of at once.
- Leaving cars that are still waiting at 0.
- Freeing a space when a waiting car gives up.
- Giving the freed space to a car that already gave up.
- Using `Scanner` in Java on 6·10^4 lines.

Related problems in this chapter: `ration-queue-rounds` (another queue where people come back to the line) and `festival-schedule-clash` (events in time order and an exact rule for ties).

Interview follow-ups:

- **What if a waiting car may give up only from the front of the line?** Then a plain queue is enough and lazy marks are not needed; the general version above still works.
- **What if we also want how long each car waited?** Store the arrival second, and print `got[x] - arrival[x]` for cars that parked.
- **What if the register is not sorted by time?** Sort the lines by second first, keeping the original order inside a second (a stable sort), and then run the same loop.
- **What if some spaces are reserved for electric cars?** Keep 2 counters and 2 lines, 1 for each kind, and apply the same checklist to each.

**Revision card:** turn the statement into a numbered checklist. State: `free`, each car's state, `got` (start at `-1`) and a line with a head index. On a leave, skip gone cars and hand the space to the front at once. Traps: serving the line at the end of a second, cars left at 0, a give-up that frees a space.

**Number the rules, keep the state small, and handle 1 line at a time: a simulation is correct when every rule has its own line of code.**
