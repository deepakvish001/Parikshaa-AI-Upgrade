## Problem

**Let a player put abilities around his body and take out any one of them.**

```text
Input           Output
8               yes
strong fire 5   yes
rage ice        30
gain a fire     5
gain a ice      yes
power a         15
shield a
lose a ice
power a
```

Fire is around the body and ice around fire, so the power is doubled after the five were added. Losing ice leaves fire around the body.

## Understand The Problem

- An ability is a fighter around a fighter, so all of them can be stacked in any order.
- Free means that nothing is inside. Both players can see that on the ability itself.
- The body is asked again each time; training shows at once.

> **Note:** The decorator pattern does not say how to take a wrapper out. That needs somebody who knows the chain: here the player.

## Coming Up With The Solution

### Example 1: three abilities and a loss in the middle

The body has 10. Strong 2, then rage, then strong 1 give 12, 24, 25. When rage goes, strong 1 wraps strong 2: 12, then 13.

**Why this example?** The number after the loss is not 25 less something; it must come from the new chain.

### Brute force

Keep two running numbers, add on gain and take away on loss. After a doubling, a halving with rounding or a cap there is nothing right to take away.

### Optimal

The player keeps the worn abilities in order. A gain wraps the outermost fighter. A loss finds the ability, lets the one above wrap what it wrapped, and frees it. Power and shield are only questions to the outermost one.

```text
       «interface»
         Fighter <------------------+
     power(), shield()              |
      ^           ^                 | inside (0..1)
      |           |                 |
    Body       Ability  ------------+
 (program's)   wrap(), inside()
                ^      ^      ^
             Strong   Rage   Cap (the program's)

  Player ---> body and worn abilities, innermost first
  gain(), lose(), power(), shield()
```

## Writing The Solution

Make one `Player`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a question or a loss, k abilities and the extra space is O(k).

Common mistake: Forgetting the lost ability itself. If it still wraps its old fighter, it looks worn for ever, and nobody can put it on again.

**Do not undo the effect, take out the link.**
