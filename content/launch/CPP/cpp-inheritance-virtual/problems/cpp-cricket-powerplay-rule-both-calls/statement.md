Write the class `PowerplayRule`, a child of `RunRule`, in which a ball with `4` or more runs gives **double** points.

`RunRule` has two functions of the same name. `award(runs)` gives the points for one ball, which is just `runs`. `award(runs, times)` gives the points for `times` such balls, and it is built on `award(runs)`.

Both `award(runs)` and `award(runs, times)` must be callable on a `PowerplayRule` object, and both must follow the powerplay rule. `RunRule` itself must keep its old answers. The rest of the program is written.
