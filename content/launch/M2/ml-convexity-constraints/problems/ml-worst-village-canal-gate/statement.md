A keeper sets a canal gate to a number $x$ (0 is the usual setting, below 0 is more closed). Village $k$ then has the trouble $a_k x + b_k$: some villages suffer when the gate opens, others when it closes. The keeper looks only at the village that suffers most:

$$f(x) = \max_k \, (a_k x + b_k)$$

Away from its corners, $f$ has one slope: the $a_k$ of the village on top. At a corner several villages are on top together, and $f$ has no single slope. There we use a whole **range of slopes**: every slope $g$ for which the straight line through the point $(x, f(x))$ stays on or below $f$ **everywhere**. Each such $g$ is called a **subgradient**. Where $f$ has one slope, the range is just that number.

**Write `gate_report(a, b, x)`.** `a` and `b` are float arrays of length `m`, one entry a village. `x` is a float array of length `q`, the settings to check. Return four arrays of length `q`:

1. the worst trouble $f(x)$;
2. the smallest slope of the range at $x$;
3. the largest slope of the range at $x$;
4. `True` if no other setting, from minus infinity to infinity, has a worst trouble below $f(x)$, else `False`.

All inputs have at most 2 decimals, so two different troubles at the same setting differ by at least `0.0001`. A smaller difference on the computer is only rounding: treat troubles that are less than `0.000001` apart as **equal**. Do not change the inputs. The program around your function reads the cases and prints the results.
