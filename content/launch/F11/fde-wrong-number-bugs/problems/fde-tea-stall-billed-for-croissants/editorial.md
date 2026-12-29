## Problem

**Keep the account of every customer to itself, from the first line to the last bill.**

```text
Input
1
{"welcome": [["crate deposit", 1, 20000]], "events": [["open", "Tea stall"], ["add", "Tea stall", "bun", 40, 800], ["pay", "Tea stall", 10000], ["add", "Tea stall", "bun", 10, 800]]}

Output
[{"due": 50000, "lines": [["crate deposit", 1, 20000], ["bun", 50, 800]], "paid": 10000, "total": 60000, "who": "Tea stall"}]
```

There is only one customer, so it does not matter that the list belongs to everybody: 50 buns, the deposit, 60000 in all. That is why the chain's own test found nothing.

## Understand The Problem

- An account starts with its own welcome lines, which it may change.
- A bill is a paper given to somebody: later events must not touch it.
- After a bill the same customer starts afresh.

> **Note:** "Payments are right, lines are not" says a lot. `paid` is replaced by a new number each time; `lines` is one object that is changed where it stands.

## Coming Up With The Solution

### Example 1: two crates

The kiosk and the school open, each with 1 crate. The school asks for 3. If both accounts hold the same line, the kiosk now has 3 as well. With lines of its own, it still has 1.

**Why this example?** No line was added here, so a new list alone does not help: the line inside it must be new too.

### Brute force

Keep only the events, and for each bill read all of this customer's events since the bill before. Nothing is shared, because nothing is kept, but every bill reads the whole month again.

### Optimal

Repair the one place where accounts begin. `open` builds a new list and in it a new dict for each welcome line. `bill` calls `open`, so the old list belongs to the bill alone. The other methods were right all along.

## Writing The Solution

Make one `Accounts`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(e · m) per month, for accounts of at most m lines and the extra space is O(a · m), for a accounts.

Common mistake: Copying only the list. The croissants leave the tea stall's bill, and the first hotel that changes its number of crates changes it for everybody.

**Copy everything that can change, down to the last level.**
