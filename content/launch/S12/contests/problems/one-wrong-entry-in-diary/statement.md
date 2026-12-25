On a jungle safari, the ranger's sound recorder caught `n` animal calls in order. Each call has an animal code. A scout also wrote a diary of `m` codes, in the order he says he heard them.

The ranger trusts a diary only if its entries appear in the recording **in the same order**, with any number of other calls between them. He knows that **exactly one** entry of this diary must be struck out before he reads it.

**Count the entries that can be struck out so that the remaining diary can be trusted.** Entries are counted by position: equal codes at two positions are two different choices. An empty diary can always be trusted.

Write the function `strikeChoices(diary, record)` (in Python and C: `strike_choices`) that returns this count.
