## Problem

**A cooperative bank in Nashik opens `n` accounts, all with balance 0. Then `q` operations come in order: `dep i x` adds x to account i, and `wd i x` takes x out of account i, but only if the account has at least x. A larger withdrawal is rejected and the balance stays the same. Print every final balance and the number of rejected withdrawals.**

```
Input:
3 7
dep 1 1000
wd 1 400
wd 2 10
dep 3 250
wd 3 250
wd 1 601
wd 1 599

Output:
1 0 0
2
```

Account 1 gets 1000 and pays out 400, so it has 600. Account 2 is empty, so its withdrawal of 10 is rejected. Account 3 gets 250 and pays out exactly 250, which is allowed. Account 1 then asks for 601, which is 1 more than it has, so that is rejected. The withdrawal of 599 goes through and leaves 1.

## Understand The Problem

Let's read slowly and ask questions first.

> **Note:** In an interview, find the rule that must always stay true. Here it is "a balance is never negative". Then ask where that rule is checked.

Break the statement into parts:

- **Each account has one balance.** Operations on account 1 never touch account 2.
- **A deposit always works.**
- **A withdrawal works only if x ≤ balance.** "Larger than the balance" is rejected. Equal is fine and leaves 0.
- **Two kinds of output:** all n balances on one line, then the count of rejected withdrawals.

The shape of the solution:

```
operations in order -> final balances, number of rejected withdrawals
```

### Questions about the input

- How many accounts? **1 to 10^5.** How many operations? **1 to 4 · 10^4.**
- How large is one amount? **1 to 10^9.**
- Can x be 0? **No.**

### Questions about the output

- How big can a balance get? All 4 · 10^4 operations can be deposits of 10^9 into one account: **4 · 10^13**. That passes the 32-bit limit 2147483647 after only 3 deposits. So use 64-bit.
- Can a balance be negative? **Never.** That is the whole point of the guard.

## Coming Up With The Solution

Let's try some operations by hand.

**Example 1:** the sample above → balances 1 0 0, rejected 2.

**Why this example?** It has a withdrawal from an empty account, one that is 1 too large, and one that takes the whole balance. Those are the 3 cases of the rule.

**Example 2:** 1 account: `dep 1 5`, `wd 1 5`, `wd 1 1` → balance 0, rejected 1.

**Why this example?** Taking exactly the balance must work. After that the account is empty, so even 1 is too much.

**Example 3:** 1 account: 3 deposits of 10^9, then `wd 1 1000000000` → balance 2000000000, rejected 0.

**Why this example?** The balance is 3000000000, which does not fit in an `int`. In 32 bits it wraps to −1294967296, and then the withdrawal is wrongly rejected.

Observations:

- One account is a tiny object: one number and 2 actions on it.
- The rule "never negative" belongs to the account itself, not to the main loop.
- The count of rejected withdrawals is about the whole bank, so the main loop keeps it.

### Brute force

Don't keep a balance at all. Keep a list of the accepted operations of every account. For each withdrawal, add up the whole list to find the balance, then decide.

```
on dep i x:  history[i].append(+x)
on wd i x:   b = sum(history[i])
             if x > b: rejected = rejected + 1
             else: history[i].append(-x)
```

This is correct, but one account can have up to 4 · 10^4 entries, and every withdrawal adds them all up again. That is up to about 10^9 steps. It also keeps memory we never need.

### Optimal

Keep the balance itself, and let only the account change it. This is **encapsulation**: the field `balance` is private, and the class offers just 3 methods.

```
class Account:
    private balance = 0
    deposit(x):   balance = balance + x
    withdraw(x):  if x > balance: return false
                  balance = balance - x
                  return true
    getBalance(): return balance
```

`withdraw` returns whether the money was paid. The main loop counts a rejection when it returns false. Because nothing outside the class can write `balance = balance - x`, there is no way to skip the check. The rule "never negative" is checked in exactly one place, so it is true after every operation. Each operation is O(1).

Now the tempting wrong turn. The check "is there enough money?" looks like `x >= balance` to some people, "x reaches the balance". **But this gives the wrong answer!** With `>=`, the withdrawal of 250 from an account that holds 250 is rejected, and in the sample account 3 would end with 250 and the count would be 3. The statement rejects only a withdrawal **larger** than the balance, so the refuse test is `x > balance`.

> **Note:** Read the boundary word by word. "Larger than" is `>`, "at least" is `>=`. Then test the equal case by hand before you trust the code.

The other wrong turn is the type. Each amount fits in an `int`, so `int balance` looks fine. But 3 deposits of 10^9 already wrap it. Use `long long` in C++ and `long` in Java. JavaScript is safe here with plain numbers, because 4 · 10^13 is below 2^53.

> **Note:** In C++, write `Account& a = accounts[i];`. Without the `&`, `a` is a copy of the account, `a.deposit(x)` changes only the copy, and the real balance in the vector never moves. In Java, `Account a = accounts[i];` copies the reference, so `a` is the real object.

## Writing The Solution

Sanity checks first:

- Is `balance` private, with changes only through `deposit` and `withdraw`?
- Is the refuse test `x > balance`?
- Is the balance 64-bit?
- Is a rejected withdrawal counted once and the balance left unchanged?
- Are the balances printed on one line, separated by spaces, then the count?

[[code-tabs]]

C++ uses a `class` whose `balance` sits before `public:`, so it is private. Java marks it `private long balance`. Python has no true private fields; the leading underscore in `_balance` is a promise not to touch it. JavaScript has real private fields: `#balance`. C has no access control at all, so the rule lives in 2 functions and the main loop only calls them.

## Testing / Reflection

Let's run the code on 2 accounts and 6 operations. Watch account 1 pay out its whole balance, and 2 withdrawals get rejected.

[[visual:overdraft-dry-run]]

**Time complexity:** O(1) per operation, O(n + q) in all, including printing n balances. The brute force was up to O(q²).

**Space complexity:** O(n): one small object per account.

Interesting observations:

- **Encapsulation is a safety rule, not decoration.** The guard works because nothing can go around it.
- **A method can answer and act.** `withdraw` changes the balance and tells the caller whether it did.
- **The equal case is the boundary.** It is the one most often wrong.

Common mistakes:

- No check at all, so balances go negative.
- `x >= balance` as the refuse test.
- `int` for the balance.
- A copy of the account in C++ instead of a reference.

Related problems in this chapter: `shared-ticket-counter` (a class whose methods keep 2 numbers in step) and `fraction-ladder` (a type that keeps its own value in a safe, normal form).

Interview follow-ups:

- **What if every account may go down to −L (an overdraft limit)?** Store the limit in the account and refuse when balance − x < −L. Only `withdraw` changes.
- **What if you must report the rejected withdrawals per account?** Add a private field `rejected` to `Account`, increased inside `withdraw`, with a getter.

**Revision card:** private 64-bit balance; `withdraw` refuses when `x > balance` and returns false; equal is allowed; take `Account&` in C++.

**Put the rule inside the object, and no line of code outside can break it.**
