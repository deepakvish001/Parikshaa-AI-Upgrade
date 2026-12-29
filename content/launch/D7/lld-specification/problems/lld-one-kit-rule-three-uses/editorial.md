## Problem

**Use one rule object for judging a kit, for choosing kits and for making the smallest one.**

```text
Input                     Output
9                         big
atleast p plates 4        4 4 0 0
atmost c cups 6           no
nofewer s spoons plates
every party 3 p c s
kit small 4 3 0 0
kit big 5 5 6 2
filter party
build party
check party small
```

`s` asks for as many spoons as plates. `small` breaks it, `big` does not, and in the new kit it raises the spoons to 4.

## Understand The Problem

- `accepts` looks and `lift` changes. Keeping them apart is what lets `check` be harmless.
- Counts only go up while building, so a rule that has woken up stays awake.
- `AtMost` cannot help while building, but it can refuse the result.

> **Note:** Checking, selecting and building to order are the three classic uses of a specification.

## Coming Up With The Solution

### Example 1: soup and bread

`When(bowls, 1, AtLeast(spoons, 5))` stands before `AtLeast(bowls, 2)`. Round one raises only the bowls. Round two finds 2 bowls and raises the spoons to 5. Round three changes nothing.

**Why this example?** The order of the rules decides how many rounds it takes, never what comes out.

### Brute force

Write a checker, a query and a packer. All three hold the same numbers, and the day the rule changes, one of them is forgotten.

### Optimal

Each rule gets both methods, so its number stands in one place. `check` and `filter` pass the question on. `build` starts from nothing and lifts until `total()` stands still. No count is higher than some rule demanded, so when `accepts` now says no, no kit exists.

```text
     KitDesk ------------> «interface» Rule <-------------+
     check(kit)       1    accepts(kit)                   |
     filter(kits)          lift(kit)                      |
     build()                                              |
        |            ^        ^       ^      ^      ^     |
        | makes      |        |       |      |      |     |
        v         AtLeast  AtMost   Every  When  NoFewer  |
       Kit                            |      |  (program) |
     get, set                         +------+------------+
     total, copy                      0..*    1
```

## Writing The Solution

Make one `KitDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) for a check, O(t · r) for a build with t rounds and the extra space is O(r).

Common mistake: Checking by lifting and looking for a change. The answer is right, but the kit on the shelf is another one afterwards.

**Keep a rule in one object, and let each use of it bring only its loop.**
