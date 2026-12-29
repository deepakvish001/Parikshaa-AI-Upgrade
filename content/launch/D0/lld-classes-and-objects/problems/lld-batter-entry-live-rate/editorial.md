## Problem

**Show numbers about a batter that are right at every moment, also after a correction.**

```text
Input         Output
6             asha 0 0 0 0
batter asha   asha 5 3 1 166
card asha
ball asha 4
ball asha 1
ball asha 0
card asha
```

With no ball the rate is 0. The balls 4, 1 and 0 give 5 runs, one boundary and 500 ÷ 3 = 166.

## Understand The Problem

- The runs of each ball are facts. Runs in all, boundaries and rate are conclusions from them.
- `correctBall` changes one fact, and with it perhaps three conclusions.
- `isFasterThan` gets another object of the same class and asks it the same question.

> **Note:** A value that follows from other values is a derived value.

## Coming Up With The Solution

### Example 1: a scorer with chalk and a small board

Balls 6 and 2: 8 runs, one boundary, rate 400. The umpire says the 6 was a 4. The list becomes 4, 2, and the board now reads 6 runs, one boundary, rate 300.

**Why this example?** One change in the list was enough; nobody had to mend the total.

### Brute force

Keep a field for every number on the board. Each method must then mend all of them: `correctBall` has to take the old runs away, add the new ones, check both for a boundary and work out the rate again. One forgotten line and the board lies.

### Optimal

Store only the list of balls. `runs()`, `boundaries()` and `strikeRate()` read it when they are called. The two methods that change something are one line each, and no order of calls can leave an old number. Reading costs a walk over the balls, which is nothing for one batter.

```text
   scoreboard ---------> BatterEntry
   name -> entry   0..*  - name
                         - balls: list of runs      the only stored facts
                         + addBall(runs)
                         + correctBall(number, runs)  -> true / false
                         + runs(), balls(), boundaries()   worked out
                         + strikeRate()                    worked out
                         + isFasterThan(other: BatterEntry)
```

## Writing The Solution

Make one `BatterEntry`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b) for a question, O(1) for a ball and the extra space is O(b) for b balls.

Common mistake: Working out the strike rate in `addBall` and saving it. Every test without a correction passes, and the first corrected ball shows yesterday's rate.

**Store the facts, work out the conclusions.**
