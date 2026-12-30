**Write a class `SlipIds` for a village dairy: it makes slip ids that sort by time and carry their shard, reads them back, and lists one shard's slips page by page.**

The slips are spread over `shards` shards, numbered from 0. A farmer's slips all go to shard `farmer % shards`. From the highest bits to the lowest, an id is: `time` in seconds, the shard in `shard_bits` bits, a sequence number in `seq_bits` bits.

The program makes one `SlipIds(shards, shard_bits, seq_bits)`.

- `make(time, farmer)` returns the id of a new slip. The sequence number is the count of ids made before with the **same time and the same shard**. If all `2^seq_bits` of these are used, return `None`; such a slip counts nowhere. Slips come in **any order of time**, since some centres send theirs hours late.
- `read(id)` returns the tuple `(time, shard, seq)` of any id.
- `page(store, shard, start, end, count, after)` returns the list of this shard's ids with a time from `start` to `end`, both included, smallest first, at most `count` of them. When `after` is not `None`, only ids larger than `after` belong to the list; `after` can be any number.

The program puts each id into its shard. In `page` you reach them only through `store.scan(shard, low, high, count)`: the shard's ids from `low` to `high`, both included, smallest first, at most `count`. It gives an empty list if `low > high`. **Fetch no row that you do not return**: the program prints how many rows the store gave.

**In Java, C++ and JavaScript.**

- Java and C++: ids and times are `long` (`long long`). `read` returns `Parts`, with `time`, `shard` and `seq` in this order.
- For `None`, both from `make` and as `after`, there is `null` in Java (type `Long`) and JavaScript, and `nullopt` in C++ (type `optional<long long>`).
- JavaScript: ids pass 2^53, so **every** number here is a `BigInt` (`5n`): what the constructor and the methods get, what they return, and what `store.scan` gets, `count` too. `read` returns the array `[time, shard, seq]`.
- `shard_bits` and `seq_bits` are `shardBits` and `seqBits`.
- Java and C++: `after` can be the largest `long`, so `after + 1` may not fit.
