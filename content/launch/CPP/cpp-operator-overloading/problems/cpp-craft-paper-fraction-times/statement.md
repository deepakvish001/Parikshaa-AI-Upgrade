In a school craft class the sizes are written as fractions of a chart paper. The type `Fraction` is already written: it has `long long num, den`, and `Fraction(n, d)` stores `n / d` in lowest terms, with the sign on top. A size may be negative, which means paper to be given back.

**Write three functions `operator*`** so that all of these work and give a `Fraction`: `x * y` for two fractions, `x * k` and `k * x` for a fraction `x` and an `int` `k`. The answer is in lowest terms.

The program around them is written for you. For every line it prints `x * y`, `x * k`, `k * x` and `k * x * y`.
