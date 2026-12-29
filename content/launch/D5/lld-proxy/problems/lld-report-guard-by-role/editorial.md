## Problem

**Put a guard with the same interface in front of any report and let only the allowed calls through.**

```text
Input                     Output
9                         saved
user asha editor          40
allow editor read         denied
allow editor write        sales-report
write asha sales jan 40   denied
read asha sales jan
clear asha sales jan
title asha sales
user ravi guest
read ravi sales jan
```

The role editor has `read` and `write`, so 40 is saved and read. `clear` needs a second right, and guest has none.

## Understand The Problem

- The report does its work, the rules know who may do what, the guard joins the two.
- A refused call must leave no trace in the real report, not even a read.
- Roles and rules change while guards live on.

> **Note:** This is a protection proxy: the caller holds a `Report` and does not see that somebody checks.

## Coming Up With The Solution

### Example 1: the marks register of a school

The role teacher may read and write. Nita is a teacher and writes 72. Then her role becomes parent, for whom nothing is allowed. Her old guard now answers `denied`, and the register sees one call only.

**Why this example?** The guard is older than the change, so it shows whether the role is asked or remembered.

### Brute force

Put `if role == "editor"` into each method of each report. A new role or a second kind of report means the same change in many places, and one forgotten place is an open door.

### Optimal

`AccessRules` keeps a set of actions for each role. `GuardedReport` holds the real report, the user and the rules, and each method asks first and passes on second. As it uses only the interface, it works with a sealed report and with another guard.

```text
              «interface» Report  <----------+
            title, read, write, clear        | real
             ^          ^           ^        |
             |          |           |        |
        FileReport SealedReport  GuardedReport
        (the program's)            |        |
                                   v        v
                                 User   AccessRules
                                 role   allow, forbid, can
```

## Writing The Solution

Make one `GuardedReport`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(r) for r roles.

Common mistake: Saving `user.role()` in the constructor. It looks tidy and passes a short test, but a person who changes jobs keeps the old rights as long as the guard lives.

**Check at the moment of the call, before the real object is touched.**
