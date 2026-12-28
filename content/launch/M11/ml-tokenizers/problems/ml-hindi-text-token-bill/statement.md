A **token** is one piece of text as a language model reads it, and the model's owner is paid per token. A tokenizer that learned mostly from English cuts Hindi into many more pieces, so the same notice costs more in one script than in another.

A letter sorting office has the same `m` notices written in `k` scripts. For each script it wants three numbers:

1. **Tokens per letter**: all tokens of the script divided by all letters of the script. The wrapper below does not count here.
2. **The bill in rupees**. The whole set of `m` notices is sent `sends` times. Every notice that is sent also carries a wrapper of `extra` tokens, which is paid for too. The price is `price` rupees for one million tokens.
3. **Times the first script**: this script's bill divided by the bill of script 0.

With $T_{ij}$ the tokens of notice $j$ in script $i$, the bill is

$$\text{bill}_i = \frac{\text{sends} \cdot \text{price} \cdot \sum_{j} (T_{ij} + \text{extra})}{1000000}$$

**Write `script_bill(letters, tokens, extra, sends, price)`.** `letters` and `tokens` are `int64` arrays of shape `(k, m)`: one row per script, one column per notice. `extra` and `sends` are whole numbers and `price` is a float. Return a float array of shape `(k, 3)` with the three numbers in the order above. A notice may be empty in some script (0 letters, 0 tokens), but no script is empty as a whole. Do not change the inputs.

The program around your function reads the cases and prints the results.
