## Problem

**A day book has `n` entries that open accounts, deposit, withdraw and transfer money. Skip every entry that breaks a rule, report the first such entry, and print the final balance of every open account.**

```text
Input:
8
O 7
O 3
D 7 500
T 7 3 200
W 3 250
T 3 3 100
D 9 50
W 7 300

Output:
BROKEN 5
2
3 200
7 0
```

Why this output? Accounts 7 and 3 are opened. Account 7 gets 500 and sends 200 to account 3, so account 7 has 300 and account 3 has 200. Entry 5 wants 250 from account 3, but it has only 200, so entry 5 is broken. Entry 6 moves money from account 3 to account 3, which is broken. Entry 7 uses account 9, which was never opened, so it is broken too. Entry 8 takes all 300 from account 7, which is allowed. The first broken entry is 5, and the 2 accounts end with 200 and 0.

This problem has no clever algorithm. A map of balances and 4 careful checks solve it. So why is it in a chapter about local setup and the debugger? Because the easy-looking code has bugs of a new kind. Most of its bugs have no overflow, no bad index and no crash. The program runs to the end and prints an answer that looks believable and is wrong. For these bugs, the compiler warnings and the sanitizers stay silent. The tool that helps is the debugger: you stop the program at the right line and look at the state.

In this editorial we do 4 things. We understand the rules until we can say them without looking. We build a slow solution that we fully trust. We build the fast solution and prove it. And we meet 8 tempting wrong turns, run them on real inputs, and catch the 5 that come with this problem using a debugger, a flag or an `assert`.

## Understand The Problem

Let's not jump to code. A system helps here: first read the rules slowly, then ask questions about the input and the output, and only then think about the solution. This way we make fewer mistakes.

Break the statement into parts. The key parts are in bold.

- **The entries are processed in order.** Whether an entry is broken depends on what happened before it. `D 9 50` is broken if account 9 is not open yet, and fine if an earlier entry opened it.
- **A broken entry changes nothing.** It does not open an account, and it does not move a single rupee. The book simply goes on with the next entry.
- **We report only the first broken entry.** Later broken entries are skipped too, but their numbers are not printed.
- **The final list is about open accounts only.** A number that appeared in a broken entry but was never opened is not an account, and it must not appear in the output.
- **The entries are numbered from 1.** The answer `BROKEN 5` means the 5th line after the first line, not the 5th index of a 0-based array.

Now the 4 kinds of entries and their rules, written in one table:

| Entry | Meaning | Broken when |
|---|---|---|
| `O x` | open account `x` with balance 0 | `x` is already open |
| `D x v` | add `v` rupees to account `x` | `x` is not open |
| `W x v` | take `v` rupees from account `x` | `x` is not open, or its balance is less than `v` |
| `T x y v` | move `v` rupees from `x` to `y` | `x` or `y` is not open, or `x = y`, or the balance of `x` is less than `v` |

Read the last row again. A transfer has 4 ways to be broken. A deposit has only 1. When you write code, you will write 1 condition per way, and a missing condition is exactly the kind of bug that no tool shouts about.

The function we need to write looks like this:

```text
solve(entries) -> (first_broken_index_or_0, sorted list of (account, balance))
```

We do not know the solution yet. But we have a feeling about the shape of the answer: we walk through the entries once, we remember something about each account, and at the end we print what we remembered.

> **Note:** In an interview, ask the questions before you write code. "Can an account be opened twice?" "Does a broken entry change anything?" "Is a balance of exactly `v` enough for a withdrawal of `v`?" Each answer removes one wrong program. Here the statement already answers these, but you should still say them aloud: it shows the interviewer that you check the rules before the code.

### Questions about the input

The entries are a list, so we ask the usual questions about a list, then about the numbers inside.

- **Can the list be empty?** No. `n` is from 1 to 10^5, so there is at least 1 entry. But the book can still end with no open account: the entry `D 1 5` alone is broken, and the output is `BROKEN 1` and `0`.
- **Are the entries sorted in some way?** No. The order is the story. We must process them exactly as given.
- **Can the same entry appear twice?** Yes. 2 `O 7` entries in a row is the classic case: the first opens the account, the second is broken.
- **How many entries?** Up to 10^5. A solution that does about 10^5 steps per entry would need 10^10 steps. That is too slow. We want about `log n` steps per entry.
- **How big is an account number?** From 1 to 10^9. We cannot make an array with 10^9 cells for every account number (that is about 4 GB for `int` cells, far above the 256 MB limit). We need a map, or we must compress the numbers.
- **Can an account number be 0 or negative?** No. It is at least 1.
- **How big is an amount `v`?** From 1 to 10^9. It fits in an `int` and is never 0. So a deposit always changes the balance.
- **How big can a balance get?** Every deposit adds at most 10^9, and there are at most 10^5 entries. So a balance is at most 10^5 · 10^9 = 10^14. That is more than 2^31 − 1 = 2147483647, so **balances must be 64-bit**: `long long` in C++ and `long` in Java.
- **Can a balance be negative?** Not if we follow the rules. A withdrawal or a transfer is accepted only when the balance is at least `v`. So balances stay at 0 or above. This will matter later, when we write an `assert`.
- **Are the letters always capital `O`, `D`, `W`, `T`?** Yes, the constraints say so. We do not need to handle `o` or `d`.
- **Can `x = y` happen in a `D` or a `W`?** Those entries have only 1 account number, so no. Only a `T` can have `x = y`.

> **Note:** These questions are short, but a different answer changes the solution. If account numbers were at most 1000, an array would do. If the amounts could be 0, a "deposit of 0" would still be a valid entry. If balances could not pass 2^31, `int` would be safe. Always connect the answer to the code you will write.

### Questions about the output

- **What does the output look like?** Line 1 is `ALL OK` or `BROKEN i`. Line 2 is the number `c` of open accounts. Then `c` lines, each `x b`.
- **What is the range of `i`?** From 1 to `n`. It is never 0 in the output: when nothing is broken, we print `ALL OK` instead.
- **In what order are the accounts?** In increasing order of the account number, as numbers. The list `3, 20, 100` is in the right order; the text order `100, 20, 3` is not.
- **Is the answer unique?** Yes. The rules fix which entries are broken, the first broken entry, the open accounts and every balance. There is no tie to break.
- **What if no account is open?** Line 2 is `0` and nothing follows it.
- **Is a balance of 0 still an account?** Yes. An open account with balance 0 is printed, like `7 0` in the sample.

Now we understand the task well enough. We know the input, the output, the 4 rules and the 3 dangerous places: the 64-bit balances, the order of the output and the sneaky rule `x ≠ y`.

> **Note:** If the final output surprises you later, come back to this section. Most wrong answers come from a rule that was read quickly and coded from memory.

Let's find the solution.
## Coming Up With The Solution

Let's start with small books and work them out by hand. We will use 4 examples first, and 2 more later when we meet the wrong programs. For every example we write the answer, and then we say why we chose it. Every output below was produced by running the Python reference on that input.

**Example 1:** the sample from the top of this page.

```text
8
O 7
O 3
D 7 500
T 7 3 200
W 3 250
T 3 3 100
D 9 50
W 7 300
```

The answer is `BROKEN 5`, then 2 accounts: `3 200` and `7 0`.

**Why this example?** It is a book that looks like real life: accounts are opened, money comes in, money moves, and then things go wrong. It has 3 broken entries of 3 different kinds. Entry 5 takes too much money, entry 6 is a transfer to the same account, and entry 7 uses an account that was never opened. Only the first of them is printed, and that shows us that the broken entries after the first are skipped but not reported. Entry 8 takes exactly the whole balance of account 7 and is allowed. It is not too small and not too big: 8 entries fit in your head. It is also the sample, so we can compare our hand work with the judge.

**Example 2:**

```text
7
O 5
D 5 1000000000
D 5 1000000000
D 5 1000000000
T 5 5 1
W 8 1
D 8 70
```

The answer is `BROKEN 5`, then 1 account: `5 3000000000`.

**Why this example?** It hides 3 traps in 7 lines. First, the balance 3000000000 is larger than 2147483647, so it does not fit in 32 bits. Second, entry 5 moves 1 rupee from account 5 to account 5. Account 5 has plenty of money, so every check except `x ≠ y` says "fine". Only that rule makes the entry broken. Third, entries 6 and 7 use account 8, which was never opened. If a program creates account 8 just by looking at it, entry 7 will be accepted and a 2nd account will appear in the output. This is the example that separates a careful program from a lucky one.

**Example 3:**

```text
3
O 2
D 2 10
W 2 10
```

The answer is `ALL OK`, then 1 account: `2 0`.

**Why this example?** It is the no-answer case for "first broken entry": nothing is broken. It also takes exactly the whole balance. The rule says an entry is broken when the balance is less than `v`. Here the balance is 10 and `v` is 10, so it is not less, and the entry is fine. A program that writes `balance > v` instead of `balance >= v` would call entry 3 broken. Finally, the account ends with balance 0, and it is still printed: an empty account is still an open account.

**Example 4:**

```text
9
O 20
O 3
O 100
D 20 40
T 20 100 40
O 20
T 3 20 1
W 100 41
O 1000000000
```

The answer is `BROKEN 6`, then 4 accounts: `3 0`, `20 0`, `100 40` and `1000000000 0`.

**Why this example?** It shows things that the first 3 do not. A 2nd `O` on an open account (entry 6) is broken. A transfer takes the whole balance (entry 5: 40 ≥ 40). The account numbers are not opened in sorted order, and they have 1 to 10 digits: 3, 20, 100 and 1000000000. If you sort them as text, `100` and `1000000000` come before `20` and `3`, which is wrong. The largest account number, 10^9, is in the book. Entries 7 and 8 break the same money rule, once in a `T` and once in a `W`: the balance is less than `v`. Only entry 6 breaks a different rule. And the last entry is fine even after 3 broken ones, so a broken entry does not stop the book.

### Choosing one example to follow

We will follow **Example 1** from here on. We choose it because it has an answer (not `ALL OK`), it has broken entries of 3 kinds, it takes the whole balance in the last entry, and it is small enough to hold in your head. The other 3 examples are our tests: after we have a solution, we run it on all of them by hand.

### Observations

Let's look at the examples and write down what we notice.

- **Each entry needs only the current state.** To decide about entry 5 we do not need to know how account 3 got its 200 rupees. We need only to know that it has 200 now. So the state can be small: which accounts are open and what each holds.
- **"Open" is the same as "has a balance".** An account that is open has a balance (maybe 0), and an account that is not open has none. So a map from account number to balance holds both facts: an account is open exactly when its number is a key in the map.
- **A check must not change the state.** To check an entry we look up accounts. A look-up that creates an account is a bug, because the statement says broken entries change nothing.
- **A change must not happen before the check is complete.** For a transfer we must know that `x` is open, `y` is open, `x ≠ y` and the balance is enough, all 4 of them, before we move any money.
- **The first broken entry is one number.** We start with `first = 0`, meaning "none yet". When an entry is broken and `first` is still 0, we set `first = i`. We never change it again.
- **The answer is at least O(n).** We must read all `n` entries, because a broken entry can be the very last one.
- **A balance can be much bigger than an amount.** We saw 3000000000 from 3 amounts of 1000000000. Balances need 64 bits.
- **The output is sorted by account number.** So at the end we need the accounts in order, either from a sorted structure or by sorting once.

Notice that there is no trick of arithmetic or of clever ordering here. The work is in writing each rule exactly, so that nothing is forgotten and nothing is changed too early.

### The complexity boxes

Before we solve, let's think about which speeds are possible. With `n` up to 10^5, here is what each shape of solution would cost.

- **O(n^2): about 10^10 steps.** Too slow. A computer does roughly 10^8 to 10^9 simple steps per second, so this is 10 to 100 seconds or more. This is what we get if for each entry we look at all the earlier entries.
- **O(n log n): about 1.7 million steps.** `log2(10^5)` is about 17, so 10^5 · 17 = 1.7 · 10^6. This is what we get if each entry does a constant number of operations on a **balanced tree** (`std::map`, `TreeMap`) or a sort.
- **O(n): about 10^5 steps.** This is what we get if each entry does a constant number of operations on a **hash table** (`unordered_map`, `HashMap`, `dict`, `Map`), on average. We then need to sort the open accounts once at the end, which adds O(c log c) for `c` accounts.
- **O(log n) per operation: binary search.** If the account numbers are collected and sorted first, each account gets a position, and finding it is a binary search. This is **coordinate compression**: we turn numbers up to 10^9 into positions up to 10^5.

> **Note:** Do not decide yet which one you will use. At this step, just see all the options. The statement and the limit tell us that O(n^2) is out, and that any of the other 3 is fine.

Let's start with the slow solution that we can trust, and then improve it step by step.
### Brute force

Let's start at entry 1 of Example 1 and do exactly what the statement says, with the simplest possible memory. The simplest memory is the **list of accepted entries**. We do not keep balances at all. When we need to know something about an account, we read the list.

To check an entry we need only 2 questions:

- **Is account `a` open?** Yes if some accepted entry is `O a`. (An account is never closed in this problem, so one such entry is enough.)
- **What is the balance of `a`?** Add `v` for every accepted `D a v`, subtract `v` for every accepted `W a v`, subtract `v` for every accepted `T a y v`, and add `v` for every accepted `T x a v`.

In pseudocode:

```text
accepted = empty list
first = 0
for i = 1..n:
    read the entry
    decide "good" with is_open and balance, using the rule table
    if good: add the entry to accepted
    else if first == 0: first = i
accounts = every a with an accepted "O a", sorted
print the verdict, the count, and (a, balance(a)) for each account
```

Let's run it on Example 1. We write the accepted list after each entry.

- Entry 1, `O 7`: no accepted entry opens 7, so it is good. Accepted: `O 7`.
- Entry 2, `O 3`: good. Accepted: `O 7`, `O 3`.
- Entry 3, `D 7 500`: the list has `O 7`, so 7 is open. Good. Accepted now has 3 entries.
- Entry 4, `T 7 3 200`: both 7 and 3 are open, 7 ≠ 3. The balance of 7 is 0 + 500 = 500, and 500 ≥ 200. Good. Accepted has 4 entries.
- Entry 5, `W 3 250`: 3 is open. Its balance is 0 + 200 (from the transfer) = 200, and 200 < 250. Broken. `first = 5`. The list does not change.
- Entry 6, `T 3 3 100`: both are open, but `x = y`. Broken. `first` stays 5.
- Entry 7, `D 9 50`: the list has no `O 9`. Broken.
- Entry 8, `W 7 300`: the balance of 7 is 500 − 200 = 300, and 300 ≥ 300. Good.

At the end the accepted `O` entries are for 7 and 3. Sorted: 3, 7. The balance of 3 is 200. The balance of 7 is 500 − 200 − 300 = 0. The output is `BROKEN 5`, `2`, `3 200`, `7 0`. It matches the sample.

**Why is it correct?** The balance of an account is exactly what its accepted entries say. A broken entry is never added to the list, so it changes nothing, just as the statement wants. Every check is the table of rules, word for word. This solution has nothing clever in it, and that is why we trust it. We keep it as a checker: our Python `brute.py` is this program, and we compare the fast solution with it on thousands of small random books.

**How fast is it?** To check entry `i` we scan up to `i − 1` accepted entries, and a transfer scans 3 times (`is_open(x)`, `is_open(y)`, `balance(x)`). So the work is about 1 to 3 scans per entry, each up to `n`. Over all entries that is O(n^2). For `n = 10^5` it is billions of steps. We wrote it in C++ and ran it on a generated test with 10^5 entries: it took about 18 seconds, against a limit of 1 second. The fast solution finished the same test in about 12 milliseconds.

**Time: O(n^2). Space: O(n)** for the list.

> **Note:** A slow solution that is obviously correct is not a waste of time. It is your test oracle. When the fast solution gives a different answer on a small input, you know the fast solution is the one to debug. Write the brute force second, right after you understand the problem, and keep it.

The brute force is slow because it repeats work. Every time, it re-adds the same old entries to find a balance that did not change. Let's stop replaying history and keep the result.

### Better

The first improvement: keep the **current balance** of every open account, so that no entry needs the history. We store the open accounts in a plain list of pairs `(account, balance)`.

- To check or apply an entry, we find the pair of an account by scanning the list from the start.
- A deposit, a withdrawal or a transfer changes the balance inside the pair. Nothing is replayed.
- At the end, we sort the pairs by account number and print them.

This is already correct, and it is much faster than the brute force: the work per entry is a scan of the open accounts, not of all the history. The number of open accounts `c` is at most the number of `O` entries. So the total is **O(n · c)**, and in the worst case that is about n^2 / 4: half of the entries open accounts, and the other half search for them. On such a book (50000 `O` entries, then 50000 `D` entries on different accounts) this version takes about 1 to 1.6 seconds in C++: 0.9 s when we scan a list of keys only, 1.6 s with a vector of pairs. That is right at the limit of 1 second. The history-replay version takes about 6 seconds on the same book, and the map version about 24 milliseconds. On this problem's tests the list version is Accepted, because they have at most 20000 accounts and each finishes in at most 0.12 s. So it passes here, but on a bigger book it has no margin.

**Time: O(n · c), at worst O(n^2). Space: O(c).**

So "Better" is a real improvement for most inputs, but it still has a bad case. The only slow part left is "find the pair of an account": scanning is slow, and we need a structure that answers "is `x` here, and what is its balance?" without looking at everything. That is exactly what a map is for.

### The tempting wrong turns

Before the optimal solution, let's meet the programs that look right and are not. Every program a learner writes in this problem falls into one of these. We run each one on our examples and write down what it prints. We also give the real output of the right solution next to it.

**Wrong turn 1: apply first, check after.** It feels natural to write a withdrawal in one line and then test the result:

```cpp
bal[x] -= v;
if (bal[x] < 0) broken = true;
```

The test is right: a withdrawal is broken exactly when the balance goes below 0. So the verdict is right.

**But this gives the wrong answer!** The money has already left the account, and nothing puts it back. On Example 1, entry 5 takes 250 from account 3, which had 200. The program says "broken" and leaves account 3 at −50. It prints:

```text
BROKEN 5
2
3 -50
7 0
```

The first line is right. The account line `3 -50` is wrong: it should be `3 200`. A quick look at the first line does not show the bug. For a transfer it is worse, because the receiver also got the money. On Example 5 below, a transfer of 6 rupees from an account with 5 leaves the sender at −1 and gives the receiver 6, and the program prints `1 -1` and `2 5` instead of `1 5` and `2 0`. On Example 4 it prints `3 -1`, `20 1` and `100 -1`, 3 of the 4 balances wrong. **Lesson:** a check must come before the change, never after.

For reference, **Example 5** is this:

```text
5
O 1
O 2
D 1 5
T 1 2 6
W 2 1
```

The right answer is `BROKEN 4`, then `1 5` and `2 0`. Entry 4 is broken because account 1 has 5 and the transfer is 6. Entry 5 is broken too, because account 2 has 0.

**Wrong turn 2: forget the rule `x ≠ y`.** The balance check, the "both open" check and the arithmetic all look right. A transfer from an account to itself passes the balance check when the account has enough money. Applying it subtracts `v` and adds `v` to the same account, so nothing changes, and the program sees no problem.

**But this gives the wrong answer!** On Example 2, entry 5 is `T 5 5 1`. The program accepts it and reports the first broken entry as entry 6 (`W 8 1`). It prints `BROKEN 6` and the balances are right, `5 3000000000`. Only line 1 is wrong. A test with only the final balances would not catch it. **Lesson:** list every way an entry can be broken, and write one condition for each. A transfer has 4.

**Wrong turn 3: `bal[x]` inside a check (C++).** The tempting thought: "an account that is not open has balance 0, so it can never pay for a withdrawal of at least 1. I do not need to check that it exists. I will just write `bal[x] >= v`." For the verdict of that single entry, this is true. `0 >= v` is false for every `v ≥ 1`.

**But this gives the wrong answer!** In a C++ `std::map`, `bal[x]` on a missing key does not only read. It **inserts** the key `x` with the value 0, and then returns it. So the check has created account `x`. On Example 2, entry 6 `W 8 1` creates account 8 with balance 0. Then entry 7 `D 8 70` asks "is 8 open?" and the answer is now yes, so the deposit is accepted. The program prints:

```text
BROKEN 5
2
5 3000000000
8 70
```

There is a 2nd account that should not exist. **Lesson:** reading must not write. In C++ use `count` or `find`.

**Wrong turn 4: `int` balances.** In Java it is natural to write `HashMap<Integer, Integer>`, because every amount fits in an `int`. But a balance is a sum of many amounts. 3 deposits of 1000000000 give 3000000000. In 32 bits, that number is 3000000000 − 4294967296 = −1294967296.

**But this gives the wrong answer!** On Example 2 the Java program prints `5 -1294967296`. The first line, `BROKEN 5`, is still right. Java does not warn about this at all: an `int` wraps silently. **Lesson:** a sum can be bigger than every number in it. Look at the maximum of the sum, not of the parts.

**Wrong turn 5: `>` instead of `>=`.** The rule says a withdrawal is broken when the balance is **less than** `v`. Writing the check as "the balance is more than `v`" takes the tie, "exactly `v`", as broken.

**But this gives the wrong answer!** On Example 3 (`O 2`, `D 2 10`, `W 2 10`) the program prints:

```text
BROKEN 3
1
2 10
```

The right answer is `ALL OK` and `2 0`. Both lines are wrong. **Lesson:** ties are in the statement for a reason ("taking exactly the whole balance is allowed"). Test them.

**Wrong turn 6: `O` on an open account resets it.** If a program applies `O x` without checking that `x` is not open yet, the second `O` sets the balance back to 0. Look at **Example 6**:

```text
5
O 4
D 4 9
O 4
D 4 1
W 4 10
```

The right answer is `BROKEN 3`, then `4 0`: entry 3 is broken and changes nothing, the balance goes 9, 10 and then 0 after the withdrawal. The wrong program accepts entry 3 and resets the balance to 0. It then adds 1, and the withdrawal of 10 is broken. It prints:

```text
BROKEN 5
1
4 1
```

**But this gives the wrong answer!** The broken entry is reported as 5 instead of 3, and the balance is 1 instead of 0. **Lesson:** even "open" has a rule. A rule that looks harmless (it is only an open) still needs its check.

**Wrong turn 7: sort the accounts as text (JavaScript).** In JavaScript, `[...keys].sort()` with no function compares the keys as text. On Example 4, the program prints the 4 accounts in the order `100`, `1000000000`, `20`, `3`.

**But this gives the wrong answer!** The balances are right, but the order is wrong, and the judge compares the whole output. **Lesson:** pass `(a, b) => a - b` to `sort` in JavaScript.

**Wrong turn 8: replay history.** This is our brute force. It is correct, and it gets TLE.

We see a pattern. Turns 1, 2, 3, 5, 6 and 7 are all correct-looking code that prints a wrong answer without any warning. Only turn 4 can be caught by a sanitizer-style tool (in C++ with `int`, UBSan would catch the signed overflow), and turn 8 is caught by a clock. For the others, only your own eyes, a good test and a debugger help. We will do that after we write the solution.

### Optimal

Now let's build the fast solution from the observations.

We keep one map `bal` from account number to balance.

- `x` is open exactly when `x` is a key of `bal`.
- The balance of an open account `x` is `bal[x]`.

For each entry we do 2 separate steps.

**Step 1: check.** Only read the map. Never insert.

- `O x`: fine when `x` is not a key.
- `D x v`: fine when `x` is a key.
- `W x v`: fine when `x` is a key and `bal[x] ≥ v`.
- `T x y v`: fine when `x` and `y` are keys, `x ≠ y` and `bal[x] ≥ v`.

**Step 2: apply,** only if step 1 said fine.

- `O x`: set `bal[x] = 0`.
- `D x v`: `bal[x] += v`.
- `W x v`: `bal[x] -= v`.
- `T x y v`: `bal[x] -= v` and `bal[y] += v`.

If step 1 said broken and `first` is still 0, set `first = i`. At the end, print `ALL OK` or `BROKEN first`, then the size of the map, then every key and value in increasing order of the key.

The pseudocode:

```text
bal = empty map; first = 0
for i = 1..n:
    read op, x, (y), (v)
    if allowed(op, x, y, v):      // reads only
        apply(op, x, y, v)        // writes only
    else if first == 0:
        first = i
print "ALL OK" if first == 0 else "BROKEN first"
print size of bal
for each (x, b) of bal in increasing x: print x, b
```

Let's run it on all 4 main examples, as a test.

**Example 1.** `bal` starts empty.

- Entry 1, `O 7`: 7 is not a key, fine. `bal = {7: 0}`.
- Entry 2, `O 3`: fine. `bal = {3: 0, 7: 0}`.
- Entry 3, `D 7 500`: 7 is a key, fine. `bal = {3: 0, 7: 500}`.
- Entry 4, `T 7 3 200`: both are keys, 7 ≠ 3, 500 ≥ 200, fine. `bal = {3: 200, 7: 300}`.
- Entry 5, `W 3 250`: 3 is a key, but 200 < 250. Broken, so `first = 5`. The map does not change.
- Entry 6, `T 3 3 100`: `x = y`. Broken. `first` stays 5.
- Entry 7, `D 9 50`: 9 is not a key. Broken. The map does not change, and 9 is not created.
- Entry 8, `W 7 300`: 300 ≥ 300, fine. `bal = {3: 200, 7: 0}`.

Output: `BROKEN 5`, `2`, `3 200`, `7 0`. Correct.

**Example 2.** After the 3 deposits, `bal = {5: 3000000000}`. Entry 5, `T 5 5 1`: both are keys and the money is there, but `x = y`, so it is broken and `first = 5`. Entry 6, `W 8 1`: 8 is not a key, broken, and the map does not change. Entry 7, `D 8 70`: 8 is still not a key, broken. Output: `BROKEN 5`, `1`, `5 3000000000`. Correct.

**Example 3.** `bal = {2: 0}`, then `{2: 10}`. Entry 3, `W 2 10`: 10 ≥ 10, fine, `bal = {2: 0}`. No entry was broken, so the output is `ALL OK`, `1`, `2 0`. Correct.

**Example 4** is traced as a table in the Testing / Reflection section below.

All 4 match the answers we got from the reference program.

**Recap.** (1) The state is a map from account to balance. (2) Open means "is a key". (3) Check with reads only. (4) Change only after every check passed. (5) Keep only the first broken index. (6) Balances are 64-bit. (7) Print in numeric order.

### Why the optimal solution is right (proof sketch)

We do not need a long proof, but it is good practice to say why the solution is right, because the same kind of argument finds the bug in a wrong program. We use an **invariant**: a sentence that is true after every entry.

**Invariant.** After processing entries 1 to `i`, the keys of `bal` are exactly the accounts that are open in the book after entries 1 to `i` (with broken entries skipped), and for each key, `bal[key]` is exactly its balance in the book.

**Start.** Before entry 1, no account is open, and the map is empty. The invariant is true.

**Step.** Assume the invariant is true after entry `i − 1`. Look at entry `i`.

1. The check reads the map only. By the invariant, the map tells us the true set of open accounts and the true balances. The check is the rule table of the statement, line by line. So the check says "fine" exactly when the statement says entry `i` is not broken.
2. If the check says "broken", we change nothing in the map. The statement says a broken entry changes nothing in the book. So the invariant still holds.
3. If the check says "fine", we apply the entry. For `O x`, `x` was not a key; now it is, with 0. For `D x v`, the balance of `x` grows by `v`. For `W x v`, it shrinks by `v`, and it stays at 0 or more because the check said `bal[x] ≥ v`. For `T x y v`, `x` and `y` are different keys, so the 2 updates touch 2 different values: `x` loses `v` and `y` gains `v`. This is what the statement says each entry does. So the invariant holds.

By induction the invariant holds after entry `n`. So the final map is the true final state, and printing it in key order is the right output.

**The first broken entry.** `first` is set at the first moment the check says "broken", and never again. The check is right (step 1), so `first` is the first truly broken entry, or it is still 0 when nothing is broken.

**The size of the numbers.** Every balance is a sum of accepted deposits, minus accepted withdrawals, plus or minus accepted transfers. The total of all balances only grows with deposits (withdrawals shrink it, and transfers keep it the same). So the total of all balances is at most the sum of all deposit amounts, which is at most 10^5 · 10^9 = 10^14. Each single balance is at most the total, and it is never negative. 10^14 is far below 2^63, which is about 9.2 · 10^18, so `long long` is safe. It is also below 2^53, which is about 9.0 · 10^15, so a JavaScript `Number` holds it exactly.

> **Note:** Notice that the proof shows you where each wrong program fails. Wrong turn 1 breaks step 2 of the proof (a broken entry changes the map). Wrong turn 2 makes the check different from the table. Wrong turn 3 breaks step 1 (the check writes). Wrong turn 4 breaks the size-of-numbers paragraph. When you cannot find a bug, ask: which sentence of my proof is false for my code?

### Details by language

**C++: `bal[x]` is not a read.** `operator[]` of a `std::map` returns a reference to the value for `x`, and if `x` is missing it first inserts `x` with the value 0. So `if (bal[x] >= v)` on an unknown `x` creates account `x`. For checks, use `bal.count(x)` or `bal.find(x)`, which never insert. Our reference checks with `count` and `find`, and uses `bal[x]` only in the apply step, where `x` is known to be open or is just being opened. Note that `unordered_map` has the same trap.

**C++ and Java: 64-bit balances.** `map<int, long long>` in C++ and `HashMap<Integer, Long>` in Java. Amounts are read as `long long` and `long` too, so that a sum never mixes types.

**Java: `get` and `containsKey`.** A `HashMap` does not create anything on `get`: it returns `null` for a missing key. But unboxing that `null` into a `long` throws a `NullPointerException`. So we call `containsKey` first, as the reference does. Printing in order needs a sort: we copy the keys into an `Integer[]` and sort it. A `TreeMap` would also work and is always sorted.

**Python: `in`, not `[]`.** `x in bal` reads without changing anything. `bal[x]` on a missing key raises `KeyError`, which is at least loud. A `collections.defaultdict` is different: it **inserts** on `bal[x]`, exactly like the C++ map. If you use one, check with `in`.

**JavaScript: sort as numbers.** `Map.has` reads without inserting. Balances stay below 2^53, so a `Number` is exact. But the keys must be sorted with `(a, b) => a - b`.

**C: no map at all.** The C reference reads the whole book first, collects every account number, sorts them and removes copies. Then each number gets a position by binary search, and 2 plain arrays hold "is open" and the balance. This is coordinate compression, and it costs O(n log n) too.

**Which map: sorted or hashed?** Both work. A tree map keeps keys in order, so the final print needs no sort, and each operation costs about 17 steps for 10^5 keys. A hash map is faster per operation on average, but it has no order, so we sort the keys once at the end. For 10^5 entries the difference is a few milliseconds. In C++ we pick `std::map` because it is already sorted. In Python, `dict` plus `sorted` is the easiest.

> **Note:** There is no "best" structure. Pick the one that makes the code simplest in your language, and that makes the trap hardest to fall into. In C++ that means using the same `allowed` function for every entry, and putting `count` in it once.
## Writing The Solution

If the examples and the pseudocode are done, this part is easy. The plan is clear, so the code is short: a map, a function that only reads, a function that only writes, and a loop.

Sanity checks before we write, as a list:

- Is every rule checked before any balance changes?
- Do the checks only read the map? (`count` or `find` in C++, `containsKey` in Java, `in` in Python, `has` in JavaScript.)
- Is `x ≠ y` checked for a transfer, and only for a transfer?
- Is "enough money" written as `bal[x] >= v`, not `>`?
- Is a second `O x` on an open account broken?
- Are the balances and the amounts 64-bit?
- Does `first` change only once, from 0 to the first broken index?
- Are the entries numbered from 1 in the loop?
- Are the accounts printed in increasing numeric order, with the count line before them?
- Is the output built in one string and printed once?

[[code-tabs]]

Here are the C++ and the Java programs in full, so that we can walk through them line by line. They do the same thing, in the same order.

**C++**

```cpp
#include <bits/stdc++.h>
using namespace std;

map<int, long long> bal;

bool allowed(char op, int x, int y, long long v) {
    if (op == 'O') return !bal.count(x);
    if (op == 'D') return bal.count(x) > 0;
    if (op == 'W') return bal.count(x) && bal.find(x)->second >= v;
    return bal.count(x) && bal.count(y) && x != y && bal.find(x)->second >= v;
}

void apply(char op, int x, int y, long long v) {
    if (op == 'O') bal[x] = 0;
    else if (op == 'D') bal[x] += v;
    else if (op == 'W') bal[x] -= v;
    else {
        bal[x] -= v;
        bal[y] += v;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int first = 0;
    for (int i = 1; i <= n; i++) {
        char op;
        int x, y = 0;
        long long v = 0;
        cin >> op >> x;
        if (op == 'T') cin >> y >> v;
        else if (op != 'O') cin >> v;
        if (allowed(op, x, y, v)) {
            apply(op, x, y, v);
        } else if (first == 0) {
            first = i;
        }
    }
    string out = first == 0 ? "ALL OK\n" : "BROKEN " + to_string(first) + "\n";
    out += to_string(bal.size()) + "\n";
    for (auto &[x, b] : bal) {
        out += to_string(x) + " " + to_string(b) + "\n";
    }
    cout << out;
    return 0;
}
```

**Java**

```java
import java.io.*;
import java.util.*;

public class Main {
    static HashMap<Integer, Long> bal = new HashMap<>();

    static boolean allowed(char op, int x, int y, long v) {
        if (op == 'O') return !bal.containsKey(x);
        if (op == 'D') return bal.containsKey(x);
        if (op == 'W') return bal.containsKey(x) && bal.get(x) >= v;
        return bal.containsKey(x) && bal.containsKey(y) && x != y && bal.get(x) >= v;
    }

    static void apply(char op, int x, int y, long v) {
        if (op == 'O') bal.put(x, 0L);
        else if (op == 'D') bal.put(x, bal.get(x) + v);
        else if (op == 'W') bal.put(x, bal.get(x) - v);
        else {
            bal.put(x, bal.get(x) - v);
            bal.put(y, bal.get(y) + v);
        }
    }

    static DataInputStream in;
    static byte[] buf = new byte[1 << 16];
    static int len = 0, ptr = 0;

    static int read() throws IOException {
        if (ptr == len) {
            len = in.read(buf, 0, buf.length);
            ptr = 0;
            if (len <= 0) return -1;
        }
        return buf[ptr++];
    }

    static char nextOp() throws IOException {
        int c = read();
        while (c < 'A' || c > 'Z') c = read();
        return (char) c;
    }

    static long nextLong() throws IOException {
        int c = read();
        while (c < '0' || c > '9') c = read();
        long r = 0;
        while (c >= '0' && c <= '9') {
            r = r * 10 + (c - '0');
            c = read();
        }
        return r;
    }

    public static void main(String[] args) throws IOException {
        in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) nextLong();
        int first = 0;
        for (int i = 1; i <= n; i++) {
            char op = nextOp();
            int x = (int) nextLong(), y = 0;
            long v = 0;
            if (op == 'T') {
                y = (int) nextLong();
                v = nextLong();
            } else if (op != 'O') {
                v = nextLong();
            }
            if (allowed(op, x, y, v)) {
                apply(op, x, y, v);
            } else if (first == 0) {
                first = i;
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(first == 0 ? "ALL OK" : "BROKEN " + first).append('\n');
        out.append(bal.size()).append('\n');
        Integer[] ids = bal.keySet().toArray(new Integer[0]);
        Arrays.sort(ids);
        for (int x : ids) {
            out.append(x).append(' ').append(bal.get(x)).append('\n');
        }
        System.out.print(out);
    }
}
```

### The C++ program, line by line

The listing above is the reference without its comment lines, so the line numbers below refer to that listing, not to the file in the tab.

- **Lines 1 and 2** include the standard library and let us write `map` and `string` without `std::`.
- **Line 4** is the whole state of the program: a map from an `int` account number to a `long long` balance. The balance is 64-bit because of the 10^14 bound. The map is global, so both functions can see it.
- **Lines 6 to 11** are `allowed`. It gets the entry and returns `true` when the entry follows every rule. It **only reads**. Line 7: an `O` is fine when `bal.count(x)` is 0, which means `x` is not a key. Line 8: a `D` is fine when `x` is a key. Line 9: a `W` needs `x` to be a key, and then `bal.find(x)->second`, the balance, must be at least `v`. The `&&` stops early: if `count(x)` is 0, the `find` is never run, and so we never dereference a missing key. Line 10 is the transfer, with all 4 conditions: `x` is a key, `y` is a key, `x != y` and the balance of `x` is at least `v`.
- **Lines 13 to 21** are `apply`. It **only writes**, and it is called only after `allowed` said yes. So `bal[x]` here is safe: for `D`, `W` and `T`, `x` is a key (and `y` too for `T`), and for `O`, we want to create it. Line 14 sets a new account to 0. Lines 15 and 16 add and subtract. Lines 18 and 19 move the money: the sender loses `v` and the receiver gains `v`.
- **Lines 24 and 25** make input fast. `sync_with_stdio(false)` stops C++ from keeping its streams in step with C streams, and `cin.tie(nullptr)` stops it from flushing the output before each read. With 10^5 lines this is not needed for speed, but it is a good habit for this chapter.
- **Lines 26 to 28** read `n` and set `first = 0`, meaning "no broken entry yet".
- **Line 29** is the loop over the entries, numbered from 1, because the statement numbers them from 1.
- **Lines 30 to 35** read one entry. The letter `op` and the first account `x` are always there. Line 34: only a `T` has a second account and an amount, `cin >> y >> v`. Line 35: every other kind except `O` has only an amount. An `O` has nothing more. `y` and `v` start at 0, so they are never uninitialised.
- **Lines 36 to 40** are the heart of the program. If the entry is allowed, we apply it. Otherwise, if `first` is still 0, this is the first broken entry, and we remember `i`. A broken entry does nothing else.
- **Lines 42 to 47** build the output in one string. Line 42 chooses the first line. Line 43 prints the number of keys. Lines 44 to 46 go through the map: because it is a `std::map`, the keys come out in increasing order for free. Line 47 prints once.

### The Java program, line by line

The listing above is the reference without its comment lines, so the line numbers below refer to that listing, not to the file in the tab.

- **Line 5** is the same map, with `Long` values because of the 10^14 bound. A `HashMap` has no order, so we sort at the end.
- **Lines 7 to 12** are `allowed`, with the same 4 rules as C++. `containsKey` reads without inserting. Line 10: `bal.get(x) >= v` unboxes a `Long` into a `long`. It is safe only because `containsKey(x)` came first and is `true`: if the key were missing, `get` would return `null` and the unboxing would throw a `NullPointerException`.
- **Lines 14 to 22** are `apply`. `bal.put(x, bal.get(x) + v)` reads the old value and writes the new one. Again, `get` is safe because `allowed` already said that the key is there.
- **Lines 24 to 52** are our own fast input. `System.in` is read in blocks of 65536 bytes by `read`, which gives one byte at a time. `nextOp` skips everything that is not a capital letter and returns the letter. `nextLong` skips everything that is not a digit, then builds the number digit by digit in a `long`. We do not use `Scanner`, because it is slow for 10^5 lines.
- **Lines 54 to 56** open the input and read `n`.
- **Lines 58 to 67** read each entry, exactly as the C++ does: `T` has `y` and `v`, `O` has nothing more, `D` and `W` have `v`.
- **Lines 68 to 72** are the same heart: allowed means apply, otherwise remember the first broken index.
- **Lines 74 to 82** build the output. Line 75 chooses the first line. Line 76 appends the size. Lines 77 and 78 copy the keys into an `Integer[]` and sort it, which for `Integer` objects sorts by numeric value. Lines 79 to 81 append each account and balance. Line 82 prints once.

> **Note:** Look at how short the part is that does the thinking: lines 36 to 40 of the C++ program. The rest is reading and printing. The real work was in the examples and the rules, and the code is just the rules, written once.

## Testing / Reflection

Let's run the program on Example 1 and watch the map, the entry number and `first`.

[[visual:broken-entry-dry-run]]

Entry 5 is the first broken entry, so `first` becomes 5 and the map does not change. Entry 8 takes all of account 7, and the output is `3 200` and `7 0`.

### A second dry run: Example 4

The visual shows Example 1. Here is Example 4 as a table, with the map after each entry. This one has 3 broken entries in a row, and it ends with a good entry. Every row was checked against the program.

| Entry | Text | Check | `first` | Map after the entry |
|---|---|---|---|---|
| 1 | `O 20` | 20 is not open: fine | 0 | `{20: 0}` |
| 2 | `O 3` | 3 is not open: fine | 0 | `{3: 0, 20: 0}` |
| 3 | `O 100` | 100 is not open: fine | 0 | `{3: 0, 20: 0, 100: 0}` |
| 4 | `D 20 40` | 20 is open: fine | 0 | `{3: 0, 20: 40, 100: 0}` |
| 5 | `T 20 100 40` | both open, 20 ≠ 100, 40 ≥ 40: fine | 0 | `{3: 0, 20: 0, 100: 40}` |
| 6 | `O 20` | 20 is already open: broken | 6 | unchanged |
| 7 | `T 3 20 1` | balance of 3 is 0, and 0 < 1: broken | 6 | unchanged |
| 8 | `W 100 41` | balance of 100 is 40, and 40 < 41: broken | 6 | unchanged |
| 9 | `O 1000000000` | not open: fine | 6 | `{3: 0, 20: 0, 100: 40, 1000000000: 0}` |

The output is `BROKEN 6`, `4`, and then `3 0`, `20 0`, `100 40`, `1000000000 0`. Look at the "unchanged" rows. In each one, the check says "broken", and the map is exactly what it was. That is the property the whole solution protects.

### Complexity

**Time complexity: O(n log n).** Each entry makes a constant number of map operations, at most 4 look-ups for a transfer and 2 changes. Each is O(log n) in a tree map. The final printing walks the map once. With a hash map the loop is O(n) on average, and we add O(c log c) to sort `c` accounts at the end. The brute force is O(n^2).

**Space complexity: O(n).** The map holds at most 1 key per `O` entry that was accepted, so at most `n` keys.

### Interesting observations

- **Check, then apply.** Keep the 2 steps in 2 separate functions, and wrong turn 1 becomes hard to write. Wrong turn 3 can be made impossible: declare `bool allowed(const map<int, long long>& bal, ...)`, and `bal[x]` will not compile, because `operator[]` needs a map that is not `const`. For this bug that is a stronger tool than the debugger. A function called `allowed` that has no assignment in it is a promise you can read.
- **A read must not change the state.** In C++, `bal[x]` is a write in disguise. In Java, `get` and in Python, `in`, are real reads. Know which of your language's operations are read-only.
- **The verdict line can be right while the answer is wrong.** Wrong turns 1, 3 and 4 print the right `BROKEN i` and still fail on the balances. Always compare the whole output, not the first line.
- **Sanitizers find broken memory, not broken logic.** For logic, stop the program where the rule is decided and look at the state.
- **The state of a ledger is small.** We did not need the history. A map of balances is all. When a problem says "in order", ask what the smallest summary of the past is that the future needs.

### Catching the wrong programs

Now the surprise of this problem. Build every wrong C++ program with the strongest flags of this chapter:

```bash
g++ -std=c++17 -g -O0 -Wall -Wextra -fsanitize=address,undefined main.cpp -o main
./main < in.txt
```

We did this for the wrong programs of turns 1, 2 and 3. There was no warning when compiling, and no message when running. Each program just printed its wrong answer. This is correct behaviour by the tools: there is no overflow, no bad index and no freed memory. The code does exactly what it says. It only says the wrong thing. For bugs in the logic, the tool is the debugger. Build with `-g -O0`, so that the debugger sees every variable and does not skip lines.

The sessions below were run with GDB on our wrong programs. The file name is shortened to `main.cpp`. The line numbers are those of our files, so yours will be different. The idea is what counts: find the line where the program decides, stop there, and print the state.

**Wrong turn 1, apply first and check after: a breakpoint on the broken branch.** In our wrong program, line 43 is where an entry that failed is noticed. We stop there only when the entry is broken:

```text
(gdb) break 43 if !ok
(gdb) run < e1.txt
Breakpoint 1, main () at main.cpp:43
43	        if (!ok && first == 0) first = i;
(gdb) print i
$1 = 5
(gdb) print bal
$2 = std::map with 2 elements = {[3] = -50, [7] = 300}
```

The program stopped at entry 5, the first broken entry. It has not printed anything yet, but the map already says `-50`. A broken entry was supposed to change nothing. We found the bug before the output was even written. `print bal` works on a whole `std::map` because GDB knows how to show the standard containers.

**Wrong turn 3, `bal[x]` in a check: stop before the check and look at the map.** The input is Example 2. We stop before each entry from entry 6 on, look at the map, and step over the check:

```text
(gdb) break 40 if i >= 6
(gdb) run < e2.txt
Breakpoint 1, main () at main.cpp:40
40	        if (allowed(op, x, y, v)) {
(gdb) print i
$1 = 6
(gdb) print op
$2 = 87 'W'
(gdb) print bal
$3 = std::map with 1 element = {[5] = 3000000000}
(gdb) next
42	        } else if (first == 0) {
(gdb) print bal
$4 = std::map with 2 elements = {[5] = 3000000000, [8] = 0}
```

Before the check the map has 1 element. After a function that should only **read**, it has 2: account 8 appeared with balance 0. The `next` went to line 42, the `else` branch, so the check said "broken", which is the right verdict. But it left a gift in the map. When a check changes the state, the check is the bug. Note that `87` is the number of the letter `W`, and GDB shows both.

**Wrong turn 2, the missing `x ≠ y`: a conditional breakpoint on a function.** We can stop inside a function only when its arguments look suspicious. `finish` runs to the end of the call and shows what it returned:

```text
(gdb) break allowed if x == y
(gdb) run < e2.txt
Breakpoint 1, allowed (op=84 'T', x=5, y=5, v=1) at main.cpp:8
(gdb) print bal
$1 = std::map with 1 element = {[5] = 3000000000}
(gdb) finish
Run till exit from #0  allowed (op=84 'T', x=5, y=5, v=1) at main.cpp:8
Value returned is $2 = true
```

A transfer from 5 to 5 was allowed. The statement says it must not be. The breakpoint condition `x == y` asked a question that matches the rule we think is missing, and the debugger answered it in one stop.

**Wrong turn 4, `int` balances in Java: `java -ea` and 1 assert.** Java has no sanitizer, but an `assert` after each change states what must always be true. While testing, we add 1 line after the deposit. The deposit branch gets braces, so that the next `else if` still compiles:

```java
else if (op == 'D') {
    bal.put(x, bal.get(x) + (int) v);
    assert bal.get(x) >= 0 : "account " + x + " has balance " + bal.get(x);
}
```

A deposit can never make a balance negative, so this assert must never fail. We run `java -ea Main < e2.txt`:

```text
Exception in thread "main" java.lang.AssertionError: account 5 has balance -1294967296
	at Main.apply(Main.java:20)
	at Main.main(Main.java:74)
```

Without `-ea` the assert is skipped, and the program prints `5 -1294967296`. With `-ea` it stops at the exact line, with the exact account. In C++, with an `int` balance and an `int` amount, `-fsanitize=undefined` would name the same bug as a signed overflow, because the addition itself is done in `int`.

> **Note:** An assert is a rule about the state, written as code: "a balance is never negative", "a broken entry leaves the map as it was". You can write the second one too. Copy the map before the check, and after a broken entry assert that the map equals the copy. That one assert catches wrong turns 1 and 3. Wrong turn 6 needs its own assert: put `assert(!bal.count(x));` before `bal[x] = 0` in the `O` branch of `apply`, and it aborts on Example 6 at the second `O 4`. These asserts are slow, so they belong in local testing, not in the submission. Asserts turn "the output looks odd" into "this line is wrong".

**Wrong turn 8, replay history: the clock.** Make the big input with the generator, and time the program:

```bash
python3 gen.py < args.txt > big.txt
time ./main < big.txt
```

The replay program is far past the limit on a test with 10^5 entries, and the reference is not. No debugger is needed: the clock is the tool for a TLE.

### Solved variants

An interviewer may change the rules after you finish. For each variant, we say what changes, and we give the result of a real run of the changed program on a small book.

**Variant 1: report every broken entry, not only the first.** Keep a list instead of the number `first`, and add `i` to it whenever an entry is broken. The checks and the changes do not change. On Example 1 the list is `5, 6, 7`, and the accounts are the same as before: `3 200` and `7 0`. On Example 4 the list is `6, 7, 8`.

**Variant 2: a broken entry stops the book.** Leave the loop at the first broken entry. The final balances are the ones just before it. On Example 1 the book stops at entry 5. The answer is `BROKEN 5`, then 2 accounts: `3 200` and `7 300`. Account 7 has not yet given 300 away at entry 8, because we never reached entry 8. On Example 4 it stops at entry 6 and the 3 accounts are `3 0`, `20 0` and `100 40`.

**Variant 3: accounts can be closed.** A new entry `C x` closes account `x`. It is broken if `x` is not open, or if its balance is not 0. If it is fine, we erase `x` from the map. After that, `O x` is allowed again, because `x` is not a key. Our "open means key" idea makes this easy: closing is `bal.erase(x)`. Here is a book to try:

```text
7
O 1
D 1 5
C 1
W 1 5
W 1 5
C 1
O 1
```

The broken entries are 3 (balance 5, not 0) and 5 (the account has 0, and 0 < 5). Entry 4 empties the account, entry 6 closes it, entry 7 opens it again. The final map is `{1: 0}`. Our brute force would need a new rule too: "open" is no longer "has an `O` entry", since an `O` can be followed by a `C`. This is a good place to see why the map is easier to change than the history.

**Variant 4: a transfer or a withdrawal may overdraw up to a credit limit `L`.** Only the checks change: `bal[x] - v >= -L`. Balances can now be negative, so the 64-bit type matters even more, and the assert "a balance is never negative" is no longer true. Take this book with `L = 10`:

```text
5
O 1
O 2
D 2 5
T 1 2 8
T 2 1 3
```

With `L = 10` nothing is broken. Account 1 goes to −8 and then to −5, and account 2 ends with 10. With `L = 0`, the same book has entry 4 broken, because account 1 has 0 and the transfer is 8, and the final balances are `1 3` and `2 2`. Both results come from the real program with the limit as a parameter.

**Variant 5: many branches write at once.** Then 2 entries can read the same balance before either one writes it, and "check, then apply" is no longer safe across threads. This is the race condition of concurrent programming. It is solved with a lock around check and apply, or with a transaction in a database. The order of check and apply matters in one thread, and the atomicity of the 2 together matters in many.

### Common mistakes

| Mistake | What it prints | Verdict | How to see it | Test that catches it |
|---|---|---|---|---|
| Change a balance, then check it | right `BROKEN i`, wrong balances (`3 -50` on Example 1) | WA | breakpoint on the broken branch, `print bal` | tests where a withdrawal or a transfer is just above the balance |
| Forget `x ≠ y` for a transfer | `BROKEN 6` instead of `BROKEN 5` on Example 2 | WA | conditional breakpoint `x == y` in `allowed` | a self-transfer with enough money |
| Use `bal[x]` to check an account (C++) | a 2nd account `8 70` on Example 2 | WA | `print bal` before and after the check | a never-opened account touched, then deposited to |
| Keep balances in an `int` (Java) | `5 -1294967296` on Example 2 | WA | `java -ea` and an assert on the balance | many deposits of 10^9 |
| Write `>` where `>=` is meant | `BROKEN 3` and `2 10` on Example 3 | WA | run the tie by hand | a withdrawal of exactly the whole balance |
| Apply `O x` on an open account | `BROKEN 5` and `4 1` on Example 6 | WA | `assert(!bal.count(x));` before `bal[x] = 0` in `apply` | an account opened twice after a deposit |
| Sort account numbers as text (JavaScript) | `100`, `1000000000`, `20`, `3` on Example 4 | WA | print the keys before the sort | account numbers of different lengths |
| Replay the history for every check | the right answer, but far too slowly | TLE | `time` on a big test | tests with 10^5 entries |
| Print accounts that were never opened | an extra line | WA | compare the count with the map size | small random books against the brute force |
| Use an array indexed by account number | a crash or too much memory (10^9 cells) | RE or MLE | read the constraints first | an account number of 10^9 |

### Related problems

- `overflowing-area-total`: an overflow that a sanitizer names in 1 line. It is the same family as our wrong turn 4, but there the tool does help.
- `checked-schedule-gaps`: check the rule on the state first, then change the state. It trains the same habit.

### Interview follow-ups

- **Can you do it with an array?** Only after compressing the account numbers. Read all entries, collect the numbers, sort and remove copies, and give each number its position. Then use 2 arrays of that size. This is how the C reference works, and it removes the map. It costs the same O(n log n) for the sort.
- **Why a tree map and not a hash map?** The printing is in sorted order, so a tree map gives the order for free. A hash map is O(1) on average, but a bad set of keys can make it slow for some implementations, and it needs a sort at the end. Both are fine for 10^5.
- **What if the book has 10^8 entries and does not fit in memory?** We never need the whole book: we read one entry at a time and keep only the map. Memory depends on the number of accounts, not on the number of entries. If the accounts do not fit either, we split the accounts by number across machines, but then a transfer between 2 machines needs a protocol for doing both changes or neither.
- **How would you test it?** With a brute force that is obviously correct, on thousands of small random books with few account numbers, so that opens, repeats and self-transfers are common. Then 1 test per rule, 1 per tie, and big tests for speed and for the size of the numbers.
- **What if an amount can be 0?** Then a `D x 0` is still a valid entry, and "the balance is at least `v`" is true for any account that is open. Nothing else changes.
- **What if the order of the output must be by balance?** Then we copy the map into a list of pairs and sort the list by the balance, with the account number to break ties. The simulation does not change.

**Revision card:** for each entry, check the rule with look-ups that do not insert, apply only if it passes, and keep only the first broken index. `O` needs `x` not open. `D` needs `x` open. `W` needs `x` open and `bal[x] ≥ v`. `T` needs both open, `x ≠ y` and `bal[x] ≥ v`. Balances are 64-bit. Print the accounts in numeric order. Sanitizers stay silent on logic bugs, so stop at the broken branch in a debugger and print the map. O(n log n).

**Check first, change later, and never let a check write: then the first broken entry and every balance come out right, and a debugger shows you the moment they would not.**
