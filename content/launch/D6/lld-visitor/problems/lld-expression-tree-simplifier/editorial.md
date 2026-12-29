## Problem

**Make a changed expression out of an old one without touching the old one.**

```text
Input          Output
8              (x*2) new
var x x        5 new
num zero 0     ((x+0)*2)
num two 2
add a x zero
mul b a two
simplify b
raise two 3
show b
```

The sum with 0 gives back `x`. The product sees a new left side and gets a new node; `b` still prints as before.

## Understand The Problem

- `accept` returns an expression here, so the answer travels upward by itself.
- Same means the same object, not the same text.
- A saved part may sit in many expressions, so writing into a node would change them all.

> **Note:** Trees that never change can be shared freely. Compilers and editors rely on this.

## Coming Up With The Solution

### Example 1: simplify a product by hand

Take `((0+1)*x)`. The visitor goes into `(0+1)` first: two numbers, so `1` comes back. Then `x` comes back as it is. Only now the product looks at its sides: a 1 on the left, so the answer is `x`.

**Why this example?** Before the visit neither side was the number 1. Checking first would miss it.

### Brute force

Let every visitor walk and copy on its own. Three visitors repeat the same loop, and even an expression without a change is built again.

### Optimal

`Rebuild` splits a visit in two: send itself into both sides, then join. The joining returns the old node when nothing changed. `Replace` writes only the visit of a name. `Simplify` writes only the joining and falls back on the base. `Raise`, which you never saw, writes one method and still reaches every number, because `Rebuild` passes itself on.

```text
   Expr  accept(visitor): Expr ------> «interface» ExprVisitor
    ^      ^      ^      ^             visitNum, visitVar,
    |      |      |      |             visitAdd, visitMul
   Num    Var    Add    Mul                   ^
                  |      |                    |
              left, right: Expr            Rebuild
                                         ^    ^    ^
                                         |    |    |
                                  Replace Simplify Raise (the program's)
```

## Writing The Solution

Make one `Rebuild`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a question and the extra space is O(n).

Common mistake: Setting `left` and `right` of the node that came in. The printed result is right, and the damage shows only when somebody prints the old expression.

**Give back the old node if nothing changed, a new one if something did, and never write into it.**
