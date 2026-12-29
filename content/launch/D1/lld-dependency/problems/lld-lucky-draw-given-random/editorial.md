## Problem

**Draw winners from a box of coupons, with every random number coming from a given source.**

```text
Input            Output
8                1
fixed 2 5 0      1
enter asha 1     1
enter bina 1     chetan
enter chetan 1   bina
draw             chetan bina
draw             3 2
winners
asked
```

The box holds 3 coupons and the source says 2, so chetan wins. Of the 2 that are left, 5 mod 2 = 1 points to bina. The source was asked for 3 and then 2.

## Understand The Problem

- Two jobs are kept apart: the source makes a number, the draw turns it into a person.
- `SeededSource` looks random, but its row is fixed by the seed. Two draws with one seed must agree.
- How often the source is asked is part of the contract, because each question moves the row on.

> **Note:** This is dependency injection once more. Chance is only another thing that a class needs.

## Coming Up With The Solution

### Example 1: a housing society that draws a mixer and a kettle

Meena has 2 coupons and Omar has 3. The source is asked for 5 and says 3. Coupons 0 and 1 are of Meena, so 3 is the second coupon of Omar. All his coupons go. Next the source is asked for 2, and Meena wins whatever it says.

**Why this example?** It shows how a number becomes a person, and that the limit shrinks by all coupons of the winner.

### Brute force

Call the random function of the language inside `draw`. It is fair, but when somebody complains, you cannot run the draw again, and a test can only check that some name came out.

### Optimal

Keep the source from the constructor. In `draw`, first look whether the box is empty. Then ask once for the number of coupons, and walk over the persons in order until the number falls inside somebody's coupons. Winners go to a second list, and outside only a copy is given.

```text
   LuckyDraw ------------------> «interface»
   box: name, coupons            RandomSource
   winners                       next(limit)
   enter, draw, winners            ^      ^
                                   |      |
                          SeededSource   NotedSource, FixedSource
                          number         (the program's)
```

## Writing The Solution

Make one `LuckyDraw`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a draw and the extra space is O(n).

Common mistake: Asking the source again when a result does not suit you. The names may look right, but every later draw is moved.

**Let chance come from outside, and the same start gives the same story.**
