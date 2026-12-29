## Problem

**Give a link its own data and keep that data in one place.**

```text
Input                     Output
7                         ok
team kites 100            budget
sign kites arun 2024 60   ok
sign kites bina 2024 50   arun:60 bina:40
sign kites bina 2024 40   100
squad kites 2024          2024:kites:60
spent kites 2024
career arun
```

`arun` takes 60 of 100. `bina` cannot have 50, but 40 fits exactly. `squad` and `career` read the same objects from two ends.

## Understand The Problem

- One player may have many contracts with one team, one for each season.
- The season and the fee are facts about the pair, not about one of them.
- `changeFee` is called on the contract, and neither side is told.

> **Note:** A link with data of its own is called an association class.

## Coming Up With The Solution

### Example 1: a tutor, her pupils and the hours of each month

Meena teaches Tarun, 8 hours in May and 6 in June. Those are two links, one for each month. If May becomes 9, that one link changes. Meena's sum for May and Tarun's bill both read it, and June is as before.

**Why this example?** The hours cannot stand on Meena or on Tarun, because there are two different numbers for the same two people.

### Brute force

Keep a map from season to fee in the player and another from player to fee in the team. Each sign, cancel and change has to write both. The first method that forgets one makes the two sides disagree.

### Optimal

`Team.sign` checks, makes one `Contract` and puts the same object in both places. Sums are added up when asked, so they cannot be old. The contract knows its team, so `changeFee` can check the budget: it takes its own old fee out of the sum, then adds the new one.

```text
   Player 1 <------ Contract ------> 1 Team
   contractIn       season             sign, cancel
   contracts        fee                contracts(season)
   earned           changeFee          spent(season)
      |                ^                  |
      +---- 0..* ------+------ 0..* ------+
```

## Writing The Solution

Make one `Team`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a call, k contracts of a team or player and the extra space is O(k).

Common mistake: Copying the fee, or making a second contract for the other side. All is well until the first change.

**When a fact belongs to two objects together, give the link a class of its own.**
