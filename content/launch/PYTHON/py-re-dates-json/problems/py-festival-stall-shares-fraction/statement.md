A festival committee promises each stall a share of the collection, written as `a/b`, such as `3/8`. The shares need not be in lowest terms, and together they may be more than the whole.

**Write the function `settle(shares)`** that returns four values separated by single spaces:

1. the sum of the shares, as `p/q` in lowest terms;
2. what is left of the whole, `1` minus that sum, as `p/q` in lowest terms (the minus sign goes before `p`);
3. the smallest positive collection, in rupees, for which every stall gets a whole number of rupees;
4. with that collection, the biggest note value (a whole number) that pays every stall exactly.

Always write the `/q`, also when `q` is `1`: zero is `0/1` and the whole is `1/1`. If every share is zero, the biggest value in part 4 is `0`.
