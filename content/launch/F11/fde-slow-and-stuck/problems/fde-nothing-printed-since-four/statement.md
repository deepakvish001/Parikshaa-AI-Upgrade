A card printer's orders reach the printing press as **records** in one queue: first the design of an order, then its words, then its addresses. Our program sends them in batches, because each call to the press takes a second, however many records it brings.

**What the customer saw.** "Since four o'clock nothing has been printed. The lamp says `sending`, the press is well, and 900 records are waiting." One family has pasted a picture into the address field. The press refuses the whole batch and does not say which record is to blame, and our program sends the same batch again and again.

**`empty_queue(queue, press, size)` should** bring all good records to the press, in the order of the queue.

- `queue` is a list of records, each with `no` and `order`. `press.take(records)` is one call with 1 to `size` records. It returns
  - `"ok"`: all of them are printed;
  - `"bad"`: at least one of them can never be printed, and **none** was;
  - `"busy"`: none was printed, and this says **nothing** about the records. Make the same call again; it is never busy for long.
- A record that the press cannot print is **set aside**. All later records of the **same order** build on it, so they are **held**: never send them. Records of the order that stand before the bad one are printed as usual, and all other orders go on.
- Return a dict with two lists of `no`, in any order: `aside`, the records refused by the press, and `held`, those that were not sent because of them.
- **Limit:** without counting `busy` calls, make at most `n / size` calls, rounded up, for `n` records in the queue, and `2 * log2(size)` more for each record set aside. `size` is a power of two: with 64 that is 12 calls more for a bad record, and not 64.

The program runs, but it hangs. **Repair `empty_queue`.** The program around it plays the press. When a rule or the limit is broken, it prints `stopped` and the reason.
