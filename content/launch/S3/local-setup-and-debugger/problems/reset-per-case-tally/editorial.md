## Problem

**Given `t` wings, each with its own list of votes for member numbers, print for every wing the member number with the most votes and its count; a tie goes to the smallest number.**

```
Input:
3
5
3 1 3 2 1
1
42
4
5 3 5 3

Output:
1 2
42 1
3 2
```

In wing 1, members 1 and 3 have 2 votes each and member 2 has 1, so the smaller of the 2 leaders, member 1, wins with 2 votes. Wing 2 has a single vote, for member 42. In wing 3, members 3 and 5 have 2 votes each, so member 3 wins with 2. Member 3 also got 2 votes in wing 1, but those belong to another election.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **Every wing is a separate election.** The votes of 1 wing never count in another wing, even when the same member number appears in both.
- **The winner has the most votes in its own wing.** We print the member number and that count.
- **A tie goes to the smallest member number.** So every wing has exactly 1 correct line.
- **Every wing has at least 1 vote.** So there is always a winner, and no empty case to handle.

The shape of the solution, before we know it:

```
read t -> for each wing: count its votes, find the winner, print -> get ready for the next wing
```

The last arrow is the whole problem. "Get ready for the next wing" sounds like nothing, and that is why it is forgotten.

> **Note:** Problems with many test cases in 1 input are everywhere in contests. Every variable that belongs to 1 case must start fresh in the next case: counters, best values, flags, arrays. A bug here is silent: the first case is always right, so the first sample usually passes.

### Questions about the input

- How many wings? **Up to 10^5.**
- How many votes in 1 wing? It is not fixed, but **the sum of `n` over all wings is at most 2 · 10^5.** So there can be 10^5 tiny wings, or 1 huge wing, or anything in between.
- How big is a member number? **From 1 to 10^6.** That is small enough for a plain array of counters: 10^6 + 1 `int` values are about 4 MB.

### Questions about the output

- How many lines? **`t`.** 1 line per wing, in the order of the input.
- What is on a line? **2 numbers**: the winner's member number and the winner's votes.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 3 wings above → `1 2`, `42 1`, `3 2`.

**Why this example?** Wing 1 and wing 3 both have a tie, so the rule "smallest number" decides 2 times. And member 3 appears in wing 1 and in wing 3. If the 2 votes from wing 1 are still counted in wing 3, member 3 gets 4 votes there, and the answer becomes `3 4`.

**Example 2:** wing 1 has the votes `1 2 2`, wing 2 has `1000000 999999 1000000` → `2 2`, `1000000 2`.

**Why this example?** Wing 1 uses only tiny numbers. Wing 2 uses the largest possible number, 1000000. A program that guesses the size of its array from the first wing has room for 3 counters, and then wing 2 asks for counter number 1000000.

**Example 3:** wings `6 6 6 1`, `8 9` and `9 9 8` → `6 3`, `8 1`, `9 2`.

**Why this example?** The top count goes down: 3 votes, then 1, then 2. A program that remembers the best count of wing 1 thinks that nobody in wing 2 or wing 3 is good enough, and prints `6 3` 3 times.

What did we do by hand? For each wing we **made a fresh tally sheet**, put 1 stroke next to a member for every vote, and looked for the longest row of strokes. Then we **threw the sheet away** and took a new one for the next wing.

Observations:

- A counter per member number does the tally: `cnt[v]++` for every vote `v`.
- The winner can be kept while counting: after `cnt[v]++`, member `v` becomes the best if its count is bigger than the best count, or equal to it with a smaller number.
- "A fresh sheet" is the only hard part. A sheet of 10^6 + 1 counters is big, and there can be 10^5 wings.

### Brute force

Let's first write something we are sure is correct: really take a fresh sheet for every wing.

```
for each wing:
    set all cnt[0..10^6] to 0
    best_id = 0, best_cnt = 0
    for each vote v:
        cnt[v] += 1
        if cnt[v] > best_cnt, or cnt[v] == best_cnt and v < best_id:
            best_id = v, best_cnt = cnt[v]
    print best_id, best_cnt
```

This is clearly correct. But look at the first line of the loop. It writes 10^6 + 1 counters, every wing, even a wing with only 2 votes. Our anti test has 10^5 wings of 2 votes each. That is 10^5 · 10^6 = 10^11 writes, to handle only 2 · 10^5 votes. We timed this version in C++, with a fast `memset`, at about 18 seconds, against a limit of 1 second.

> **Note:** "The sum of `n` over all cases is at most 2 · 10^5" is a promise about the total work, not about 1 case. It means O(sum of `n`) is fine, but anything that costs O(10^6) per case, like cleaning a whole array or making a new one, can be 10^5 times too much.

### Optimal

The fix is to clean only what we dirtied. A wing with 2 votes changed at most 2 counters. If we remember the votes of the wing, we can set exactly those counters back to 0 after printing.

```
cnt[0..10^6] = 0, made once
for each wing:
    read the n votes into a list
    best_id = 0, best_cnt = 0
    for each vote v:
        cnt[v] += 1
        c = cnt[v]
        if c > best_cnt, or c == best_cnt and v < best_id:
            best_id = v, best_cnt = c
    print best_id, best_cnt
    for each vote v: cnt[v] = 0
```

Why is this correct? At the start of every wing, all counters are 0. That is true before wing 1, because the array is made full of zeros. And at the end of a wing, every counter that is not 0 belongs to a member who got a vote in that wing, so it is in the list, so the last loop sets it back to 0. So every wing starts with a clean sheet, exactly like the brute force, but the cleaning costs only `n` steps. Over all wings that is the sum of `n`, at most 2 · 10^5.

Why is the running best correct? Let `M` be the top count of the wing, and `x` the smallest member with `M` votes. When `x` gets its `M`-th vote, the best count so far is at most `M`. If it is smaller, `x` takes over. If it is equal, the current best has `M` votes too, so its number is bigger than `x`, and `x` takes over again. After that, nobody can pass `M`, and nobody with `M` has a smaller number. So the best at the end is `x`.

Now the tempting wrong turn. A first version often looks like the plan above without its last line. The counters are made once, globally, and every wing counts into them. It passes sample 2 and wing 1 of every sample. **But this gives the wrong answer!** On sample 1, wing 3 starts with `cnt[3] = 2` and `cnt[1] = 2` left over from wing 1. The votes `5 3 5 3` push `cnt[3]` to 4, and the program prints `3 4` instead of `3 2`. Sample 3 shows it too: member 9 got 1 vote in wing 2, so in wing 3 it reaches 3 and the line is `9 3`.

The second wrong turn comes from trying to save memory. "Why make 10^6 + 1 counters? Let me look at the first wing, find its largest number, and make the array that big." On sample 1 the array gets 4 slots, for numbers 0 to 3. Wing 2 then does `cnt[42]++`. In C++, `operator[]` does not check the index, so this reads and writes 4 bytes that belong to something else. On sample 1 it happens to land in unused heap bytes and every answer still comes out right. On sample 2 the array has 3 slots and wing 2 writes `cnt[1000000]`, about 4 MB past the end, into memory the program does not own. The program is killed with a segmentation fault and prints nothing. Size an array by the constraints, never by the data you saw first.

The third wrong turn is the quietest. The counters are cleaned correctly, but `best_id` and `best_cnt` are declared once, above the loop over wings, "to avoid declaring them again and again". On sample 3, wing 1 leaves `best_cnt = 3`. In wing 2, members 8 and 9 reach only 1 vote, which is not more than 3, so `best_id` stays 6, and the program prints `6 3` again. The cure is simple: declare per-case variables inside the case loop. Then they cannot leak.

**C++.** The reference makes `vector<int> cnt(1000001, 0)` once, outside the loop, and keeps the wing's votes in a `vector<int>` that is resized for every wing. `best_id` and `best_cnt` are declared inside the loop. The output goes into 1 `string`, printed once at the end.

**Java.** `int[] cnt = new int[1000001]` is made once and starts full of zeros. The votes go into an `int[]` that grows when a bigger wing comes. Numbers are read with a small reader on a `DataInputStream`, which matters with up to 3 · 10^5 numbers in the input. Java checks array indexes, so the "sized by the first wing" bug throws `ArrayIndexOutOfBoundsException` instead of writing into a stranger's memory.

**Python.** A list `[0] * (10**6 + 1)` at module level, and a `list` of the wing's votes. Making a new list of 10^6 + 1 zeros for every wing would be the slow brute force again, so Python follows the same "clean what you used" plan.

**JavaScript and C.** An `Int32Array(1000001)` in JavaScript and a `static int cnt[1000001]` in C, both full of zeros at the start, with the same cleaning loop.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the counting array made once, with 10^6 + 1 slots, before the loop over wings?
- Are `best_id` and `best_cnt` declared or set to 0 inside the loop, for every wing?
- After printing, are exactly the counters of this wing's votes set back to 0?
- Does a tie go to the smaller member number?
- Is nothing of size 10^6 cleaned, copied or made inside the loop?

[[code-tabs]]

The C++ code counts each vote, keeps the best member while counting, prints 1 line, and then walks the same votes again to set their counters back to 0. The Java code does the same with 2 `int[]` arrays and a `StringBuilder`. The Python version is the same plan with lists.

## Testing / Reflection

Let's run the code on 2 small wings: `4 2 4`, then `7 2`. Member 2 is in both wings, so we can watch its counter get cleaned in between.

[[visual:tally-dry-run]]

In wing 1, member 4 gets 1 vote, member 2 gets 1, member 4 gets a 2nd. Member 4 wins with 2 votes, and the cleaning loop sets the counters of 4, 2 and 4 back to 0. In wing 2, member 7 gets 1 vote and member 2 gets 1 vote. Because its counter was cleaned, member 2 has 1 vote, not 2. Both have 1, so the smaller number 2 wins, and the line is `2 1`. Without the cleaning, member 2 would have 2 votes, and the line would be `2 2`.

### How the tools catch it

The 3 wrong programs have 2 different kinds of bugs. One touches memory that is not its own. The other 2 use valid memory but keep old values. Different tools catch them.

First, warnings. `g++ -Wall -Wextra` prints nothing for any of the 3 programs. They are all legal C++.

Second, the memory bug. Compile the "sized by the first wing" program with the sanitizers and run it on sample 1:

```
g++ -std=c++17 -g -Wall -Wextra -fsanitize=address,undefined main.cpp -o main
./main < in1.txt
```

On a plain run this input printed the right answer. With AddressSanitizer it stops at once (trimmed):

```
ERROR: AddressSanitizer: heap-buffer-overflow on address 0x5020000000b8
READ of size 4 at 0x5020000000b8 thread T0
    #0 in main main.cpp:23
0x5020000000b8 is located 152 bytes after 16-byte region
```

The region is 16 bytes, which is 4 `int` counters, numbers 0 to 3. The bad address is 152 bytes after its end, so at byte 168, which is counter number 42. Line 23 is `cnt[v]++;`. The bug is found on the sample where the plain run looked perfect. With `-D_GLIBCXX_DEBUG` instead, sample 2 gives the message in plain words:

```
Error: attempt to subscript container with out-of-bounds index 1000000, but
container only holds 3 elements.
```

Third, the stale values. A sanitizer cannot see them, because every read is inside the array. Here the debugger helps. Compile the "never cleaned" program with `-g`, run `gdb ./main`, and set a breakpoint on the line that reads `n`, line 15: `break 15`, then `run < in1.txt`. It stops before wing 1, `continue` stops before wing 2, and `continue` again stops before wing 3. Now `print cnt[3]` shows `2`. A new wing should start with every counter at 0, so this 2 is the bug, caught before wing 3 even reads a vote.

The same idea finds the best value that is not reset. In that program, `break 30` stops at the line that prints. At the 2nd stop, in wing 2, `print best_id` shows `6`, `print best_cnt` shows `3`, and `print cnt[8]` shows `1`. Member 8 is the real leader of wing 2 with 1 vote, but the program is still holding member 6 from wing 1. You could also type `watch best_cnt` and let gdb stop every time it changes: it never changes in wing 2, which is the bug.

> **Note:** A quick test for any multi-case program: put the same case in the input 2 times, or put a case first and then again last. A correct program prints the same line both times. The "never cleaned" program prints `5 3` and `5 6` for 2 copies of the wing `5 5 5`, which our edge tests check.

**Time complexity:** O(sum of `n`). Every vote is counted once and cleaned once. Making the array once costs 10^6 + 1 steps, done 1 time, not once per wing.

**Space complexity:** O(10^6) for the counters, about 4 MB, plus O(`n`) for the votes of 1 wing.

Interesting observations:

- **Clean only what you dirtied.** Remembering the touched slots turns an O(10^6) reset into an O(`n`) reset.
- **Declare per-case variables inside the case loop.** Then the language resets them for you.
- **Size arrays from the constraints.** The first test case says nothing about the next.
- **The first case is always right.** A reset bug shows only from case 2 onwards, so test with several cases that share numbers.

How we tested it:

- The brute force, with a fresh dictionary for every wing, checked every small test.
- Wings built from the same small pool of numbers, with the biggest wings first, catch both "never cleaned" and "best not reset".
- A first wing with only numbers up to 10, followed by wings with numbers close to 10^6, catches the array sized by the first wing.
- 10^5 wings of 2 votes each catch the `memset` of the whole array.
- Many ties, including ties between 1 and 1000000, check the "smallest number" rule.

Common mistakes:

- Counting into a global array and never cleaning it.
- `memset` or `fill` of all 10^6 counters in every case.
- Making the array as big as something seen in the first case.
- Keeping the best id or best count from the previous case.
- Breaking a tie towards the larger number, or towards the member who reached the count first.

Related problems in this chapter: `shelf-position-lookup` (array slots and the 2 ends of an array) and `first-broken-entry` (a ledger where each rule must be checked before the change it guards).

Interview follow-ups:

- **What if member numbers go up to 10^9?** An array is too big. Use a hash map per case (`unordered_map` or `HashMap`), or sort the wing's votes and count equal runs. Clearing a hash map costs about its size, so it fits the sum-of-`n` budget.
- **What if you must print the top 3 members of each wing?** Count as before, then sort the distinct members of the wing by (count down, number up) and print the first 3. The cleaning step is the same.
- **Is there a way without the second loop?** Yes: keep a "stamp" per counter, the number of the wing that last wrote it. If the stamp is old, treat the counter as 0. That avoids the cleaning loop, at the cost of a 2nd array.

**Revision card:** for many test cases with counters over ids up to 10^6, make 1 counting array once, sized by the constraints. In each case count, keep the best as you go, print, then set back to 0 only the counters of that case's ids. Declare per-case variables inside the loop. Never clean the whole array per case.

**Every case starts on a clean sheet: clean only the counters you used, and declare everything that belongs to a case inside its loop.**
