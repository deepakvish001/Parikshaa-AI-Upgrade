## Problem

**Read a small rule language into objects, with helpers from outside and exact places for errors.**

```text
Input                                               Output
8                                                   ok
helper a max max                                    12 variable
set age 20                                          1
rule adult a age > 17 and max ( age , 3 ) < limit   3 unexpected
value adult                                         none
set limit 21
value adult
rule bad a age > > 3
value bad
```

`limit` is word 12 and is not set, so the first value is an error there. After `set limit 21` both sides hold, and the answer is 1.

## Understand The Problem

- Reading and working out are two moments, and each has its own errors.
- The levels are only a table of words. One method reads them all.
- `RuleBook` keeps the helpers; a rule holds the helper objects it needs, not their names.

> **Note:** The tree is the Interpreter pattern; the reader that builds it is a class of its own.

## Coming Up With The Solution

### Example 1: a hostel's gate rule

Take `late < 2 or pass` with `late` set to 1. The method for `or` asks the level below, which gives `late < 2`. Then come the word `or` and `pass`, at place 5. The left side is 1, so `pass` is never looked at, set or not.

**Why this example?** It shows both the order of the levels and the side that is left out.

### Brute force

Read the text again for every value. Errors of the form then show up only in use, and replacing a helper changes rules that were already accepted.

### Optimal

`WordReader` lives for one text and holds the position, so the place of an error is always at hand. It builds `Number`, `Variable`, `Call`, `And`, `Or` and `Sum`. `And` and `Or` are classes apart from `Sum`, because only they may leave out a side. A new helper needs no change in any of them.

```text
  RuleBook ------- has 0..* ---------> «interface» Helper
  addHelper, read                      inputs(), answer(values)
     |                                          ^
     | makes one for each text                  | one
     v                                          |
  WordReader ---- makes ---> «interface» Rule   |
  words, at, helpers         value(variables)   |
                              ^   ^   ^   ^     |
            +-----------------+   |   |   +-----|--------+
            |           +---------+   |         |        |
         Number      Variable       Call -------+   And, Or, Sum
                     name, place    0..* values     left, right
```

## Writing The Solution

Make one `RuleBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(words) to read, O(parts) for a value and the extra space is O(parts).

Common mistake: Working out both sides before looking at the sign. A rule like `known and limit > 3` is written to protect its right side, and that protection is lost.

**Find while reading what can be found there, and remember the place of what cannot.**
