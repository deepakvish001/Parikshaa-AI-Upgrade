A post office has `k` bags. The parcels of each bag are tied into a **chain** (a linked list), sorted by PIN code from small to large. Some chains may be empty.

Every parcel is a node with two fields: `pin` and `next` (the following parcel). You get the first node of each chain.

**Join all chains into one chain sorted by PIN code, by changing the `next` links only, and return its first node.** Do not create new nodes for parcels.

Write the function `mergeBags(heads)` (in Python and C: `merge_bags`). Return `None`, `nullptr`, `null` or `NULL` if there is no parcel.
