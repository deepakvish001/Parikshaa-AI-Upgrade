**Write the visitors `Rebuild`, `Replace` and `Simplify`**, which make a new expression out of an old one. An expression never changes: others may be using it.

The expressions are given: `Num(value)`, `Var(name)`, `Add(left, right)` and `Mul(left, right)`. `accept(visitor)` calls `visitNum`, `visitVar`, `visitAdd` or `visitMul` and **returns the expression that the visitor returns**. `number()` gives the value of a `Num`, and `-1` for the other kinds. No value is negative.

- `Rebuild()` is the base of the others and changes nothing. `visitNum` and `visitVar` return the node they got. `visitAdd` and `visitMul` send the same visitor into `left`, then into `right`. If both come back as the same objects, they return **the node they got**; otherwise a new node of the same kind with the two results.
- `Replace(name, expr)` is a `Rebuild` that puts `expr` in the place of every `Var` with that name. What it puts in is not searched again.
- `Simplify()` is a `Rebuild` that works on the two sides first and then looks at what came back:
  - two numbers become one `Num`: their sum or their product
  - a sum with `0` on one side becomes the other side
  - a product with `0` on one side becomes `Num(0)`, with `1` on one side the other side
  - everything else follows `Rebuild`. Nothing is moved, so `((x+2)+3)` stays.

So an expression with nothing to replace or to simplify comes back as the same object.

The program has a visitor of its own, `Raise`. It extends your `Rebuild` and writes only `visitNum`, so `Rebuild` must bring it to every number.

`value`, `name`, `left` and `right` are methods in Java and C++, fields in Python and JavaScript. In Python the methods are `visit_num`, `visit_var`, `visit_add` and `visit_mul`.
