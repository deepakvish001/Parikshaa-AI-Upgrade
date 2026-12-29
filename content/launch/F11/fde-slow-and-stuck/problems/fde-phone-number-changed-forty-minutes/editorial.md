## Problem

**Give the right pieces after every change while each different drawing is made once.**

```text
Input
1
{"parts": {"monogram": {"kind": "initials", "of": ["bride", "groom"], "ink": true}, "tags": {"kind": "caps", "of": ["hall"], "ink": false}}, "words": {"bride": "Asha", "groom": "Ravi", "hall": "Lotus Hall"}, "ink": "gold", "changes": []}

Output
{"again": 0, "drawings": 2, "rounds": [{"monogram": "AR in gold", "tags": "LOTUS HALL"}]}
```

Nothing changes, and the two parts have nothing in common, so two drawings are needed.

## Understand The Problem

- A drawing is known by its kind, its inputs in order and the ink that is passed. The name of the part is not among them.
- A part without the family's ink is drawn with `None`, and a new ink must not touch it.
- Nothing is thrown away: families change their minds and change them back.

> **Note:** In a real shop the kept pieces need room. A limit on their number, oldest out first, is the next step.

## Coming Up With The Solution

### Example 1: a seal made from a monogram, the monogram from two names

Names Dev and Ila: monogram "DI", seal from "DI", two drawings. Dev becomes Dinesh: the monogram is drawn, "DI" again. The seal's inputs are the same, so it is found under its key. Dinesh becomes Karan: "KI" is new, so both are drawn.

**Why this example?** The work stops at the first piece that comes out as before, without anybody asking what changed.

### Brute force

Draw all parts after each change. With twelve parts of three minutes and three changes in an evening that is over two hours for one family.

### Optimal

In each round work out every part once, sources first. Build its key from what `draw` would get. If the key is known, take the kept piece; if not, have it drawn and keep it. A small dict for the round stops shared parts from being worked out many times.

## Writing The Solution

Make one `Suite`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r * p) per case, for r rounds and p parts and the extra space is O(d), for d different drawings.

Common mistake: Marking all parts below a changed word as dirty. It saves something, but it draws again where the piece in between has not changed, and it draws twice when a change is taken back.

**Keep a result under exactly what it was made from.**
