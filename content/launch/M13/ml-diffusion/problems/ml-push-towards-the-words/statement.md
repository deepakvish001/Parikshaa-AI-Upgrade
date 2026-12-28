A studio's model draws block prints from a line of words. At every step it guesses the noise in the picture. To make it listen better, the studio asks it more than once: with the wanted words (`words`), with no words at all (`empty`), and with words that must **not** show in the print (`avoid`). All three answers have the shape `(N, C, P)`: `N` prints, `C` colour channels, `P` pixels a channel.

Each print has its own `mode`, which names the answer to start from:

- `0`: the customer gave no words. The result is the row of `empty` exactly as it is, and nothing below applies.
- `1`: start from `empty`.
- `2`: start from `avoid`.

In modes 1 and 2, with $s$ the starting answer, $c$ the row of `words` and $w$ this print's own `strength`:

$$g = s + w \cdot (c - s)$$

A strong push makes the numbers too large and the colours harsh. So bring the spread of $g$ back to the spread of $c$, but only partly, by the share $\phi$ (`mix`, one number for all prints):

$$\text{result} = \phi \cdot g \cdot \frac{\text{std}(c)}{\text{std}(g)} + (1 - \phi) \cdot g$$

$\text{std}$ is the standard deviation over **all** `C * P` numbers of one print, divided by the count (`ddof = 0`). If $\text{std}(g) < 0.00000001$, the result is $g$.

**Write `push_to_words(words, empty, avoid, mode, strength, mix)`.** `mode` (integers) and `strength` (floats) have shape `(N,)`. Return a float array of shape `(N, C, P)`. Do not change the inputs.
