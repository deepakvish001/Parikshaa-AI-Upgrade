A parcel belt at a railway parcel office has room for only `cap` parcels. Loaders put parcels on it and porters take them off, all in their own threads. In the evening the belt is **closed**.

**Write the class `ParcelBelt`.**
- `ParcelBelt(int cap)` makes an empty belt.
- `bool push(int x)` waits while the belt is full, then adds `x` at the end and returns `true`. If the belt is closed, also while it is waiting, it adds nothing and returns `false`.
- `bool pop(int& x)` waits while the belt is empty and open, then removes the oldest parcel into `x` and returns `true`. It returns `false` only when the belt is **closed and empty**.
- `void close()` closes the belt and wakes everyone who is waiting.

For each day the program prints four lines of checks: a normal day, a full belt that is closed with no porters, and porters waiting on an empty belt that is closed. If anyone sleeps for ever, it prints `STUCK`.
