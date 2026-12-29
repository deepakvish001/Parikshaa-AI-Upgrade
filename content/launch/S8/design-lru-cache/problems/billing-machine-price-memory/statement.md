Design a cache limited by total size that removes the least recently used items.

The memory holds `space` units in total, and every item takes its own number of units.

- `save(item, price, size)`: store this item with its price and size. If it is already stored, its old price and size are replaced. The item counts as used now. Then, **while the total size is more than `space`**, remove the item that has gone unused for the longest time. Return how many items were removed.
- `lookUp(item)`: return the price of the item, or `-1` if it is not stored. A successful lookUp counts as a use.

The size of one item is never more than `space`, so the item just saved is never removed.

**Write the class `PriceMemory`** with the constructor `PriceMemory(space)` and these two methods, each in O(1) time on average over all operations. In Python and C the names are `save` and `look_up` (C: `memory_new`, `memory_save`, `memory_look_up`).
