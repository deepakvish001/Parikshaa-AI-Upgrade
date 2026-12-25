The school mess gives a token with every meal. A student may write a star rating from 1 to 5 on it, or leave it blank. The mess in-charge wants to know, for every counter, how many tokens came back, how many of them were rated and what the rated ones say.

**Write the function `rating_sheet(tokens)`.** `tokens` is a DataFrame with the columns `counter` (text) and `stars` (floating point; a blank token is a missing value). Return a DataFrame with the columns `counter`, `served`, `rated`, `average`:

- `served`: all tokens of the counter, blank ones too;
- `rated`: the tokens that have stars;
- `average`: the mean stars of the rated tokens; blank tokens are left out. If none is rated, it stays missing.

Rows are in alphabetical order of `counter`. The program prints `average` with two decimals, or `NaN` when it is missing.
