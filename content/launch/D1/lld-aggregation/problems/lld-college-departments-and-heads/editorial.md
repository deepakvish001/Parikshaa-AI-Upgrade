## Problem

**Build a tree that owns its departments and shares its people.**

```text
Input              Output
14                 yes
top c college      yes
open s c science   yes
open p s physics   college/science/physics
teacher asha       asha
teacher bose       10
head s asha        18
engage p asha 6    asha bose
engage p bose 8
engage c asha 4
path p
who p
load asha
hours c
people c
```

Asha is head in one department and teaches in two others. All of them hold the same object, so her 10 hours are known everywhere.

## Understand The Problem

- A department makes its children, so they close with it.
- Teachers come from outside and may be in many places, even in another college.
- The hours here belong to the pair of department and teacher; the total belongs to the teacher.

> **Note:** Two relations live in one class: composition down the tree, aggregation to the people.

## Coming Up With The Solution

### Example 1: a small music school

`school` has `drums` and `flute`. Om teaches 12 hours in `drums`. In `flute` 9 hours are refused, since 21 is over 20, and 8 are fine. `drums` closes: Om is at 8 hours and still in `flute`.

**Why this example?** It shows the shared limit, and a person who outlives his department.

### Brute force

Give each department its own copy of the teacher. To check the limit you must find all copies in all trees, and any missed one breaks the rule.

### Optimal

`Teacher` guards his own limit and says yes or no to a change. `Department` keeps head, hours by teacher, children and the department above. Questions on a subtree ask the children in turn. `close()` first closes the children, then gives hours back, then leaves its parent.

```text
     +---------+ 0..* children
     v         | <#> closed with the parent
  Department --+
  open, path, close
  hours, people
     <>        <>
     | 0..1    | 0..*  (with hours here)
     | head    | teaches
     v         v
     Teacher ( name, hours in all )

  <#> composition    <> aggregation
```

## Writing The Solution

Make one `Department`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for an engagement, O(d + e) for a question on a subtree and the extra space is O(d + e).

Common mistake: Forgetting the departments below in `close()`, or finding a department by its name. The first keeps teachers busy in departments that are gone; the second closes a sister.

**A rule about one object belongs in that object, however many others share it.**
