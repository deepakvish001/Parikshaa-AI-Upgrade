## Problem

**A cup of chai costs 10 rupees. `n` customers in a queue each pay with 1 note of 10, 20 or 50, and the stall starts with an empty box. Change can only come from notes already in the box. If the change is always chosen in the best way, print `YES` when every customer is served, or else the number of the first customer who cannot be served.**

```
Input:
10
10 10 10 20 20 50 10 20 50 20

Output:
9
```

The first 3 customers pay exactly, so the box has 3 tens. Customers 4 and 5 pay 20 and get a 10 each: 1 ten and 2 twenties are left. Customer 6 pays 50 and gets 20 + 20. Customer 7 adds a ten, customer 8 takes it back as change and adds a twenty. Customer 9 pays 50, but the box holds 1 ten and 1 twenty, only 30 rupees. No choice made earlier could have helped, so the answer is 9.

## Understand The Problem

Let's not jump to code. The story is simple, but the phrase "in the best way" hides the real question.

The stall works through the queue **in order**. It cannot skip a customer or serve someone later. For each customer:

- **A 10 note:** no change. The box gains a 10.
- **A 20 note:** 10 must go back. That 10 must be a **10 note**, since there is nothing smaller. The box loses a 10 and gains a 20.
- **A 50 note:** 40 must go back. There are 3 ways: **20 + 20**, **20 + 10 + 10**, or **10 + 10 + 10 + 10**. Shambhu picks one. The 50 note itself goes into the box, but it is useless: change is never more than 40.

So the only choice in the whole problem is **which way to give 40**. And the question is: with the best choices, how far down the queue can the stall get?

What do we need to remember between customers? Only **how many 10 notes** and **how many 20 notes** are in the box. Nothing else about the past matters.

The shape of the solution, before we know it:

```
tens = 0, twenties = 0
for each customer: give change (if a 50, decide how) -> if impossible, print the number and stop
print YES
```

> **Note:** "Print the first customer who cannot be served" needs care: it means the first one who cannot be served **even with the best earlier choices**. A bad choice could fail earlier. So we must find the best way to choose, not just any way.

### Questions about the input

- How many customers? **From 1 to 2 · 10^5.**
- What notes appear? **Only 10, 20 and 50.**
- Does the box start with any money? **No.** It is empty.
- Can the first customer pay 50? **Yes.** Then no change exists, and the answer is 1.

### Questions about the output

- What do we print when everyone is served? **`YES`**, in capitals.
- And otherwise? **The 1-based number of the first customer who cannot be served.** Not `NO`, not a 0-based index.
- Can several outputs be right? **No.** The best choices reach a fixed point in the queue.

Short questions, but each one shows up in the code: the 1-based number, the early stop, and the fact that 50 notes are not counted as change.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `10 10 10 20 20 50 10 20 50 20` → `9`.

**Why this example?** It uses all 3 notes, it has a 50 that is paid with 20 + 20, and it ends with a customer who truly cannot be served because the box holds less than 40 rupees. It also has 10 customers, enough to show the box going up and down.

**Example 2:** `10 10 10 10 20 20 50 20` → `YES`.

**Why this example?** Before customer 7 the box has 2 tens and 2 twenties, so both 20 + 20 and 20 + 10 + 10 are possible. Only 1 of them lets customer 8 be served. It is built to break a wrong choice.

**Example 3:** `20 10 10` → `1`.

**Why this example?** The very first customer needs change from an empty box. The answer is 1, and a program that prints a 0-based index prints 0.

Let's start from index 0 on Example 2 and keep the box as `(tens, twenties)`:

- Customer 1 pays 10: `(1, 0)`.
- Customer 2 pays 10: `(2, 0)`.
- Customer 3 pays 10: `(3, 0)`.
- Customer 4 pays 10: `(4, 0)`.
- Customer 5 pays 20, gets 10: `(3, 1)`.
- Customer 6 pays 20, gets 10: `(2, 2)`.
- Customer 7 pays 50. **Choice!** 20 + 20 gives `(2, 0)`. 20 + 10 + 10 gives `(0, 1)`. 4 tens is not possible.
- Customer 8 pays 20 and needs a 10. From `(2, 0)`: yes, `(1, 1)`. From `(0, 1)`: no.

So the choice at customer 7 decides everything. With 20 + 20 the answer is `YES`; with 20 + 10 + 10 it would be 8.

Observations:

- **The box is just 2 counters,** tens and twenties.
- **A 20-payer needs a 10 note specifically.** A 20 note cannot help.
- **A 50-payer can use either kind,** in 3 combinations.
- **So tens are more useful than twenties.** A ten can serve a 20-payer and can be part of any 40. A twenty can only be part of a 40.
- **Every way of giving 40 removes the same 40 rupees** from the box. The ways differ only in which notes remain.

### Brute force

The plainest correct idea: at every 50, try all 3 ways, and follow each branch to see how far it gets.

```
served(i, tens, twenties):            // most customers from i onward
    if i == n: return 0
    if note[i] == 10: return 1 + served(i + 1, tens + 1, twenties)
    if note[i] == 20: return tens >= 1 ? 1 + served(i + 1, tens - 1, twenties + 1) : 0
    best = 0
    for each way (20+20, 20+10+10, 10+10+10+10) that the box allows:
        best = max(best, 1 + served(i + 1, the box after that way))
    return best
k = served(0, 0, 0); print YES if k == n, else k + 1
```

It is correct, because it really tries every possible sequence of choices. But with `f` customers paying 50, there can be up to `3^f` branches. With 100 fifties that is about 5 · 10^47. Our `brute.py` remembers the states it has seen, which keeps it fast on small tests, but the point of this chapter is to find the rule that makes all this branching unnecessary.

Before we pick a rule, let's try the tempting ones and look for a small case that breaks each. **Never trust a greedy you have not tried to break.**

**Tempting rule 1: give tens first.** "Get rid of the small notes, keep the big ones, the box stays light." For 40, try 4 tens first, then 20 + 10 + 10, then 20 + 20. On Example 2: at customer 7 the box is `(2, 2)`. 4 tens is not possible, so it gives 20 + 10 + 10, leaving `(0, 1)`. Customer 8 pays 20 and there is no ten. It prints 8. **But this gives the wrong answer!** The answer is `YES`. The lesson: **spend the note that is least useful later.** Tens are the flexible notes; spending them first throws flexibility away.

**Tempting rule 2: only 2 ways to make 40.** Many people list the change as "a 20 and two 10s, or four 10s" and forget that **20 + 20 = 40** too. On `10 10 20 20 50` the box before the 50 is `(0, 2)`. Without 20 + 20, it fails at customer 5. With it, everyone is served. The lesson: **list all the options before choosing among them.** A greedy is only as good as the set of choices it looks at.

**Tempting rule 3: count only the rupees.** "If the box holds at least 40 rupees, I can give 40." On `10 10 10 10 50 50`: after 4 tens the box has 40 rupees. Customer 5 pays 50 and gets the 4 tens; the box now holds 1 note of 50, which is 50 rupees. Customer 6 pays 50, and "50 rupees ≥ 40" says yes. But a 50 note cannot be broken into change, so customer 6 cannot be served; the answer is 6, not `YES`. The lesson: **the state is the notes, not the money.** Here the 50 notes must not be counted at all.

> **Note:** Rule 3 is wrong only because of the 50 notes. If we count only the rupees in **tens and twenties**, then "at least 40 rupees" really does mean "40 can be given", as we will see. When a shortcut fails, find out exactly which part of it is wrong; often a small repair turns it into a true fact.

**Rule 4: biggest notes first.** For 40: give 20 + 20 if there are 2 twenties; else 20 + 10 + 10 if there is 1 twenty and 2 tens; else 4 tens if there are 4; else fail. In short: use `u = min(2, twenties)` twenties and `4 - 2u` tens. Example 2 at customer 7: `u = 2`, no tens needed, `(2, 0)`, and customer 8 is served. Example 1 at customer 6: box `(1, 2)`, `u = 2`, `(1, 0)`. Then customer 7 makes it `(2, 0)`, customer 8 makes it `(1, 1)`. Customer 9: `u = 1`, needs 2 tens, has 1. Fail at 9. Correct.

### Optimal

**The algorithm:** keep `tens` and `twenties`. For a 10, add a ten. For a 20, if `tens ≥ 1`, move 1 ten out and 1 twenty in; otherwise this customer fails. For a 50, let `u = min(2, twenties)` and `need = 4 - 2u`; if `tens ≥ need`, remove `u` twenties and `need` tens; otherwise this customer fails. Print the number of the first failure, or `YES`.

**Why is it correct? "Greedy stays ahead."** Compare our greedy with **any** other way of choosing change, call it the other way. Look at both boxes after the same customers have been served.

**Fact 1: both boxes hold the same rupees in tens and twenties.** Write `M` for the rupees in tens and twenties. A 10-payer adds 10 to `M`. A 20-payer adds 20 and takes back 10, so `M` grows by 10. A 50-payer takes back 40 from `M`, and the 50 note is not part of `M`, so `M` falls by 40. None of this depends on **how** the 40 was made. So after the same customers, **both boxes have the same `M`**.

**Fact 2: the greedy box has at least as many tens.** This is true at the start (both 0). A 10 or a 20 changes both boxes in the same way, so it stays true. For a 50 there are 2 cases. If the greedy box has 2 or more twenties, the greedy gives 20 + 20 and its tens do not change, while the other way can only keep or lose tens. If the greedy box has fewer than 2 twenties, the greedy gives all of them, so afterwards it has 0 twenties: all its `M - 40` rupees are in tens. The other box has the same `M - 40` rupees (Fact 1), some of them maybe in twenties, so it cannot have more tens. Either way the greedy is not behind.

**Fact 3: whenever the other way can serve a customer, so can the greedy.** A 10 is always fine. A 20 needs 1 ten: if the other box has 1, the greedy box has at least 1 (Fact 2). A 50 needs 40 from tens and twenties: the other box has `M ≥ 40`, so the greedy box has `M ≥ 40` too (Fact 1). And **any box of tens and twenties with at least 40 rupees can give 40**: with 2 twenties, give them; with 1 twenty, the rest is at least 20 rupees in tens, so at least 2 tens; with no twenty, at least 4 tens. That is exactly the greedy's order of choices, so the greedy succeeds.

Putting it together: the greedy serves every customer the other way serves, and the boxes stay comparable after each one. So the greedy gets at least as far down the queue as **any** way of choosing change. Its first failure is the true answer.

> **Note:** This is the "stays ahead" style of proof. Instead of swapping 1 choice, we find a measure (here, the number of tens, with the rupee total equal) where the greedy is never behind, and show that being ahead is enough to keep going. Use it when choices happen one after another over time.

There is also an exchange argument hidden in Fact 2. If a best strategy ever gives 20 + 10 + 10 while 2 twenties are available, swap it for 20 + 20. The box then has 2 more tens and 1 fewer twenty, the same rupees. Every later step of the best strategy still works: whenever it would hand out that extra twenty, hand out 2 tens instead. So the swap never hurts, and repeating it turns any best strategy into the greedy.

A few code details.

First, **the 50 note is never stored.** We only count tens and twenties. Storing fifties is harmless if you never use them, but counting their rupees is exactly the bug in rule 3.

Second, **stop at the first failure.** The statement says the stall stops selling. Any customer after that does not matter, even if they pay exactly 10.

Third, **print `i + 1`.** Loops run from 0, customers are numbered from 1.

**C++: 2 counters and the biggest notes first.**

```cpp
int tens = 0, twenties = 0;
for (int i = 0; i < n; i++) {
    int note = notes[i];
    bool ok;
    if (note == 10) { tens++; continue; }
    if (note == 20) {
        ok = tens >= 1;
        if (ok) { tens--; twenties++; }
    } else {
        int use20 = min(2, twenties);       // as many twenties as possible
        int need10 = (40 - 20 * use20) / 10;
        ok = tens >= need10;
        if (ok) { twenties -= use20; tens -= need10; }
    }
    if (!ok) { cout << i + 1 << "\n"; return 0; }
}
cout << "YES\n";
```

`use20` is 2, 1 or 0, and `need10` is then 0, 2 or 4. One formula covers all 3 ways of giving 40, in the right order.

**Java: the same counters.**

```java
int tens = 0, twenties = 0;
for (int i = 0; i < n; i++) {
    int note = notes[i];
    boolean ok;
    if (note == 10) { tens++; continue; }
    if (note == 20) {
        ok = tens >= 1;
        if (ok) { tens--; twenties++; }
    } else {
        int use20 = Math.min(2, twenties);  // as many twenties as possible
        int need10 = (40 - 20 * use20) / 10;
        ok = tens >= need10;
        if (ok) { twenties -= use20; tens -= need10; }
    }
    if (!ok) { System.out.println(i + 1); return; }
}
System.out.println("YES");
```

Counts stay below 2 · 10^5, so `int` is plenty. The `In` reader handles the 2 · 10^5 notes quickly.

## Writing The Solution

If the examples and the proof are clear, this part is short. Sanity checks first:

- Are there exactly 2 counters, and are 50 notes left out?
- Does a 20 need a ten, not just 10 rupees?
- Does a 50 try 20 + 20 before 20 + 10 + 10 before 4 tens?
- Does the loop stop at the first failure?
- Is the printed number 1-based?
- Is `YES` printed in capitals when everyone is served?

[[code-tabs]]

All 5 programs keep the same 2 counters and give change with the biggest notes first. Every step is O(1), so the whole queue is 1 pass.

## Testing / Reflection

Let's run the code on Example 1 and watch the box.

[[visual:chai-dry-run]]

The box rises to 3 tens, the two 20s turn it into 1 ten and 2 twenties, and the first 50 takes both twenties. At customer 9 the box holds 1 ten and 1 twenty: 30 rupees, less than 40, so no way of giving change exists.

**Time complexity:** O(n), 1 pass with O(1) work per customer. For `n = 2 · 10^5` that is a few hundred thousand steps, against up to `3^f` branches for the brute force.

**Space complexity:** O(1) besides the input, just 2 counters.

Interesting observations:

- **Spend the least useful resource first.** Twenties can only be part of a 40; tens can do everything. So give twenties first.
- **The rupee total in tens and twenties is the same for every strategy.** Strategies differ only in the mix, and the greedy has the best mix.
- **"At least 40 rupees in tens and twenties" means 40 can be given.** That is why a 50 fails only when the total is too low.
- **List every option before you choose.** Forgetting 20 + 20 is a different problem, not a different strategy.
- **"Stays ahead" fits choices made over time,** the exchange argument fits choices made all at once; both work here.

How we tested it:

- The brute force, trying every way to give each 40, checked every small test.
- The repeated block `10 10 10 10 20 20 50 20` breaks "tens first" again and again.
- The repeated block `10 10 20 20 50` breaks "forgot 20 + 20".
- Tests where earlier 50 notes sit in the box break "count only the rupees".
- Tests where customer 1 fails, or only the last customer fails, catch a 0-based index and a wrong loop end.
- Large tests with 2 · 10^5 customers, some all `YES`, some failing late, check the speed.

Common mistakes:

- Giving tens first for a 50.
- Forgetting 20 + 20.
- Counting rupees instead of notes, or counting 50 notes as change.
- Printing a 0-based index, or `NO`.
- Continuing after the first failure.

Related problems in this chapter: `most-shows-one-hall` (an exchange argument over a sorted list, with the same "earliest first" flavour of greedy), `tempo-load-most-units` (another "best per unit" greedy), and `cheapest-pairing-of-rates` (a greedy proved with a 2-item swap).

Interview follow-ups:

- **What if chai cost 5 and notes were 5, 10 and 20?** The same idea: the change of 15 is 10 + 5 or 5 + 5 + 5, and 10s should go first, keeping the flexible 5s.
- **What if Shambhu started with some notes in the box?** Start the 2 counters at those numbers; nothing else changes.
- **What if he could skip a customer who cannot be served and continue?** Then the question becomes "how many can be served", and greedy choices about skipping need a new argument; skipping a 10-payer never helps, so only 20s and 50s would be skipped.
- **What if any notes were allowed, like a real currency?** For Indian notes, biggest-first still works for making change, as `fewest-coins-greedy` from stage S1 used. For strange note sets it can fail, and then a DP over amounts is needed (stage S7).
- **What if we wanted the full list of change given?** Record `use20` and `need10` for each 50; the greedy already decides them.

**Revision card:** 2 counters, tens and twenties; 10: +1 ten; 20: needs 1 ten; 50: `u = min(2, twenties)`, `need = 4 - 2u` tens; fail → print `i + 1`; else `YES`; proof: same rupees in every strategy, greedy keeps the most tens; O(n).

**When a greedy makes choices one by one over time, find the resource that is more flexible, spend the other one first, and prove it by showing the greedy is never behind.**
