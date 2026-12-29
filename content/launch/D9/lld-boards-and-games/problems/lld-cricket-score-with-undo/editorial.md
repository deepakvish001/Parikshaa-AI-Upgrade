## Problem

**Keep an innings from any kind of ball, and be able to take balls back.**

```text
Input                        Output
12                           kabir meena
new 2 0 3 meena kabir zoya   zoya kabir
hit 1                        6/1 0.4
hit 4                        4
batting                      1
byes 1                       0/0 0.0
out
batting
score
runs kabir
extras
other
score
```

After 1 run kabir faces and hits 4 without running. A bye changes ends, so meena faces, is out, and zoya takes her place. That is 6 for 1 after 4 balls.

## Understand The Problem

- `teamRuns`, `batterRuns` and `ran` are three different numbers; a wide shows it best.
- `ran` alone decides whether the batters change ends.
- The one who is out is the one who faced, wherever that batter stands now.

> **Note:** Only counted balls fill an over, so an over may have more than 6 balls bowled.

## Coming Up With The Solution

### Example 1: a run out after one run

Isha faces, om is at the other end, nila is next. They run 1: om now stands at the facing end. Isha faced the ball, so she leaves the other end and nila comes there. Om faces the next ball.

**Why this example?** It shows why you must note who faced before the ends change.

### Brute force

Write a branch for each kind of ball in `bowl` and the reverse of each in `undo`. Every new kind needs two new branches, and one forgotten detail in the reverse stays wrong for the whole innings.

### Optimal

Each ball knows its five answers. `Innings` applies them in one method, in the order of the rules, without asking for the class. It keeps the balls, so `undo` drops the last and applies the others again. No reverse rule exists that could be wrong.

```text
             Ball <----------- 0..* ------------ Innings
   teamRuns, batterRuns, ran,                 bowl, undo, result
   counts, isOut                              score, batting
     ^     ^     ^     ^    ^                 runsOf, extras
     |     |     |     |    |
    Hit  Wide NoBall Byes  Out
          and RunOut, Penalty (the program's)
```

## Writing The Solution

Make one `Innings`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a ball, O(b) for an undo after b balls and the extra space is O(b).

Common mistake: Changing ends when the team's runs are odd. A plain wide gives 1 run and nobody ran. The same confusion turns the batters wrongly after a no ball.

**When going back is hard, keep what happened and go forward again.**
