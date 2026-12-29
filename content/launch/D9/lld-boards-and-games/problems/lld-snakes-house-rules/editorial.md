## Problem

**Play snakes and ladders with any set of house rules, also rules that you have not seen.**

```text
Input                   Output
7                       yes
game a 20 2 asha ravi   no
jump a 3 11             11 6 8 15 14
jump a 3 5              ravi
again a 6               -
roll a 5 3 6 2 4 6
turn a
winner a
```

Asha takes the ladder from 3 to 11. A 6 lets Ravi roll again both times, so the turn stays with him at the end.

## Understand The Problem

- The four steps of a roll never change, so they belong to `Game`.
- A rule answers two small questions, and most rules care about only one of them.
- A snake and a ladder are the same thing: a square that leads to another one.

> **Note:** The given interface answers "no change" by itself, so each rule writes only its own method.

## Coming Up With The Solution

### Example 1: a holiday evening with cousins

The board has 15 squares, with `Bounce(15)`. Tara stands on 13 and shows 4. The dice say 17, which is two too many, so she goes back to 13. She has not moved, so even a snake that starts on 13 does not bite.

**Why this example?** It shows why the game compares the final square with the old one before it looks for a jump.

### Brute force

Write one long `roll` with a flag for each rule. Two rules already ask who comes first, and that order is then fixed in your code. The program's `Slip` has no place in it.

### Optimal

`Game` holds a list of rules. The target goes through the list, and what one rule returns the next one gets. Then the game checks the end of the board, takes one jump and asks the rules whether to roll again. The order is the order of adding, chosen by the family and not by your class.

```text
          Game ----------------------> «interface» HouseRule
  last, names, squares, jumps   0..*   move(at, roll, to)
  addJump, addRule, roll      in order again(roll, square)
  where, turn, winner                   ^
                                        |
       +-----------+----------+---------+--+---------+
       |           |          |            |         |
   StartWith    Bounce    RollAgain      Slip      Rest
                                       (the program's own)
```

## Writing The Solution

Make one `Game`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) for a roll with r rules and the extra space is O(r + s).

Common mistake: Asking `again` too early, with the square of the dice. After a snake or a slip the token stands somewhere else, and the rule about a square must see that one.

**Keep the steps in the game and the differences in the rules.**
