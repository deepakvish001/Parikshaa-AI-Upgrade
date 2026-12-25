The gate log of a bus depot is one string of marks. A `(` means a bus went out. When it comes back, the driver and the conductor sign one after the other, so its return is written as `))`: **two `)` marks side by side**.

The log is correct when every `(` has its own `))` later in the string, every `))` belongs to one `(` before it, and trips nest like brackets. Some marks were forgotten. You may insert `(` or `)` at any places. You may not remove or move a mark.

**Find the fewest marks to insert so that the log becomes correct.**

Write the function `fewestMarks(log)` (in Python and C: `fewest_marks`) that returns this number.
