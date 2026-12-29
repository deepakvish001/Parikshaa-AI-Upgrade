Rozana passenger counts ko do tareekon se smooth karo aur naapo ki har line kitni shaant hai. $x_t$ din $t$ ki ginti, din 0 se.

- **Even line** $a_t$ aakhri `window` dinon ka mean hai, din $t$ samet; shuru ke dinon mein jitne din hain unka mean.
- **Fading line** $s_0 = x_0$ se shuru, phir

$$s_t = \alpha \cdot x_t + (1 - \alpha) \cdot s_{t-1}$$

$n$ din ki line $v$ ka **wobble** uske daily steps ke size ka mean hai (ek din ki line ka wobble 0):

$$\text{wobble}(v) = \frac{1}{n - 1} \sum_{t=1}^{n-1} |v_t - v_{t-1}|$$

**`calm_lines(count, window, alpha)` likho.** `count` poore numbers ka 1-D array hai. **Even line, fading line, even line ka wobble aur fading line ka wobble isi kram mein return karo**. Lines `count` jitni lambai ke 1-D float arrays hain. Input mat badalna.
