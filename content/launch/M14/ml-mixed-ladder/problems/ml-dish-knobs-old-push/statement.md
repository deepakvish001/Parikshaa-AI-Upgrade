A motor turns a rooftop dish towards a satellite. The dish is off in `d` separate directions at once. Direction $i$ has a **stiffness** $h_i$, and its miss $e_i$ changes in every step like this:

$$e_i^{(k+1)} = e_i^{(k)} - a\, h_i\, e_i^{(k)} + b\,(e_i^{(k)} - e_i^{(k-1)})$$

Knob $a > 0$ says how hard the motor corrects, and knob $b$ with $0 \le b < 1$ says how much of the last move is repeated. In the first step nothing was moved before, so the part with $b$ is 0.

When the knobs are set we know only that every stiffness lies from `flat` to `steep`. For fixed knobs and one stiffness $h$, the miss shrinks after many steps by about the same factor each step; call it $g(a, b, h)$, the limit of $|e^{(k)}|^{1/k}$ for the worst start. **The best knobs make the largest $g$ over all $h$ from `flat` to `steep` as small as possible.** Call that smallest value $r$.

**Write `set_knobs(flat, steep, shrink, stiff, start)`** and return four values:

1. the best $a$ and the best $b$;
2. the **promise**: the smallest whole $k \ge 1$ with $r^k \cdot \text{shrink} \le 1.000001$;
3. the **real count**: run the steps with these knobs from the misses `start`, with the stiffnesses `stiff`, and return the first $k \ge 1$ at which $\|e^{(k)}\| \cdot \text{shrink} \le 1.000001 \cdot \|e^{(0)}\|$. Here $\|e\|$ is the square root of the sum of squares.

There is exactly one best pair. Work it out exactly and do not round it: knobs that are off by 0.0000001 can already change the counts. Do not change the inputs. The program around your function reads the cases and prints the results.
