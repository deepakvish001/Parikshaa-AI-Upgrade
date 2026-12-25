A post office sorts parcels into bags by the service code written on each parcel. Some codes were **renamed**, but old parcels still carry the old code. First give every old code its new name. Each code is renamed **at most once**: a new name is not renamed again, even if it is also listed as an old one.

Then the sorting list tells which bag a (new) code goes to. A code that is not in the list goes to no bag: it is **held**.

**Write the function `bag_counts(codes, renames, bag_of, bags)`.** `codes` is a Series of codes, `renames` is a dict from old code to new code, `bag_of` is a dict from code to bag name, and `bags` is the list of bag names. Return a list of whole numbers: the number of parcels in each bag, in the order of `bags` (`0` for an empty bag), and then the number of held parcels.

Codes must match as whole words: renaming `R` does not touch `RX`.
