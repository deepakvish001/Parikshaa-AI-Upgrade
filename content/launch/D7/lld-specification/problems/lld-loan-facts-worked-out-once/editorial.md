## Problem

**Keep each fact that a rule found, and drop it exactly when something it used has changed.**

```text
Input                         Output
8                             1 safe farmer worth
give land 3                   43 -
give income 40                1 -
least farmer land 2
sum worth 2 land income
alltrue safe 2 farmer worth
get safe
get worth
get safe
```

The first question starts three pieces of work, `safe`, `farmer` and `worth`. The next two find their answers in the book.

## Understand The Problem

- Rules call the book, never each other. So the book sees every use.
- What a rule uses can differ from one working to the next, because `pick` and `AllTrue` do not ask for everything.
- An unknown name counts as used too: it is 0 today and may be given tomorrow.

> **Note:** Working out late and keeping the answer is called lazy evaluation with a cache.

## Coming Up With The Solution

### Example 1: a fact that was known before

`base` was asked for alone and is known. Then `top` works and asks for it. No work is needed, but the use is written down all the same. When `land` changes, `base` is dropped, and through that note `top` too.

**Why this example?** Had we noted only new work, `top` would give an old number for ever.

### Brute force

Work everything out at each question. A shared fact is then worked out once for each path that leads to it, and with facts on top of facts these paths double at every step.

### Optimal

Keep a stack of the facts at work. In `get`, the top of the stack is the one who asks; write the use down in both directions. When a given number changes, go up to the users: forget the answer, remove the old uses, go on. Rules contain none of this, so new ones cost nothing.

```text
                 name -> rule  0..*
     FactBook  -------------------------->  «interface»
     give(name, value)                          Rule
     define(name, rule)  <------------------ work(book)
     get(name)              asks for facts   ^       ^
        |                                    |       |
        | keeps                          AllTrue   sum, least,
        v                                          pick (the
     given numbers, known answers,                 program's)
     who used what, who works now
```

## Writing The Solution

Make one `FactBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a known fact, O(u) to work out or drop u uses and the extra space is O(u).

Common mistake: Clearing the whole book at each change. The numbers are right, but slow rules run again for a customer in whom nothing changed.

**Keep an answer together with the list of what it was made from.**
