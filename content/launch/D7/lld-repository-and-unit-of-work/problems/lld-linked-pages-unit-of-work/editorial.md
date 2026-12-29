## Problem

**Collect the changes to linked pages and write them together, once each, in a safe order.**

```text
Input                  Output
8                      yes
page home - welcome    yes
page rules home mess   yes
page old home notice   3 +home:welcome +rules:mess ~old:notice
new home               3
new rules
change old
commit
written
```

The two new pages come first, the parent before the child, then the changed one. That is 3 writes.

## Understand The Problem

- A page is in one state at a time. New and then changed is still one insert; new and then removed is nothing at all.
- The unit holds the page itself, not a copy, so the write shows the latest title.
- After a commit or a rollback the unit is as good as new.

> **Note:** This is the unit of work pattern. The program says what happened, the unit decides what to write.

## Coming Up With The Solution

### Example 1: a chapter with two sections

Section s1 is registered as new, then its chapter ch, then section s2. The commit takes s1 first, sees that ch is new, and writes ch, s1, s2. Later ch, s1 and s2 are removed in this order; the commit writes s1, s2, ch.

**Why this example?** The same links give the opposite order for adding and for removing.

### Brute force

Write each change at once. It costs a write for every little edit, a child can arrive before its parent, and after half of the work nothing can be taken back.

### Optimal

Keep three ordered maps and let the register methods keep a page in one of them at most. `commit` alone knows the order. A small recursive method writes a new parent before its page, another removes the pages below before the page itself, and a set of finished ids stops a second write.

```text
   The program -------> UnitOfWork -------> «interface» Database
     |                  registerNew          insert(page)
     |                  registerChanged      update(page)
     |                  registerRemoved      remove(page)
     |                  commit, rollback
     |                     |
     |  changes titles     |  new, changed, removed:
     v                     v  a page is in one at most
    Page <-----------------+
    id, parent, title
```

## Writing The Solution

Make one `UnitOfWork`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) to register, O(n + r²) to commit, r removals and the extra space is O(n).

Common mistake: Trusting the order of registering. It works while everybody adds the parent first, and breaks on the day somebody does not.

**Note the changes as they come, and decide the order once, at the end.**
