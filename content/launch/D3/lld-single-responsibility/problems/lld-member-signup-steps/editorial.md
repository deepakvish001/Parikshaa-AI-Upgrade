## Problem

**Split the sign-up into rules, book, steps and audit, and let each failure stay where it happens.**

```text
Input                    Output
6                        audit: join asha 1
rule gate name 3         mail asha 1
rule gate age 12 60      member 1
step gate mail           audit: refuse bo short young
join gate asha 20 year   refused short young
join gate bo 9 month     1
members
```

Asha passes, so the book gives number 1, the audit writes and the mail goes out. For `bo` both rules answer with a word, and nothing is added to the book.

## Understand The Problem

- A rule only judges. It does not know who asks or what happens next.
- The book is the one truth about names and numbers, for all desks.
- Steps and audit are outside parts. They may be down at any moment.
- `SignUp` keeps the order of events and the late work of its own desk.

> **Note:** What must happen and what would be nice to happen are guarded differently: the account is made first, the rest follows.

## Coming Up With The Solution

### Example 1: a library that sends a card and a mail

The card printer is down. Neha joins and gets number 5, `late card` is written, and the mail still goes out. The answer is `member 5 late card`. After the repair a retry prints her card with number 5, and the list is empty.

**Why this example?** It shows the failure in the middle, the work after it, and that number and form were kept.

### Brute force

Leave the long method and put one guard around it. The program no longer crashes. But after a failure the later steps are missing, the answer is a guess, and there is nothing to retry. Each new rule still opens the method that makes accounts.

### Optimal

Give each rule a class with one question, and the book the names. `join` then reads like the list in the statement. One small method runs a step and answers whether it worked. Another writes to the audit and swallows its failure. Late work is a list of step, number and form, and `retry` builds the new list while it walks through the old one.

```text
 «Rule» <----0..*---- SignUp ----0..*----> «Step»
 problem(form)   addRule, addStep         name, run
  ^    ^    ^      join, retry                ^
  |    |    |       |        |                |
 Name Age  Plan     | shared | shared     LoudStep
 Rule Rule Rule     v        v
              MemberBook  «Audit» <---- LoudAudit
         has, add, count  write(line)
   (PlanRule, LoudStep and LoudAudit are the program's)
```

## Writing The Solution

Make one `SignUp`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r + s) for a join, r rules and s steps and the extra space is O(m + w), members and waiting steps.

Common mistake: One guard around the whole loop of steps. It looks careful, but the first failure ends the loop, so a broken mail takes the gift with it.

**Put the guard around one call, not around the whole day.**
