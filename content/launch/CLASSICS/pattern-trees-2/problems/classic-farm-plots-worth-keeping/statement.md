Keep only the plots that lie on a root-to-end route whose total reaches `limit`. There are `n` plots joined as a tree. Plot `1` is at the gate, and each plot leads onward to at most two other plots. Plot `i` earns `value[i]` rupees, and a negative number is a loss.

A **route** starts at plot `1`, always moves onward, and stops only at an **end plot**: a plot that leads onward to no other plot. The total of a route is the sum of the values on it. A route is **good** if its total is at least `limit`.

A plot is removed if every route through it is not good. **Find the plots that stay: those that lie on at least one good route.**

Write the function `worthPlots(n, limit, value, parent)` (in Python and C: `worth_plots`) that returns the numbers of the plots that stay, in increasing order.
