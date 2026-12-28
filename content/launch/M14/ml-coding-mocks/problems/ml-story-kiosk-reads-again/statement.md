**Interviewer:** "No training today, only sums. A kiosk on a railway platform writes stories, one word at a time. It gets `p` words to begin with and writes `T` more. Tell me what that costs, once with a memory and once without."

The model has `L` equal layers. A word is a row of `d` numbers. There are `h` heads; `g` of them have keys and values of their own, and the other heads borrow these. A head is `d / h` wide, so the keys of one word hold $s = g \cdot d / h$ numbers, and its values also hold $s$. We count multiplications only, in four parts:

- `tables`: in every layer, each word read goes through tables of sizes $d \times d$, $d \times s$, $d \times s$ and $d \times d$. A table costs its two sizes multiplied.
- `looks`: in every layer, a word read that can see $c$ words costs $2 \cdot d \cdot c$. A word sees itself and all words before it.
- `wide`: in every layer, each word read goes through tables of sizes $d \times f$ and $f \times d$.
- `guess`: once for each word **written**, not in every layer, $d \cdot v$ to give a score to all $v$ words of the word list.

**Without memory**, before each new word the kiosk reads the whole text so far again: the `p` first words and all words written up to then. **With memory**, it keeps the keys and values of every word read, in every layer, so each word is read only once. In both ways the last written word is never read.

**Write `kiosk_bill(L, d, h, g, f, v, size, p, T)`.** Return five things: all multiplications with memory, all multiplications without memory, the bytes of the memory at the end (each kept number takes `size` bytes), the name of the largest part with memory, and the name of the largest part without. If parts are equal, take the one that comes first in the list above.

"The answers must be exact whole numbers, and some are far above $10^{20}$. A 64-bit whole number, as NumPy uses it, ends near $9 \cdot 10^{18}$ and then goes wrong without a warning. A plain Python `int` has no such end."
