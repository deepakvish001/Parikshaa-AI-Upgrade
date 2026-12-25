At the end of a cricket league, the announcer reads every prize amount in English words. The screen needs those words.

The words are built like this. Split the number into groups of three digits from the right: units, `Thousand`, `Million`, `Billion`. Say each group that is not zero as a number below 1000, followed by the name of its group. A group that is `000` is not said at all.

Inside a group use `Hundred` after the hundreds digit; numbers from 1 to 19 have their own words (`Eleven`, `Nineteen`); larger ones are a tens word (`Twenty`, `Forty`, `Ninety`) and then the unit word. Use no `and`, no hyphens and no commas. Every word starts with a capital letter and words are separated by one space. The number 0 is `Zero`.

For example, `1000015` is `One Million Fifteen`.

**Return the words for each amount.** Write the function `numberInWords(x)` (in Python and C: `number_in_words`).
