## Problem

**There are `t` days. On each day a string `s` of `n` letters `A` and `B` lists the ticket sales of 2 counters in order. After every sale, the counter with strictly more tickets leads; on a tie nobody new takes over. Write down who leads after each sale, skipping ties, and print how many times 2 neighbours in that list differ.**

```
Input:
3
6
AABBBA
5
BABAB
8
BBAAAABB

Output:
1
0
1
```

On the first day `A` leads for 3 sales, there is a tie, and then `B` leads: 1 change. On the second day `B` leads, ties, leads again, ties, leads again: the leader never switches, so 0. On the third day `B` leads first, then `A`: 1 change.

## Understand The Problem

**Reading the statement.** This is the first problem of the set, so it should take minutes, not half an hour. The only danger is the definition. 3 phrases decide everything: **strictly more**, **skipping ties**, and **neighbours in that list differ**. Read each 1 slowly before you type.

The story: a mela in Pune has 2 ticket counters, `A` and `B`. Every sale is written in a log, 1 letter per ticket. The organiser wants to know how often the lead switched from 1 counter to the other during the day. Without the story: walk through a string of `A`s and `B`s, keep 2 totals, and count switches of the strict leader.

The phrases, 1 by 1:

- **"Strictly more".** After a sale, `A` leads only if `A` has sold more tickets than `B`. Equal totals mean nobody leads at that moment.
- **"Skipping ties".** A tie is not written into the list at all. So a tie can never be a change by itself, and it does not erase the old leader.
- **"Neighbours in that list differ".** The very first entry of the list has no neighbour before it. So the first lead of the day is not a change. A change is always "from `A` to `B`" or "from `B` to `A`".
- **`t` days, sum of `n` ≤ 2·10^5.** Each day must be handled in about O(`n`), and every variable must start fresh each day.

Let's turn sample 1, day 1, `AABBBA`, into the list by hand:

| sale | letter | A | B | who leads |
| --- | --- | --- | --- | --- |
| 1 | A | 1 | 0 | A |
| 2 | A | 2 | 0 | A |
| 3 | B | 2 | 1 | A |
| 4 | B | 2 | 2 | tie, skipped |
| 5 | B | 2 | 3 | B |
| 6 | A | 3 | 3 | tie, skipped |

The list is `A A A B`. Only the pair `A B` differs, so the answer is 1. The tie at the end changes nothing.

The misreadings behind the wrong solutions:

- Counting the first lead of the day as a change "from nobody to `A`".
- Counting every moment a tie is broken, even when the same counter takes the lead back.
- Forgetting to clear the leader when a new day starts.

> **Note:** When a statement defines a count through a list ("write down ..., then count ..."), build that list by hand for 1 sample before you code. It takes 1 minute and shows you exactly what the first element and the skipped elements do.

The shape of the solution:

```
read t -> for each day: read n and s -> walk once, keep A minus B and the last leader -> print 1 number
```

## Coming Up With The Solution

> **Note:** Set A, problem A1. Suggested time: 8 minutes. If you are still stuck when that time runs out, move on and come back after the set; read the hints only when you upsolve. A1 is the problem you want accepted on the first try, because every wrong submission adds penalty time.

We do not need 2 separate totals. Only their difference matters. Let `diff` be the number of tickets sold by `A` minus the number sold by `B`. Each `A` adds 1, each `B` subtracts 1. After a sale:

- `diff > 0` means `A` leads,
- `diff < 0` means `B` leads,
- `diff = 0` is a tie.

So the list from the statement is just the sign of `diff` after each sale, with the zeros removed.

**Example 1:** `AABBBA` → 1.

**Why this example?** It ends on a tie. The values of `diff` are 1, 2, 1, 0, −1, 0. The list of signs without zeros is `A A A B`. The final tie does not undo the switch to `B` and does not add a change.

**Example 2:** `BABAB` → 0.

**Why this example?** It is full of ties, and still nothing changes. The values of `diff` are −1, 0, −1, 0, −1. The list is `B B B`. `B` loses the lead to a tie twice, but every time it is `B` again who gets ahead. A program that counts "a tie was broken" would print 2 here.

**Example 3:** `ABBAABBABA` → 3.

**Why this example?** Here the lead really swings. The values of `diff` are 1, 0, −1, 0, 1, 0, −1, 0, −1, 0. The list is `A B A B B`, with 3 neighbours that differ. Notice the last part: `B`, tie, `B` again. That is not a fourth change.

**Example 4:** `B` → 0.

**Why this example?** It has a leader but no change. The list is just `B`. The first lead is never a change, so the answer is 0, not 1.

A useful fact about this problem: `diff` moves by exactly 1 at each sale. To go from positive to negative it must pass through 0. So a change of leader always happens right after a tie. The reverse is not true: after a tie the same counter can get ahead again, as in Example 2. Ties are the only places where a change *can* happen, but not every tie is a change.

Edge cases, before any code:

- `n = 1`: 1 leader, 0 changes.
- All sales by 1 counter: that counter leads all day, 0 changes.
- A day that ends on a tie: the last leader stays as it was.
- The answer is never more than `n / 2`, because between 2 changes there are at least 2 sales.

### Brute force

Follow the statement word by word. After sale `i`, count the `A`s and the `B`s in the first `i` letters from scratch. Write down the leader, or skip on a tie. At the end, compare every entry of the list with the entry before it.

```
leaders = empty list
for i = 1 .. n:
    a = number of 'A' in s[1..i]
    b = number of 'B' in s[1..i]
    if a > b: append 'A' to leaders
    if b > a: append 'B' to leaders
changes = number of j >= 2 with leaders[j] != leaders[j - 1]
```

It is clearly correct, because it is the statement itself. But recounting from scratch costs `i` steps for sale `i`, so a day costs about `n^2 / 2` steps. For `n` = 2·10^5 that is 2·10^10: far too slow. We keep this version only as a checker for tiny tests.

### Optimal

2 small improvements make it linear.

First, keep `diff` as a running value instead of recounting. 1 sale changes it by 1, so updating it costs O(1).

Second, we do not need to store the whole list. To count differing neighbours, we only need the **last entry** written so far. Call it `leader`. Before the first lead of the day it is empty; we write `-` for "nobody yet".

```
diff = 0, leader = '-', changes = 0
for each letter c in s:
    diff = diff + 1 if c == 'A' else diff - 1
    if diff == 0: continue              // a tie: skip, keep the old leader
    ahead = 'A' if diff > 0 else 'B'
    if leader != '-' and ahead != leader:
        changes = changes + 1
    leader = ahead
print changes
```

Why is this the same as the statement? The variable `leader` is always the last entry written into the list. On a tie we skip, exactly as the statement skips. When a new entry `ahead` is written, it is compared with the entry before it, which is `leader`. The check `leader != '-'` makes sure the first entry is not compared with anything. So `changes` counts the differing neighbours, 1 by 1.

Let's run it on Example 3, `ABBAABBABA`. After `A`: `diff` = 1, `leader` becomes `A`, no change (first entry). After `B`: tie, skip. After `B`: `diff` = −1, `ahead` = `B` differs from `A`, `changes` = 1. Tie. After `A`: `diff` = 1, `A` differs from `B`, `changes` = 2. Tie. After `B`: `diff` = −1, `changes` = 3. Tie. After `B`: `diff` = −1 again, `ahead` = `B` equals `leader`, no change. Tie at the end. Answer 3.

**Wrong turn 1: the first lead is a change.** It is tempting to start with `leader = '-'` and simply count every time `ahead != leader`. **But this gives the wrong answer!** The first comparison is `'A' != '-'` or `'B' != '-'`, which is always true, so every day gets 1 extra. On sample 1 that prints 2, 1, 2 instead of 1, 0, 1. The statement counts neighbours in the list, and the first entry has no neighbour before it.

**Wrong turn 2: count broken ties.** Another quick idea uses the fact we proved: a change happens only right after a tie. So why not count every sale that turns `diff` from 0 into something else? Because the fact goes only 1 way. After `B`, tie, the next sale can be `B` again. On `BABAB` this idea counts 2, but the leader is `B` the whole day. You must remember **who** led before the tie, not only that there was a tie.

**Wrong turn 3: a leader that survives the night.** In C++ or Java it is easy to declare `leader` once, at the top, outside the loop over days. Then day 2 starts with day 1's last leader. If day 2's first leader is the other counter, the program counts a change that never happened. This bug is sneaky: in both of our samples every day starts with the same counter that ended the previous day, so the samples pass. Our hidden tests have up to 10^4 short days, and there the extra changes appear quickly.

**Another correct way.** The fact about ties gives a second solution. Remember the sign of `diff` just before it last became 0. Each time `diff` leaves 0, compare the new sign with the remembered 1, and count a change if they differ. This is the same as our loop, seen from the ties instead of from the leader. Both are 1 pass and both are correct. Pick the 1 you can write without thinking; in a contest that is worth more than elegance.

**How to check it in 2 minutes before you submit.** You have the samples, and they pass. Now type 3 tiny inputs of your own: `A` and `B` as 2 days (answers 0 and 0), `ABAB` (answer 0), and `ABBA` (answer 1). They cover the reset, the tie that gives the lead back, and a real switch. Writing the expected answers first and then running the program is the habit that saves penalties on A1 and A2.

> **Note:** Declare every per-test variable inside the loop over tests. Then a fresh value for each test is automatic, and you never have to remember a list of things to reset.

**C++.** Read `n` and `s` with `cin >> n >> s`. Every number fits in `int`: `diff` stays between −2·10^5 and 2·10^5, and the answer is at most 10^5. Use `char leader = '-'` inside the day loop. Collect all answers in 1 `string` and print it once.

**Java.** Read the string with `next()` and call `toCharArray()`. Compare characters with `'A'`, not with the string `"A"`: `s[i] == 'A'` compares 2 `char` values, which is correct. Use `BufferedReader` and 1 `StringBuilder` for the output; with 10^4 days, printing line by line with `System.out.println` is slower than it needs to be.

**Python.** Read all tokens at once with `sys.stdin.buffer.read().split()`. The string comes as bytes; our reference decodes it into a list of characters, so `s[i] == "A"` compares 2 strings. Comparing a byte value with `"A"` is always false, and then every sale looks like a `B`.

## Writing The Solution

Before typing, check:

- Is `leader` set to `-` at the start of **every** day?
- Does a tie `continue` without touching `leader`?
- Is a change counted only when `leader` is not `-`?
- Is `leader` updated after the comparison, not before it?

[[code-tabs]]

All 5 versions are the same single loop. Each sale moves `diff` by 1. On a tie the loop skips to the next sale. Otherwise the counter that is ahead is compared with the last leader, and the change is counted only when there was a leader and it was the other counter. Each day adds 1 number to the output, and the output is printed once.

## Testing / Reflection

Let's watch the Python version on sample 2: `ABBAABBABA`, then `B`.

[[visual:lead-dry-run]]

On day 1 the leader is written 5 times: `A`, `B`, `A`, `B`, `B`. The counter `changes` goes 0, 1, 2, 3, 3: the last `B` comes after a tie but finds `B` already as the leader. On day 2 the only sale makes `B` the leader, and since there was no leader before, nothing is counted. The answers are 3 and 0.

The edge cases by hand:

- `A`: `leader` becomes `A`, `changes` stays 0. Correct.
- `ABAB`: `A`, tie, `A`, tie. 0 changes.
- `AAAAAA`: `A` all day, 0 changes.
- 2 days `AB` and `BA`: each day prints 0, and only a fresh `leader` gives that.

Then a stress test against the brute force:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests have up to 6 days of 1 to 12 sales. Our solution agreed on all 300. The "first lead counts" version differed on every single 1, and the "broken ties" version on about half of them.

> **Note:** A stress test with only 1 test case per input can never catch a missing reset. Let the generator put several days into 1 input, as ours does, and the reset bug shows up within a few seeds.

**Time complexity:** O(`n`) per day, O(sum of `n`) in total: 1 pass, O(1) work per sale.

**Space complexity:** O(`n`) for the string; the counting itself needs only 3 variables.

Interesting observations:

- **Keep the difference, not 2 totals.** Only the sign of `A − B` matters, and it moves by exactly 1 per sale.
- **A change needs a tie, but a tie is not a change.** The leader can only switch through a tie, yet the same counter can win the lead back.
- **Store the last entry, not the list.** To count differing neighbours in a list you are building, the previous entry is all you need.

How we tested it:

- The brute force recounts totals from scratch on tiny days.
- Days like `BABAB` catch "count every broken tie".
- Every day with at least 1 lead catches "the first lead counts".
- Up to 10^4 short days with different first leaders catch the missing reset.
- Long days of 2·10^5 sales check the speed and the large answers.

Common mistakes:

- Counting the first lead of the day.
- Counting a tie, or every broken tie, as a change.
- Using `>=` instead of `>`, so a tie hands the lead to `A`.
- Declaring `leader` outside the loop over days.

In a live contest, the mistake most likely to cost you a penalty here is the missing reset: the samples pass, you submit in 4 minutes, and the verdict is wrong answer on a hidden test with many days. 10 seconds of checking that every variable is declared inside the day loop saves 10 minutes of penalty.

Related problems in this chapter: `double-letter-trim` (another walk over a string where neighbours decide the count) and, from the reading-statements chapter, `many-tests-light-reset` (resetting state between test cases).

Interview follow-ups:

- **What if there are 3 counters?** Keep 3 totals and the last leader. After each sale, a counter leads only if it is strictly above both others; otherwise skip. With 3 counters a change no longer needs an exact tie of all 3, so the shortcut through `diff` is gone, but the loop is the same.
- **What if a tie should count as its own state?** Then write `T` into the list for ties and count differing neighbours. The code gets shorter: no `continue`, and `leader` takes 3 values.
- **What if the log is huge and arrives 1 sale at a time?** Our loop already reads each letter once and keeps 3 numbers, so it works on a stream of any length without storing the string.
- **What if we also want the longest time 1 counter stayed in the lead?** Remember the sale index of the last change, and when a change happens, compare the length of the finished lead with the best so far. Do not forget the lead that is still running when the day ends.

**Revision card:** keep `diff = A − B`; on `diff = 0` skip; otherwise the counter ahead is compared with the last leader, and a change is counted only if there was a leader before and it was the other counter. Traps: counting the first lead, counting every broken tie (`BABAB` has 0 changes), and a leader that is not reset between days.

**Write down the list the statement describes, keep only its last entry, and start every day from nobody.**
