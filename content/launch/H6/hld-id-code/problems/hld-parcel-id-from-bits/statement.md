**Write a class `ParcelIds` with which every scanning machine of a courier stamps parcels with ids of its own, without asking anybody.**

The program makes one `ParcelIds(epoch, machine_bits, seq_bits, machine)` for each machine. All times are whole milliseconds. An id is one whole number made of three parts, from the highest bits to the lowest:

1. the **time part**: the time minus `epoch`;
2. the **machine number**, in `machine_bits` bits;
3. the **sequence number**, in `seq_bits` bits.

Write three methods:

- `make(now)` returns the id of a new parcel. The sequence number is 0 for this machine's first parcel in a millisecond, 1 for its second in the same millisecond, and so on. In a new millisecond it starts at 0 again.
- `read(id)` returns the tuple `(time, machine, seq)` of any id, also one made by another machine. `time` is the full time, with `epoch` added back.
- `first(time)` returns the smallest id that **any** machine could make at `time`. The office uses it to find all parcels since that time.

`now` never goes back, and a machine never makes more ids in a millisecond than its sequence bits can count.

**In Java, C++ and JavaScript.**

- Java and C++: ids and times are `long` (`long long`). `read` returns `Parts`, with `time`, `machine` and `seq` in this order.
- JavaScript: ids pass 2^53, so **every** number here is a `BigInt` (`5n`): what the constructor and the methods get, and what they return. `read` returns the array `[time, machine, seq]`.
- `machine_bits` and `seq_bits` are `machineBits` and `seqBits`.
