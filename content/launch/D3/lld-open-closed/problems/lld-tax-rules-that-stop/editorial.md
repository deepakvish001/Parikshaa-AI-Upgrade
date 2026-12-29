## Problem

**Add up the taxes of the rules that apply, and end at the first one that applies and stops.**

```text
Input                    Output
7                        yes
percent - vat food 10    yes
percent - green food 3   11
tax food 90              yes
free vat small 50        0
tax food 40              small
trail food 40            vat green
trail food 50
```

Two rules give 9 and 2 on 90 rupees. After `small` is put in front, 40 rupees end there with tax 0, and 50 rupees pass it.

## Understand The Problem

- A rule answers four small questions. The engine needs no other knowledge.
- `stops` counts only after `applies` said yes.
- The order of the list has a meaning, so there is a way to put a rule before another.

> **Note:** The engine is closed: a rule that ends the walk is not a special case, only another answer.

## Coming Up With The Solution

### Example 1: three rules on a phone

The list is `cess` 20 without stop, `luxury` 50 with stop, `road` 5. On an amount for which all three apply, the engine takes 20, takes 50, sees the stop and returns 70. `road` is never asked.

**Why this example?** The stopping rule pays its own part, and only the later ones are left out.

### Brute force

Write nested `if`s with early returns. Each new rule must find its place between them, a copy of the same order is needed for `trail`, and the two copies drift apart.

### Optimal

Write one private walk that returns the rules that count. `taxOn` adds up their taxes, `trail` takes their names, so the two always tell the same story. The walk asks `applies`, takes the rule, asks `stops`, and leaves the loop at once. Both ways of adding share one method that checks the names first.

```text
           «interface»
             TaxRule <------------------ TaxEngine
      name, applies, tax,   0..*, in     addRule, addRuleBefore
      stops                 order        taxOn, trail
        ^        ^      ^
        |        |      |
  PercentTax FreeBelow Cess (the program's)
```

## Writing The Solution

Make one `TaxEngine`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) for a question and the extra space is O(r).

Common mistake: Asking the class whether a rule stops, or asking `stops` before `applies`. Then a stopping rule from outside does not stop, or a rule that does not matter ends everything.

**Let the rule say that it is the last word, and let the engine only listen.**
