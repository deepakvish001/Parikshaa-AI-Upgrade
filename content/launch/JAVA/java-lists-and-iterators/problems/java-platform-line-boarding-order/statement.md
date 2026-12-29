Write `rearrange(line, a, b)`, which changes the given `LinkedList` of ticket numbers so that it holds them in boarding order.

Passengers board in turns until the line is empty:
- up to `a` passengers from the **front**, one by one;
- then up to `b` from the **back**, one by one (so the very last one boards first);
- then `a` from the front again, and so on.

If the line runs out in the middle of a turn, boarding is over. The program prints the list.
