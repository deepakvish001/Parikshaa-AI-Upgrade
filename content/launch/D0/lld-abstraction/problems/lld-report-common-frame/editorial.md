## Problem

**Write one frame for all reports and let each report bring only its title and its body.**

```text
Input                   Output
7                       == sales ==
sale chai 20            1. chai 30
sale samosa 15          2. samosa 15
sale chai 10            -- 2 lines --
print sales             == absent ==
class asha ravi meera   1. asha
present ravi            2. meera
print absent            -- 2 lines --
```

`chai` is 20 + 10, `samosa` is 15, so the sales body has two lines. `ravi` has come, so two names stay absent. The frame around both comes from the same method.

## Understand The Problem

- `render()` knows the frame, a child knows its content, and neither looks into the other.
- `title()` and `body()` are abstract because the parent has no sensible answer for them.
- The body is made at the moment of printing, so it always shows the newest state.

> **Note:** A parent method that calls abstract steps is called a template method.

## Coming Up With The Solution

### Example 1: a shop with one sale and one more

`idli` is sold for 5 and printed: `1. idli 5`. Then `chai` for 7 and `idli` for 5 again. The next print shows `1. idli 10` and `2. chai 7`, because `idli` was sold first.

**Why this example?** The second print shows a new body in the same frame.

### Brute force

Write a full `render()` in each class. The frame then exists twice, and a change of the last line must be made in every copy. A report from somebody else, like `VisitsReport`, has only a title and a body, so it prints nothing.

### Optimal

Put `render()` into the abstract class. It asks once for the body, keeps it in a variable, numbers its lines and counts them. The children have no word about lines or numbers. A new report is two small methods, and the frame changes in one place.

```text
                «abstract»
                  Report
     render()  = frame around title() and body()
     title()*    body()*          (* abstract)
        ^            ^              ^
        |            |              |
  SalesReport   AbsentReport   VisitsReport
  addSale       present        (the program's)
```

## Writing The Solution

Make one `Report`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a report and the extra space is O(n).

Common mistake: Calling `body()` twice, once to print and once to count. With your own classes nobody sees it. With a body that is slow or counts its calls, it is wrong. Also keep a copy of the names, not the caller's list.

**The parent owns the frame, the child fills the gap.**
