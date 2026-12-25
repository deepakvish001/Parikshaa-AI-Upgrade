## Problem

**How do you describe four fixed colours that can be found by name or number?**

```text
Input        Output
4            GREEN 3
NAME GREEN   YELLOW 2
CODE 2       YELLOW 2
UP GREEN     unknown
NAME red
```

The name lookup gives code 3, the code lookup gives YELLOW, stepping up from GREEN lands on YELLOW, and `red` is not a member name.

## Understand The Problem

- `Triage[s]` raises `KeyError` for a wrong word, `Triage(v)` raises `ValueError` for a wrong number; the program catches both.
- The board lists exactly what a loop over `Triage` gives.

> **Note:** a second name must not show up on the board.

## Coming Up With The Solution

### Example 1: an alias at work

Admit `RED`, then `CRITICAL`. Both lookups hand back the very same object, so the dictionary has one key for them and its count becomes 2. A loop over the class still gives four members, so the board reads `RED=2` and zeros. `UP YELLOW` computes code 1 and prints `RED 1`.

**Why this example?** two different words reached one counter without any extra line.

### Brute force

A list of four strings and `index` can do the same, with an `if` for `CRITICAL` and range checks for codes. It works, but every place that takes a word must remember the special case.

### Optimal

Inherit from `Enum` and let `auto()` give 1 to 4 in the order of writing. Assigning `CRITICAL = RED` repeats a value, and Enum turns a repeated value into an alias: lookup by either name gives `RED`, and loops skip the alias. `step_up` lowers the value by one, never below 1, and turns it back into a member with `Triage(...)`.

## Writing The Solution

Make one `Triage`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing `CRITICAL = auto()`, which creates a fifth colour with code 5 and a fifth column on the board.

**An Enum member is one object with a name and a value, and you can reach it by either.**
