Choose the step size and momentum (heavy ball) that converge fastest when stiffnesses lie between `flat` and `steep`.

**Write `set_knobs(flat, steep, shrink, stiff, start)`.** Direction $i$ has stiffness $h_i$, and its miss changes as

$$e_i^{(k+1)} = e_i^{(k)} - a\, h_i\, e_i^{(k)} + b\,(e_i^{(k)} - e_i^{(k-1)})$$

with $a > 0$, $0 \le b < 1$; in the first step the $b$ part is 0. For fixed knobs and one $h$, the miss shrinks by about $g(a, b, h)$ per step: the limit of $|e^{(k)}|^{1/k}$ for the worst start. **The best knobs make the largest $g$ over $h$ from `flat` to `steep` smallest**; call that value $r$.

**Return four values:**

1. the best $a$ and best $b$;
2. the **promise**: smallest whole $k \ge 1$ with $r^k \cdot \text{shrink} \le 1.000001$;
3. the **real count**: run these knobs from misses `start` with stiffnesses `stiff`; the first $k \ge 1$ with $\|e^{(k)}\| \cdot \text{shrink} \le 1.000001 \cdot \|e^{(0)}\|$ ($\|e\|$ is the root of the sum of squares).

There is exactly one best pair. Work it out exactly, don't round: knobs off by 0.0000001 can change the counts. Do not change the inputs.
