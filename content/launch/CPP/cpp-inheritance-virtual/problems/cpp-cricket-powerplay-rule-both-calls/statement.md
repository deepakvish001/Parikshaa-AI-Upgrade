A cricket app has a class `RunRule` with two functions of the same name. `award(runs)` returns the points for one ball, which is just `runs`. `award(runs, times)` returns the points for `times` such balls, and it is built on `award(runs)`.

In the powerplay, a ball with `4` or more runs gives **double** points.

**Write the class `PowerplayRule`**, a child of `RunRule`, so that both `award(runs)` and `award(runs, times)` can be called on a `PowerplayRule` object and both follow the powerplay rule. `RunRule` itself must keep its old answers. The rest of the program is written for you.
