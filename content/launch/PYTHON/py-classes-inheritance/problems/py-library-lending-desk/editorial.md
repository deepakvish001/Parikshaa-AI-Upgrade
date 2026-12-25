## Problem

**How do you split a lending desk into classes so that no rule is written twice?**

```text
Input        Output
2 2 6        abstract ok
book 100     due 6
film 300     not on shelf
lend 1 2 1   OUT 1 6
lend 2 2 2   fee 30
item 2       holds - owes 30
back 9 2     holds - owes 0
member 1
member 2
```

The film is due 5 days after day 1. The second lend is refused because it is out. Returning on day 9 is 3 late days at 10 each.

## Understand The Problem

- A refused command changes nothing.
- The item and the member must always agree about who holds what.

> **Note:** the three refusals of `lend` are checked in a fixed order.

## Coming Up With The Solution

### Example 1: a late film and a lost one

Member 1 takes a film on day 10, due day 15, and returns it on day 30. That is 15 late days, 150 rupees, cut to 60. Now the member owes 60 and the next lend says `fine due`. After paying 11 the debt is 49 and lending works again.

**Why this example?** it touches the cap and the exact border of 50.

### Brute force

One dictionary per item and an `if` on the kind everywhere works, and finds a member's items by scanning all items, about 3 * 10^6 steps here. It gets hard to change when a fourth kind appears.

### Optimal

Each kind is a subclass of the abstract `Item` that sets `days` and `late_fee`; `ABC` stops anyone making a bare `Item`. `from_line` is a class method that picks the subclass. `State` names the three states, so no magic strings are compared. `Member` is a dataclass, and `field(default_factory=list)` gives each member a new list. `Library` is the only place that changes an item and a member, so they stay in step. Every command is O(1), since a member holds at most 3 items.

## Writing The Solution

Make one `Library`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + n + m) and the extra space is O(n + m).

Common mistake: a list written once in the class body, which every member then shares.

**Let the subclass hold what differs and one owner keep both sides in step.**
