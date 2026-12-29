A text model reads `p` starting words and writes `T` more. Count its multiplications with and without a memory of keys and values.

**Write `kiosk_bill(L, d, h, g, f, v, size, p, T)`.** `L` equal layers; a word is `d` numbers; `h` heads, `g` of which have their own keys and values (others borrow). A head is `d / h` wide, so one word's keys hold $s = g \cdot d / h$ numbers, and its values also $s$. Count multiplications only:

- `tables`: in every layer, each word read goes through tables $d \times d$, $d \times s$, $d \times s$, $d \times d$; a table costs its two sizes multiplied.
- `looks`: in every layer, a word read that sees $c$ words costs $2 \cdot d \cdot c$. A word sees itself and all before it.
- `wide`: in every layer, each word read goes through tables $d \times f$ and $f \times d$.
- `guess`: once per word **written** (not per layer), $d \cdot v$ to score all $v$ words.

**Without memory**, before each new word the whole text so far (the `p` words and all written) is read again. **With memory**, keys and values of every read word are kept in every layer, so each is read once. Either way the last written word is never read.

**Return five things:** multiplications with memory; without; the bytes of memory at the end (`size` bytes per kept number); the name of the largest part with memory; and without. Ties: the first in the list above.

Answers are exact whole numbers, some far above $10^{20}$. NumPy's 64-bit integers end near $9 \cdot 10^{18}$ and go wrong silently; Python `int` has no limit.
