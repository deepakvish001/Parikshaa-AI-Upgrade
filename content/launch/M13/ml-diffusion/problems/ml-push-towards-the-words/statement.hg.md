Diffusion model ke noise guesses ko classifier-free guidance, negative prompt aur std rescaling ke saath jodo.

**`push_to_words(words, empty, avoid, mode, strength, mix)` likho.** `words` (chahiye wale shabd), `empty` (bina shabd) aur `avoid` (jo shabd **nahi** dikhne chahiye) ka shape `(N, C, P)` hai: prints, colour channels, pixels. `mode` (integers) aur `strength` (floats) ka shape `(N,)` hai.

Har print ka `mode`:

- `0`: koi shabd nahi diye. Result `empty` ki row jaisi ki taisi, aur kuch lagu nahi.
- `1`: `empty` se shuru.
- `2`: `avoid` se shuru.

Modes 1 aur 2 mein, $s$ shuruaati jawab, $c$ `words` ki row aur $w$ is print ki `strength` ho to:

$$g = s + w \cdot (c - s)$$

Phir $g$ ke spread ko $c$ ke spread ki taraf aadha-adhura wapas lao, share $\phi$ se (`mix`, sabke liye ek number):

$$\text{result} = \phi \cdot g \cdot \frac{\text{std}(c)}{\text{std}(g)} + (1 - \phi) \cdot g$$

$\text{std}$ ek print ke **saare** `C * P` numbers par hai (`ddof = 0`). $\text{std}(g) < 0.00000001$ ho to result $g$ hai.

**Float array `(N, C, P)` return karo.** Inputs ko mat badalna.
