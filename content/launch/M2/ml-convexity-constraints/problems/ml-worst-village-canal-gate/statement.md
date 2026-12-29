For each setting `x`, report the value, the range of subgradients and whether `x` minimises the function.

A gate is set to $x$ (0 is the usual setting). Village $k$ has trouble $a_k x + b_k$, and we care about the worst:

$$f(x) = \max_k \, (a_k x + b_k)$$

Away from corners $f$ has one slope, the $a_k$ of the line on top. At a corner there is a **range**: every slope $g$ for which the line through $(x, f(x))$ stays on or below $f$ **everywhere**. Each such $g$ is a **subgradient**.

**Write `gate_report(a, b, x)`.** `a`, `b` are float arrays of length `m`, one per village. `x` is a float array of length `q`.

**Return four arrays of length `q`:**

1. $f(x)$;
2. the smallest slope of the range at $x$;
3. the largest slope of the range at $x$;
4. `True` if no setting from minus infinity to infinity has a smaller worst trouble, else `False`.

All inputs have at most 2 decimals, so two different troubles at one setting differ by at least `0.0001`. Treat troubles less than `0.000001` apart as **equal** (rounding). Do not change the inputs. The surrounding program reads the cases and prints the results.
