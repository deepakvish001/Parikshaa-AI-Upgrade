Tell for each kind of complaint whether its test result is settled already, and if not, how many more labels could settle it.

A food delivery tests a new complaint sorter. "Unsafe food: 100 percent!" writes Dipankar, the product head. But that is three out of three. Such complaints are rare, and each must be labelled by hand.

**Write `settle(kinds, need, floor)`.**

- `kinds` maps a kind to `[right, of]`: so far `of` complaints were labelled, and the new version had `right` of them right.
- `need`: every kind is judged on `need` labelled complaints. A kind that has more already is judged on those it has.
- `floor`: a kind passes if at the end **at least** `floor` percent are right, exactly and without rounding.

**Return a dict** from each kind to `[verdict, more]`. The verdict is:

- `"passes"` if the kind would pass even if all complaints still to be labelled came out wrong;
- `"fails"` if it would not pass even if all of them came out right;
- `"cannot say"` otherwise.

`more` is 0 for the first two. For `"cannot say"` it is the **smallest** number of further complaints after which the verdict could be settled. Take the luckiest case: either enough right ones or enough wrong ones in a row.
