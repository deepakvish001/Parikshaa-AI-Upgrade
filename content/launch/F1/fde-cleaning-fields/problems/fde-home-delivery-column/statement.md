Eleven neighbourhood medicine shops are joining one system. Each shop kept its patients in its own sheet, and every shop filled the column *home delivery* in its own way. If a cell is guessed wrongly, somebody waits at home for medicines that never come.

**Write `wants_delivery(cell)`.** It gets one cell and returns:

- `True` for `yes`, `y`, `true`, `1`, `haan` and `ha`;
- `False` for `no`, `n`, `false`, `0`, `nahi` and `nahin`;
- `None` for everything else, an empty cell too. The shop will be asked about these.

Capital or small letters do not matter, and neither do spaces at the two ends. A cell is not always text: some sheets hold the numbers `1` and `0`, some hold real `true` and `false`, and an empty cell can be `null` (in Python, `None`).
