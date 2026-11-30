## Problem

**A day book has `n` entries that open accounts, deposit, withdraw and transfer money. Skip every entry that breaks a rule, report the first such entry, and print the final balance of every open account.**

```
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

Accounts 7 and 3 are opened. Account 7 gets 500 and sends 200 to account 3, so 7 has 300 and 3 has 200. Entry 5 wants 250 from account 3, but it has only 200: broken. Entry 6 moves money from account 3 to account 3: broken. Entry 7 uses account 9, which was never opened: broken. Entry 8 takes all 300 from account 7, which is allowed. The first broken entry is 5, and the 2 accounts end with 200 and 0.

There is no clever algorithm here. A map of balances and 4 careful checks solve it. The problem is in this chapter because the easy-looking code has bugs of a new kind: no overflow, no crash, no sanitizer message. The program runs and prints a believable answer that is wrong. These are the bugs where a debugger earns its place.

## Understand The Problem

Let's not jump to code. First let's be sure what is asked.

Break the statement into parts:

- **The entries are processed in order.** Whether an entry is broken depends on what happened before it.
- **A broken entry changes nothing.** It does not open an account, and it does not move a single rupee. The book goes on with the next entry.
- **We report only the first broken entry.** Later broken entries are still skipped, but their numbers are not printed.
- **The final list is about open accounts only.** A number that was used in a broken entry but never opened is not an account.

The 4 kinds of entries and their rules, written out:

| Entry | Meaning | Broken when |
|---|---|---|
| `O x` | open account `x` with balance 0 | `x` is already open |
| `D x v` | add `v` to account `x` | `x` is not open |
| `W x v` | take `v` from account `x` | `x` is not open, or its balance is less than `v` |
| `T x y v` | move `v` from `x` to `y` | `x` or `y` is not open, or `x = y`, or the balance of `x` is less than `v` |

The shape of the solution, before we know it:

```
for each entry in order: check its rule -> if fine, apply it; if broken, remember it if it is the first -> print verdict and sorted balances
```

> **Note:** "Check, then apply" is the whole design. Every bug in this problem comes from mixing those 2 steps: changing something while checking, or checking after changing.

### Questions about the input

- How many entries? **From 1 to 10^5.** Anything near O(n log n) is fine. O(n^2) is about 10^10 steps, too slow.
- How big are the account numbers? **From 1 to 10^9.** We cannot make an array indexed by the account number. We need a map, or we must compress the numbers.
- How big is an amount? **From 1 to 10^9.** It fits in an `int`.
- How big can a balance get? Up to 10^5 deposits of 10^9 each, so **up to 10^14**. That does not fit in an `int`. Balances must be `long long` in C++ and `long` in Java.

### Questions about the output

- How many lines? 2 lines, then 1 line per open account.
- In what order? **Increasing account number.** In C++, a `std::map` keeps its keys sorted. In Java and JavaScript we sort the keys as numbers.
- Is the output unique? **Yes.** The rules decide everything.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand and see what happens.

**Example 1:** the sample above, with the answer `BROKEN 5`, then accounts 3 and 7 with 200 and 0.

**Why this example?** Entry 5 tries to take more than the balance. If a program takes the money first and checks later, account 3 is already at -50 when the program notices the problem. The verdict `BROKEN 5` would still be right, but the balance would be wrong. This example shows that the verdict alone is not the whole answer.

**Example 2:**

```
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

**Why this example?** It hides 3 traps. First, the balance 3000000000 is larger than 2147483647, so it needs 64 bits. Second, entry 5 is a transfer from account 5 to itself, and account 5 has more than enough money. Only the rule `x = y` makes it broken. Third, entries 6 and 7 use account 8, which was never opened. A program that creates account 8 by just looking at it would accept the deposit in entry 7 and print a 2nd account.

**Example 3:**

```
3
O 2
D 2 10
W 2 10
```

The answer is `ALL OK`, then `2 0`.

**Why this example?** It takes exactly the whole balance. The rule is "broken when the balance is less than `v`", so a balance equal to `v` is fine. A program that writes `balance > v` instead of `balance >= v` would call entry 3 broken.

What do we notice?

- **Each entry needs only the current state.** We do not need the history, only "which accounts are open" and "what does each hold right now". A map from account number to balance holds both: a number is open exactly when it is a key of the map.
- **The checks must not change the state.** Looking up an account to check a rule must never create it.
- **The first broken entry is just a number we set once.** Start with `first = 0`, and when an entry breaks a rule while `first` is still 0, set `first = i`.

But first let's build a slow solution that we fully trust.

### Brute force

Keep only the list of accepted entries. To check a new entry, rebuild what we need from that list:

```
accepted = empty list
for each entry i:
    is_open(a)  = some accepted entry is "O a"
    balance(a)  = sum over accepted entries: +v for D into a, -v for W from a, -v / +v for T from / to a
    check the rule of entry i with is_open and balance
    if fine: add it to accepted; else if first == 0: first = i
at the end: every "O a" in accepted is an account; print a and balance(a), sorted by a
```

Why is it correct? The balance of an account is exactly the sum of the accepted entries that touch it. Broken entries are never added to the list, so they change nothing. Every check follows the table above word for word.

How fast is it? Every check scans up to `i` accepted entries. Over all entries that is about `n^2 / 2` steps, 5 · 10^9 for `n = 10^5`, and each step does a few comparisons. Our C++ version of this ran about 21 seconds on our largest test, against a limit of 1 second. We keep it as a checker for the small tests, written in Python.

### Optimal

The slow part is rebuilding the state again and again. So we keep the state itself: a map `bal` from account number to balance.

- `x` is open exactly when `x` is a key of `bal`.
- The balance of an open account `x` is `bal[x]`.

For each entry we do 2 separate steps.

**Step 1, check.** Only read the map:

- `O x`: fine when `x` is not a key.
- `D x v`: fine when `x` is a key.
- `W x v`: fine when `x` is a key and `bal[x] ≥ v`.
- `T x y v`: fine when `x` and `y` are keys, `x ≠ y`, and `bal[x] ≥ v`.

**Step 2, apply,** only if step 1 said fine:

- `O x`: set `bal[x] = 0`.
- `D x v`: `bal[x] += v`.
- `W x v`: `bal[x] -= v`.
- `T x y v`: `bal[x] -= v` and `bal[y] += v`.

If step 1 said broken, and `first` is still 0, set `first = i`. At the end, print `ALL OK` or `BROKEN first`, then the size of the map, then every key and value in increasing key order.

Let's run Example 1:

- Entry 1, `O 7`: 7 is not a key, fine. `bal = {7: 0}`.
- Entry 2, `O 3`: fine. `bal = {3: 0, 7: 0}`.
- Entry 3, `D 7 500`: 7 is open, fine. `bal = {3: 0, 7: 500}`.
- Entry 4, `T 7 3 200`: both open, 7 ≠ 3, 500 ≥ 200, fine. `bal = {3: 200, 7: 300}`.
- Entry 5, `W 3 250`: 200 < 250, broken. `first = 5`. Nothing changes.
- Entry 6, `T 3 3 100`: `x = y`, broken. `first` stays 5.
- Entry 7, `D 9 50`: 9 is not open, broken.
- Entry 8, `W 7 300`: 300 ≥ 300, fine. `bal = {3: 200, 7: 0}`.

The output is `BROKEN 5`, `2`, `3 200` and `7 0`. Correct.

Now Example 2: after the 3 deposits, `bal = {5: 3000000000}`. Entry 5 is `T 5 5 1`: both "accounts" are open and the money is there, but `x = y`, so it is broken and `first = 5`. Entry 6 is `W 8 1`: 8 is not a key, broken, and the map is not touched. Entry 7 is `D 8 70`: 8 is still not a key, broken. The output is `BROKEN 5`, `1` and `5 3000000000`.

**Why is it correct?** We keep 1 promise after every entry: the keys of `bal` are exactly the open accounts, and each value is exactly that account's balance. At the start the map is empty and nothing is open, so the promise holds. Step 1 only reads, so it cannot break the promise. Step 2 runs only for a fine entry, and it changes the map exactly as the statement says that entry changes the accounts. A broken entry changes nothing in the book and nothing in the map. So the promise holds after every entry, every check is made on the true state, and the final map is the true final state.

**How fast is it?** Each entry does a few map operations. With a `std::map` or `TreeMap` each one is O(log n), with a hash map O(1) on average. In total O(n log n), plus O(c log c) to sort the accounts for printing. For 10^5 entries that is a few milliseconds in C++.

### The details per language

**C++: `bal[x]` is not a read.** For a `std::map`, `operator[]` returns a reference to the value for `x`, and if `x` is missing it first **inserts** `x` with the value 0. So `if (bal[x] >= v)` on an unknown `x` creates account `x`. For checks, use `bal.count(x)` or `bal.find(x)`, which never insert. Our reference checks with `count` and `find`, and uses `bal[x]` only in step 2, where `x` is known to be open (or is being opened).

**C++ and Java: 64-bit balances.** `map<int, long long>` in C++, `HashMap<Integer, Long>` in Java. 3 deposits of 10^9 already pass the `int` range.

**Java: printing in order.** A `HashMap` has no order. We copy the keys into an `Integer[]` and sort it. A `TreeMap` would also work, and it is sorted all the time.

**Which map: sorted or hashed?** Both work here. A `std::map` or `TreeMap` keeps the keys in order, so the final printing needs no sort, and each operation costs about 17 steps for 10^5 keys. An `unordered_map` or `HashMap` is faster per operation on average, but it has no order, so we sort the keys once at the end, which costs O(c log c) for `c` accounts. With 10^5 entries the difference is a few milliseconds. Pick the one that makes the code simplest in your language. In C++ that is `std::map`: it is sorted, and its `count` and `find` read without inserting. Note that `unordered_map` has the same `operator[]` trap as `std::map`: it inserts a missing key too.

**C: no map at all.** The C reference reads the whole book first, collects every account number, sorts them and removes copies. Then each number gets an index by binary search, and 2 plain arrays hold "is open" and the balance. This is called coordinate compression.

**JavaScript: sort as numbers.** `Map.has` reads without inserting. Balances stay below 2^53, so a `Number` is exact. But the keys must be sorted with `(a, b) => a - b`. The default `sort()` compares text, and it would put 100 before 20.

> **Note:** In Python, `x in bal` reads without inserting, and so does `bal.get(x)`. But a `collections.defaultdict` inserts on `bal[x]`, exactly like C++. If you use one, check with `in`.

### The tempting wrong turns

**Wrong turn 1: apply first, check after.** It feels natural to write the withdrawal as `bal[x] -= v; if (bal[x] < 0) broken`. The test is right: the entry is broken exactly when the result is negative.

**But this gives the wrong answer!** The money has already moved, and nothing moves it back. In Example 1, entry 5 leaves account 3 at -50, and the program prints `3 -50` instead of `3 200`. The verdict line is still `BROKEN 5`, so a quick look at the output does not show the bug. For a transfer it is worse: the money also arrives at `y`.

**Wrong turn 2: forget `x ≠ y`.** A transfer from an account to itself passes every other check when the account has enough money, and applying it changes nothing. So the program sees nothing wrong. In Example 2 it skips entry 5 and prints `BROKEN 6`.

**Wrong turn 3: `bal[x]` in a check.** The tempting thought is: "an unknown account has balance 0, so it can never pay, so I do not need to check that it exists". For that 1 entry the verdict is even right, because `0 ≥ v` is false for every `v ≥ 1`. But `bal[x]` has just created account `x`. In Example 2, entry 6 `W 8 1` creates account 8, then entry 7 `D 8 70` is accepted, and the program prints 2 accounts, with `8 70`.

**Wrong turn 4: `int` balances.** In Java, `HashMap<Integer, Integer>` looks natural, because an amount fits in an `int`. In Example 2 the 3 deposits make 3000000000, which wraps to -1294967296.

**Wrong turn 5: rebuild the balance from the history.** This is the brute force. It is correct, but it is O(n^2) and gets TLE.

**Wrong turn 6: reset on a second `O`.** If the open is applied without the check, `O 4` on an open account sets its balance back to 0. One of our tests does exactly this after a deposit.

### How the tools catch it

Here is the surprise of this problem. Build every wrong C++ program with the strongest flags of this chapter:

```
g++ -std=c++17 -g -O0 -Wall -Wextra -fsanitize=address,undefined main.cpp -o main
./main < in.txt
```

No warning at compile time, and no message when it runs. Each program just prints its wrong answer. That is correct behaviour by the tools: there is no overflow, no bad index and no freed memory. The code does exactly what it says. It only says the wrong thing. For bugs in the logic, the tool is the debugger: you stop the program at the right line and look at the state.

**Wrong turn 1: a breakpoint on the broken branch.** Build with `-g -O0`, so that the debugger sees every variable, and stop each time an entry is found broken. In our wrong program that is line 43, so we use a conditional breakpoint:

```
(gdb) break 43 if !ok
(gdb) run < in.txt
Breakpoint 1, main () at main.cpp:43
43	        if (!ok && first == 0) first = i;
(gdb) print i
$1 = 5
(gdb) print bal
$2 = std::map with 2 elements = {[3] = -50, [7] = 300}
```

The program stopped at entry 5, the first broken one. It has not printed anything yet, but the map already says -50. A broken entry was supposed to change nothing. The bug is found before the output is even written. `print bal` works on a whole `std::map` because GDB knows how to show the standard containers.

**Wrong turn 3: watch the map grow.** Use Example 2 as `in.txt`. Stop before each entry from entry 6 on, look at the map, and step over the check:

```
(gdb) break 40 if i >= 6
(gdb) run < in.txt
Breakpoint 1, main () at main.cpp:40
40	        if (allowed(op, x, y, v)) {
(gdb) print op
$2 = 87 'W'
(gdb) print bal
$3 = std::map with 1 element = {[5] = 3000000000}
(gdb) next
42	        } else if (first == 0) {
(gdb) print bal
$4 = std::map with 2 elements = {[5] = 3000000000, [8] = 0}
```

Before the check, the map has 1 element. After a function that should only **read**, it has 2: account 8 appeared with balance 0. Whenever a check changes the state, the check is the bug.

**Wrong turn 2: a breakpoint on a function with a condition.** You can stop inside a function only when its arguments look suspicious, and `finish` runs to the end of the call and shows what it returned:

```
(gdb) break allowed if x == y
(gdb) run < in.txt
Breakpoint 1, allowed (op=84 'T', x=5, y=5, v=1) at main.cpp:8
(gdb) print bal
$3 = std::map with 1 element = {[5] = 3000000000}
(gdb) finish
Value returned is $4 = true
```

A transfer from 5 to 5 was allowed. The statement says it must not be.

**Wrong turn 4 in Java: `java -ea` and 1 assert.** Java has no sanitizer, but an assert after each change states what must always be true. While testing, add:

```java
bal.put(x, bal.get(x) + (int) v);
assert bal.get(x) >= 0 : "account " + x + " has balance " + bal.get(x);
```

A deposit can never make a balance negative, so this assert must never fail. Run `java -ea Main < in.txt` on Example 2:

```
Exception in thread "main" java.lang.AssertionError: account 5 has balance -1294967296
	at Main.apply(Main.java:20)
```

Without `-ea` the assert is skipped and the program prints `5 -1294967296`. With `-ea` it stops on the exact line, with the exact account. In C++, with `int` balances and an `int` amount, `-fsanitize=undefined` would catch the same bug as a signed overflow, because there the addition itself is done in `int`.

> **Note:** An assert is a rule about the state written in code: "a balance is never negative", "a broken entry leaves the map as it was". You can write the 2nd one too: copy the map before the check, and after a broken entry assert that the map equals the copy. That 1 assert catches wrong turns 1, 3 and 6 at once. It is slow, so it belongs in local testing, not in the submission.

**Wrong turn 5 and `time`.** Make the largest input with the generator and time the program:

```
python3 gen.py > big.txt
time ./main < big.txt
```

The rebuild-from-history program took about 21 seconds on 10^5 entries. The reference took a few milliseconds.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Is every rule checked before any balance changes?
- Do the checks only read the map (`count` or `find` in C++, `containsKey` in Java, `in` in Python, `has` in JavaScript)?
- Is `x ≠ y` checked for a transfer?
- Is "enough money" written as `bal[x] >= v`, not `>`?
- Are the balances 64-bit?
- Are the accounts printed in increasing numeric order, with the count line first?

[[code-tabs]]

The C++ and Java code match line by line: a map of balances, a function `allowed` that only reads, a function `apply` that only writes, and a loop that calls `apply` when `allowed` says yes and otherwise records the first broken entry. C++ uses a `std::map`, which is already sorted for printing. Java uses a `HashMap` and sorts the keys at the end. Python uses a `dict`, JavaScript a `Map`, and C compresses the account numbers into indexes.

## Testing / Reflection

Let's run the Python reference on Example 1 and watch the map, the entry number and `first`.

[[visual:broken-entry-dry-run]]

The 1st 4 entries are applied, and the map becomes `{7: 300, 3: 200}`. Entry 5 is the first broken entry, so `first` becomes 5 and the map does not change. Entries 6 and 7 are broken too, but `first` stays 5. Entry 8 takes all of account 7. At the end the 2 accounts are printed in order: 3 with 200, then 7 with 0.

**Time complexity:** O(n log n). Each entry makes a constant number of map operations, each O(log n) in a tree map, and the final printing sorts at most `n` accounts. The brute force is O(n^2).

**Space complexity:** O(n) for the map.

Interesting observations:

- **Check, then apply.** Keep the 2 steps in 2 separate functions, and the first 3 wrong turns become hard to write.
- **A read must not change the state.** In C++ `bal[x]` is a write in disguise. In Java `get` and in Python `in` are true reads.
- **The verdict line can be right while the answer is wrong.** Wrong turns 1 and 3 print the right `BROKEN i` and still fail on the balances. Always compare the whole output.
- **Sanitizers find broken code, not broken logic.** For logic, stop the program where the rule is decided and look at the state.

How we tested it:

- The brute force, which rebuilds every balance from the history, checked every small test.
- Tests with withdrawals and transfers just above the balance catch "apply first, check after".
- Tests with self-transfers that have enough money catch a missing `x ≠ y`.
- Tests that touch a never-opened account and later deposit to the same number catch `bal[x]` in a check.
- Tests with many deposits of 10^9 give balances far above 2^31.
- Tests with account numbers up to 10^9, and a test with the numbers 3, 20, 100 and 1000000000, check the numeric order.
- Tests with 10^5 entries make the history rebuild run out of time.

Common mistakes:

- Changing a balance before the check, and not undoing it.
- Forgetting that a transfer to the same account is broken.
- Using `bal[x]` in a check in C++.
- Treating "balance equal to `v`" as not enough.
- Resetting an open account on a second `O`.
- Printing accounts that were never opened.
- Sorting account numbers as text in JavaScript.
- Keeping balances in an `int`.

Related problems in this chapter: `overflowing-area-total` (an overflow that UBSan names in 1 line) and `checked-schedule-gaps`.

Interview follow-ups:

- **What if we must report every broken entry, not only the first?** Collect the numbers in a list instead of 1 variable. The rest is the same.
- **What if a broken entry should stop the book?** Then break out of the loop at the first broken entry, and the final balances are the ones just before it.
- **What if accounts can be closed, and a closed account must have balance 0?** Add a rule `C x`: broken if `x` is not open or `bal[x] ≠ 0`; else erase `x`. After that, an `O x` is allowed again.
- **What if a transfer may overdraw up to a credit limit?** Only the check changes: `bal[x] - v ≥ -limit`. Balances can then be negative, so the 64-bit type matters even more.
- **What if the entries come from many branches at once?** Then 2 entries can read the same balance before either one writes it, and the check-then-apply order breaks across threads. That is the race condition of concurrent programming, and it is solved with locks or transactions.

**Revision card:** for each entry, check the rule with lookups that do not insert, apply only if it passes, keep only the first broken index; O needs `x` not open, D needs `x` open, W needs `x` open and `bal[x] ≥ v`, T needs both open, `x ≠ y` and `bal[x] ≥ v`; balances are 64-bit; print the accounts in numeric order; sanitizers stay silent on logic bugs, so stop at the broken branch in a debugger and print the map; O(n log n).

**Check first, change later, and never let a check write: then the first broken entry and every balance come out right, and a debugger shows you the moment they would not.**
