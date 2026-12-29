## Problem

**Keep a tree of folders and files, and answer who may do what, by name or by link.**

```text
Input                       Output
9                           yes
space asha home             yes
folder asha trip home       yes
share asha home ravi read   yes
can ravi trip read          no
can ravi trip write         link1
link asha trip write 10     yes
bylink link1 trip write     no
pass 10
bylink link1 trip write
```

Ravi's `read` on `home` reaches `trip`, so he reads and does not write. The link ends at minute 10, and at minute 10 it gives nothing.

## Understand The Problem

- Only two facts are stored about rights: who owns a top folder, and what was shared on which item.
- The closest share decides, so a `none` lower down can make one folder private.
- A link has no rights of its own. It lends those of its maker, up to a limit.

> **Note:** Three classes come out of the nouns: `Item` knows its way up, `Link` knows its end and its maker, `Drive` checks the rules.

## Coming Up With The Solution

### Example 1: a wedding folder

Meera owns `wedding` and shares it with Om for `write`. Om makes a `read` link to `menu` inside it. Then Meera shares `menu` with Om as `none`. Om still writes in `wedding`, but for `menu` the closest share says no, and so does his link.

**Why this example?** One share changed two answers, and no code went looking for links.

### Brute force

Put a full table of rights on each item, and an owner too. Then share, move and remove must all rewrite everything inside, and the links as well. One forgotten place leaves a door open.

### Optimal

Let `Item` walk up through its parents: the last one gives the owner, the first one shared with the user gives the right. `Link` takes the smaller of its own right and the maker's right now. So a move changes one parent and nothing else, and there is nothing that can go stale.

```text
  «interface»
    Clock <--------- Drive ----------------> Link
    now()            |  add, share, move     item, maker
                     |  remove, can, links   level, ends
                     v 0..*                     |
                    Item <----------------------+
                    path, owner, levelOf
                    parent: Item  (none for a top folder)
                    inside: 0..* Item
```

## Writing The Solution

Make one `Drive`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(depth) for a question about a right and the extra space is O(n + s).

Common mistake: Copying the folder's shares into each new item. It works until somebody shares the folder a day later.

**Store what people decided, and work out what follows from it.**
