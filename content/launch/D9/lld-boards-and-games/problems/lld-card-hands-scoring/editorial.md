## Problem

**Deal cards from a deck to hands and score those hands by any rule.**

```text
Input                                             Output
6                                                 yes
table a 2 asha ravi 8 7h 12s 7c 3s 9h 13d 2c 5c   23
deal a 3                                          23
score a asha pips 25                              28
score a ravi pips 25                              asha
score a asha pairs 5 pips 25
best a suit
```

Both hands count 23 pips. The pair rule adds 5 for Asha's two sevens, and the suit rule prefers her 7h and 9h.

## Understand The Problem

- `Deck` knows the order of the cards, `Table` knows who holds them, and a `Scoring` knows what they are worth.
- `deal` asks the deck first whether there is enough, so a refused deal leaves no trace.
- `WithPairs` is a rule that holds a rule. The one inside may be another `WithPairs`, a rule of yours or one of the program.

> **Note:** Cards never change after they are made, so a copy of the list is enough and the cards may be shared.

## Coming Up With The Solution

### Example 1: a rainy afternoon in the hostel

Tara holds 6d, 6s and 10d. `BestSuit` says 16 for `d`. `WithPairs` around it with bonus 4 gets this 16, finds one rank twice and answers 20. Another `WithPairs` with bonus 1 around that one answers 21.

**Why this example?** Each layer adds its own part without knowing what lies inside.

### Brute force

Give the hand one score method for each rule, and one more for each rule with pairs. The number of methods grows with every mix, and the program's `Ends` cannot be asked at all.

### Optimal

Keep moving cards and counting points apart. `Table` hands a copy of the cards to whatever `Scoring` it gets and compares the answers. `WithPairs` counts the ranks and passes a fresh copy to `inner`. A new rule, or a new mix, is one new object, and `Table` stays as it is.

```text
   Table ----------------> Deck ----------> Card
 names, hands       1    draw, putUnder  0..*  rank, suit
 deal, swap, hand        left
 score, best
     |  asks
     v
 «interface» Scoring <-----------------------+
   score(cards)                              | inner
    ^      ^        ^          ^             |
    |      |        |          |             |
  Pips  BestSuit  Ends     WithPairs --------+
              (the program's)
```

## Writing The Solution

Make one `Table`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h) for a score of h cards and the extra space is O(c).

Common mistake: Returning the hand's own list from `hand`. It looks right until someone sorts it to print it, or empties it, and the player's cards are gone.

**Lists that cross the border of a class go across as copies.**
