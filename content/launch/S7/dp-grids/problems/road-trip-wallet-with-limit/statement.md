Find the least money you must start with to cross a grid without ever going below 0.

The map has `n` rows and `m` columns of towns. You go from the top-left town to the bottom-right town, moving only **right** or **down**. Each town changes your money by a number: positive means you **earn** there, negative means you **pay**.

- The wallet holds at most `cap` rupees. Money above `cap` is **lost at once**.
- Your money must **never fall below 0** after any town, including the first.

**Return the smallest starting money**, between `0` and `cap`, for which some path works. If even a full wallet is not enough, return `-1`.

Write the function `startMoney(change, cap)` (in Python and C: `start_money`) that returns it.
