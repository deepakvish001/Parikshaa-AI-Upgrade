Combine a diffusion model's noise guesses with classifier-free guidance, negative prompts and std rescaling.

**Write `push_to_words(words, empty, avoid, mode, strength, mix)`.** `words` (wanted words), `empty` (no words) and `avoid` (words that must **not** show) have shape `(N, C, P)`: prints, colour channels, pixels. `mode` (integers) and `strength` (floats) have shape `(N,)`.

Each print's `mode`:

- `0`: no words given. The result is the row of `empty` exactly, nothing else applies.
- `1`: start from `empty`.
- `2`: start from `avoid`.

In modes 1 and 2, with $s$ the starting answer, $c$ the row of `words` and $w$ this print's `strength`:

$$g = s + w \cdot (c - s)$$

Then bring the spread of $g$ partly back to that of $c$, by the share $\phi$ (`mix`, one number for all):

$$\text{result} = \phi \cdot g \cdot \frac{\text{std}(c)}{\text{std}(g)} + (1 - \phi) \cdot g$$

$\text{std}$ is over **all** `C * P` numbers of one print (`ddof = 0`). If $\text{std}(g) < 0.00000001$, the result is $g$.

**Return a float array `(N, C, P)`.** Do not change the inputs.
