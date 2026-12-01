## Problem

**A bus with `C` seats starts empty and visits `n` stops in order. At stop `i`, first `d_i` passengers get off, then the `u_i` people waiting there board while there is a free seat; the rest wait for the next bus. Print how many people could not board at each stop, and the largest number of passengers that were ever on the bus.**

```
Input:
5 10
0 7
2 6
4 3
0 5
10 2

Output:
0 1 0 4 0
10
```

Stop 1: 7 board, the bus holds 7. Stop 2: 2 get off (5 on board), 5 of the 6 board, 1 waits. Stop 3: 4 get off (6), all 3 board (9). Stop 4: nobody gets off, only 1 of the 5 fits, 4 wait. Stop 5: all 10 get off, both people board. The bus was full (10) after stops 2 and 4.

## Understand The Problem

**Reading the statement.** This is a short simulation, and the whole difficulty is doing the steps in the right order with the right numbers. The values are large: `C` and every `u_i` go up to 2·10^9, which still fits in a 32-bit `int` (its largest value is 2147483647), but the sum of 2 such values does not.

The story: route 47 in Lucknow. The conductor wants to know, for every stop, how many people were left on the road, and how crowded the bus got. Without the story: a counter `load` that goes down by `d_i` and then up by as much as fits.

**Checklist from the statement.** Write the rules as numbered steps:

1. The bus starts at the depot with 0 passengers.
2. It visits stops 1, 2, ..., `n` in this order.
3. At stop `i`, **first** `d_i` passengers get off. The input promises `d_i` is at most the number on board.
4. **Then** the `u_i` waiting people board, as long as there is a free seat. At most `C` people are ever on the bus.
5. Whoever does not fit stays at the stop. These people are the answer for stop `i`. They do not come back later on this bus.
6. The peak is the largest number of people on the bus at any moment. Print the waiting numbers on 1 line and the peak on the next.

Step 3 and step 4 have an order: off, then on. Step 4 has the capacity. Step 6 asks for the peak, which a program can forget to update.

**State.** Only 2 numbers carry over from stop to stop:

- `load`: how many people are on the bus right now;
- `peak`: the largest `load` seen so far.

Everything else (`d_i`, `u_i`, how many board, how many wait) lives inside 1 stop.

> **Note:** Before you code a simulation, ask "what do I need to remember between steps?" Here it is 2 numbers. When the state is small, the code is small, and there are few places for bugs to hide.

**When is `load` the largest?** People get off before anyone boards, so inside a stop the load first goes down and then up. The highest point of a stop is right after boarding. So it is enough to update `peak` after the boarding step of each stop. If nobody ever boards, the peak is 0.

The shape of the solution:

```
read n and C -> for each stop: get off, board, note who waits, update the peak -> print 2 lines
```

## Coming Up With The Solution

**Example 1:** the sample above, `C = 10`.

**Why this example?** It has each kind of stop. Stop 2 is the important one: the bus arrives with 7, and 6 people wait. If the 2 passengers who leave at stop 2 left first, 5 seats are free, so 5 board and 1 waits. A program that lets people board first sees only 3 free seats and leaves 3 waiting.

**Example 2:** `C = 4`, stops `(0, 4)`, `(4, 6)`, `(1, 0)`. Answer `0 2 0`, peak 4.

**Why this example?** At stop 1 exactly 4 people wait for exactly 4 free seats. Everybody fits, nobody waits. This is where an off-by-one in "free seats" shows: count 1 seat too many and the peak becomes 5, which is more than the bus can hold. At stop 2 the whole bus empties and 4 of the 6 board. At stop 3 nobody waits at all, so the answer is 0.

**Example 3:** `C = 2000000000`, stops `(0, 1500000000)` and `(0, 1000000000)`. Answer `0 500000000`, peak 2000000000.

**Why this example?** Every number fits in `int`. But at stop 2 the question "does everybody fit?" written as `load + u ≤ C` adds 1500000000 and 1000000000. The sum, 2.5·10^9, does not fit in `int`. In C++ and Java the sum wraps around to a negative number, the check says "yes, everybody fits", and the bus ends up with a negative load.

### Brute force

The most literal way: move people 1 at a time. At each stop, take `d_i` passengers off, 1 by 1. Then let the waiting people on 1 by 1, while `load < C`. Whoever is still waiting is the answer for that stop.

```
for each stop:
    repeat d times: load = load - 1
    waiting = u
    while waiting > 0 and load < C:
        waiting = waiting - 1
        load = load + 1
        peak = max(peak, load)
    print waiting
```

This follows the statement word for word, so it is easy to trust. But it does 1 step per person, and a single stop can have 2·10^9 people. That is billions of steps for 1 stop. Fine for tiny tests, hopeless here.

### Optimal

We do not need to move people 1 by 1. We know how many seats are free: `C − load`. So the number who board is simply

```
board = min(u, C - load)
```

and the number who wait is `u − board`. Both cases are inside this 1 line. If everybody fits, `u ≤ C − load` and `board = u`, so nobody waits. If not, exactly the free seats are filled, and `u − (C − load)` people wait.

As a helper (the chapter's style: small functions with clear names):

```
freeSeats() = C - load

for each stop i:
    load = load - d_i                  // rule 3: off first
    board = min(u_i, freeSeats())      // rule 4: as many as fit
    wait_i = u_i - board               // rule 5
    load = load + board
    peak = max(peak, load)             // rule 6
```

Each stop costs O(1), so the whole route costs O(`n`).

**Why is it correct?** The 1-by-1 brute force lets people on while `load < C`, so it stops either when nobody is left (`board = u`) or when `load` reaches `C` (`board = C − load` at the start of boarding). That is exactly `min(u, C − load)`. The formula only skips the counting.

Check it on Example 1. Stop 1: `load` 0, `board = min(7, 10) = 7`, wait 0, `load` 7, peak 7. Stop 2: `load` 7 − 2 = 5, `board = min(6, 5) = 5`, wait 1, `load` 10, peak 10. Stop 3: `load` 6, `board = min(3, 4) = 3`, wait 0, `load` 9. Stop 4: `board = min(5, 1) = 1`, wait 4, `load` 10. Stop 5: `load` 0, `board = min(2, 10) = 2`, wait 0, `load` 2. Waiting `0 1 0 4 0`, peak 10. Correct.

And Example 2, `C = 4`. Stop 1: `load` 0, `board = min(4, 4) = 4`, nobody waits, `load` 4, peak 4. Stop 2: all 4 get off, `load` 0, `board = min(6, 4) = 4`, 2 wait, `load` 4. Stop 3: 1 gets off, `load` 3, `board = min(0, 1) = 0`, nobody waits. Waiting `0 2 0`, peak 4. The peak never passes `C`, as it must.

A quick self-check that comes free with this formula: after every stop, `0 ≤ load ≤ C` must hold. If you print `load` while debugging and see a negative number or a number above `C`, one of the 3 wrong turns below is in your code.

> **Note:** "Free seats" is `C − load`, not `C − load + 1`. When you count the numbers from `a` to `b`, both included, you get `b − a + 1`. But free seats are the seats numbered `load + 1` to `C`, and that is `C − (load + 1) + 1 = C − load`. If you are not sure, try a tiny case: a bus of 4 with 4 people has 0 free seats.

**Wrong turn 1: board first, then get off.** It is easy to write the 2 steps in the wrong order, especially when the input line gives `d` and `u` together. **But this gives the wrong answer!** On Example 1 at stop 2, the bus still holds 7, so only 3 of the 6 board and 3 wait. The statement said the 2 who leave make room first. The answer becomes `0 3 ...` instead of `0 1 ...`.

**Wrong turn 2: 1 seat too many.** Writing `board = min(u, C − load + 1)` comes from counting both ends of a range. It is right whenever the crowd is small, and wrong exactly when the bus fills up. On Example 2 it lets 5 people into a bus of 4. A good sign of this bug: the printed peak is bigger than `C`, which is impossible.

**Wrong turn 3: the `int` sum.** Writing the check as `if (load + u <= C)` with `int` variables. Each value fits in `int`, so the code looks safe, and it passes every small test. On Example 3, `load + u` is 2.5·10^9, which wraps to a negative number in C++ and Java, so the check passes, everybody boards, and the load itself wraps. Our tests include stops where `load + u` reaches almost 4·10^9.

What exactly happens? A 32-bit `int` keeps only the last 32 binary digits, so a result is taken modulo 2^32, about 4.29·10^9, and anything above 2147483647 is read as negative. 2500000000 becomes 2500000000 − 4294967296 = −1794967296. Java does this silently every time. In C++ signed overflow is even worse: it is undefined behaviour, so the compiler may assume it never happens and produce any result. Either way the program prints garbage without any error message.

There are 2 clean fixes. Use 64-bit numbers (`long long` in C++, `long` in Java) for `load`, `C`, `u` and the result. Or avoid the sum: compare `u` with `C − load`, a difference of 2 non-negative values that is at most `C`. Our references do both: 64-bit variables and the `min(u, C − load)` form.

**C++.** Read `C`, `d` and `u` into `long long`. Our helper is a lambda that reads the current state: `auto freeSeats = [&]() { return cap - load; };`. Capture by reference (`[&]`), so it sees the new `load` at every stop; a lambda that captures by value (`[=]`) would keep the load from the moment it was made. Collect the answers in 1 `string` and print once.

**Java.** Make `load` and `cap` static `long` fields, and `static long freeSeats()` reads them. Up to 4·10^4 lines of 2 numbers is a small input, but we still read it fast: our reference reads the bytes itself with a tiny `readLong` helper. `BufferedReader` with `StringTokenizer` works just as well. Never `Scanner`.

**Python and JavaScript.** Python integers do not overflow. In JavaScript every value here is below 2^53, so plain numbers are exact.

**Output format.** The waiting numbers go on 1 line with single spaces between them, and the peak goes on its own line. Build the line in a string and add a space only between numbers, or join a list with `" "`. Most judges forgive a space at the end of a line, but 2 numbers glued together, or the peak on the first line, are wrong answers.

**Corner cases.**

- Nobody ever waits at a stop: `u_i = 0`, the answer is 0.
- Exactly as many people as free seats: everybody boards, the bus is now full.
- Everybody gets off: `d_i` equals the load, the bus is empty before boarding.
- `C = 1`: the bus holds 1 person at a time.
- Nobody ever boards: the peak is 0.
- The largest values: `C = 2·10^9`, crowds of 2·10^9, sums near 4·10^9.

## Writing The Solution

Before typing, check against the checklist:

- Does `load` start at 0?
- Is `d_i` subtracted **before** boarding?
- Are the free seats `C − load`, with no `+ 1`?
- Is the peak updated after boarding, at every stop?
- Is every variable that can meet a sum 64-bit?

[[code-tabs]]

All 5 versions run the same 5 lines per stop: subtract `d_i`, compute `board = min(u_i, C − load)`, record `u_i − board`, add `board` to `load`, and update the peak. The waiting numbers go on 1 line, separated by spaces, and the peak on the next line.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:bus-dry-run]]

At each stop the first frame shows the bus after people get off, and the second shows who boarded and who was left. At stop 2 the load drops from 7 to 5 before boarding, which is why 5 of the 6 get on. At stop 4 only 1 seat is free, so 4 people wait. The peak reaches 10 at stop 2 and stays there.

The corner cases by hand:

- `C = 1`, 1 stop `(0, 0)`: nobody boards, waiting `0`, peak 0.
- `C = 1`, 1 stop `(0, 5)`: 1 boards, 4 wait, peak 1.
- `C = 5`, stops `(0, 5)`, `(5, 5)`, `(5, 5)`: everybody fits every time, waiting `0 0 0`, peak 5.
- `C = 2000000000`, `(0, 2000000000)`: everybody fits, peak 2000000000.

Then a stress test against the 1-by-1 version on tiny buses:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The tiny buses have 1 to 10 seats and crowds up to 12, so they fill up all the time. Our solution agreed on all 300. The board-first version differed on 235 of them and the extra-seat version on 260. The `int` version agreed on all 300: its bug needs numbers near 2·10^9, which tiny tests never reach. That is why we also run it on large tests. The `brute.py` in our bundle writes the same rules with `if` and `else` and Python's unbounded integers instead of moving people 1 by 1, so it can also check the samples with huge crowds.

> **Note:** A stress test with small numbers can never find an overflow. Keep at least 1 hand-made test with the largest values the constraints allow, and make sure that some sum or product in it passes 2^31.

**Time complexity:** O(`n`): constant work per stop.

**Space complexity:** O(`n`) for the output line; the state itself is 2 numbers.

Interesting observations:

- **Order inside a step.** Off before on changes the answer at every stop where the bus is full.
- **A formula for a loop.** `min(u, C − load)` replaces "board 1 by 1 while there is room".
- **Safe values, unsafe sums.** Every input fits in `int`; the trouble starts when 2 of them are added.

How we tested it:

- The 1-by-1 brute force checked tiny buses.
- Stops where the bus is full and people get off catch "board first".
- Crowds equal to the free seats catch the extra seat.
- Capacities and crowds near 2·10^9 catch the `int` sum.

Common mistakes:

- Boarding before getting off.
- Counting `C − load + 1` free seats.
- Adding 2 values near 2·10^9 in `int`.
- Forgetting the peak, or updating it before boarding.
- Printing the peak on the same line as the waiting numbers.

Related problems in this chapter: `lift-floor-trail` (another vehicle that follows a fixed list of stops) and `tank-fill-schedule` (a level that goes up and down with a limit).

Interview follow-ups:

- **What if the bus has `C` seats and `S` standing places, and people take a seat when they can?** Keep 2 counters, seated and standing. Boarding fills free seats first, then free standing places. For getting off, the statement must say who leaves: seated or standing passengers. A simulation is only as exact as its rules, so this is the first question to ask.
- **What if there are `k` buses, 1 after another, on the same route?** Run the simulation once per bus; the waiting people at stop `i` become the `u_i` for the next bus. That is O(`n · k`).
- **What if we want the total number of people left behind on the whole route?** Add up the waiting numbers. With 4·10^4 stops and up to 2·10^9 people waiting at each, the total can reach 8·10^13, far beyond `int`. So the sum needs `long long` or `long` too, even in a program where every single value fits in `int`.
- **What if we also want the stop where the peak happened first?** Remember the index when `load` becomes strictly greater than `peak`; a later stop with the same load does not replace it.

**Revision card:** state is `load` and `peak`. At each stop: `load −= d`, `board = min(u, C − load)`, wait `u − board`, `load += board`, `peak = max(peak, load)`. O(`n`). Traps: board before getting off, `C − load + 1`, `load + u` overflowing `int`.

**Write down the order of the rules, keep only the state you need, and use 64-bit numbers as soon as 2 large values meet.**
