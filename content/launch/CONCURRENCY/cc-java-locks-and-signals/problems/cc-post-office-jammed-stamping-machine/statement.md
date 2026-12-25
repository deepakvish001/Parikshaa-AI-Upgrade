A post office has one machine that prints ticket numbers on parcels. The machine jams on a parcel heavier than `L`.

**Write the class `Counter`** with `Counter(ReentrantLock lock, Machine machine)`. Tickets start at `1`.

- `void send(int w)` locks `lock`, calls `machine.stamp(ticket, w)` with the next ticket, and unlocks. `stamp` throws an exception when the machine jams. The exception must reach the caller, the ticket stays unused, and the lock must be free again.
- `void sendBag(int[] w)` sends the parcels of one bag in order, **by calling `send`** for each. It holds the lock for the whole bag, so no other parcel gets a ticket in between. A jam stops the bag: the exception reaches the caller.

The program around the class is written for you. It uses a fair lock. Sometimes a rival parcel arrives from another thread while the first parcel of a request is inside the machine. The machine writes down each ticket and how many times the lock is held at that moment.
