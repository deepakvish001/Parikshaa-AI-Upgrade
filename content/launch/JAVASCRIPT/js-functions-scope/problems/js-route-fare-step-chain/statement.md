A bus depot works out a ticket price by applying its rules one after another. Each rule takes a price and gives a new price.

**Write two functions.**
- `makeRule(kind, x)` returns a function of one price `p`. For `add` it gives `p + x`. For `atmost` it gives the smaller of `p` and `x`. For `atleast` it gives the larger of `p` and `x`. For `round` it gives the smallest multiple of `x` that is not below `p`.
- `chain(rules)` takes an array of such functions and returns **one** function of a price. That function applies the rules from first to last, each on the result of the one before. With an empty array it returns the price unchanged.

The program makes the rules once. For each question it calls `chain` on a slice of them, possibly with a counting function of its own added at the end, and prints the price and the count.
