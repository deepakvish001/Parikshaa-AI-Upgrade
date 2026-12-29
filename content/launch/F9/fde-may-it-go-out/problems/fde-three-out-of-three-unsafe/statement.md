A food delivery in Guwahati tests version 2 of its complaint sorter. "Unsafe food: 100 percent!" writes Dipankar, the product head. You look: three complaints, three right. Unsafe food is rare, and his people have to read and label each test complaint by hand. The agreement says that every kind is judged on `need` complaints. You want to tell Dipankar for each kind whether the result is **settled already**, and if not, how much labelling is still worth it.

**Write `settle(kinds, need, floor)`.** `kinds` maps a kind to `[right, of]`: so far `of` complaints were labelled and the new version had `right` of them right. A kind passes if at the end **at least** `floor` percent are right, exactly and without rounding. The end is reached at `need` complaints; a kind that has more already is judged on those it has.

For every kind return `[verdict, more]`:

- `"passes"` if it would pass even if all complaints still to be labelled came out wrong;
- `"fails"` if it would not pass even if all of them came out right;
- `"cannot say"` otherwise.

`more` is 0 for the first two. For `"cannot say"` it is the **smallest** number of further complaints after which the verdict could be settled, in the luckiest case for you: either enough right ones or enough wrong ones in a row.
