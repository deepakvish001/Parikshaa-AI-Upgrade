Passengers wait on a platform in one line, each with a ticket number. The guard boards them in turns until the line is empty:

- first up to `a` passengers from the **front** of the line, one by one;
- then up to `b` passengers from the **back** of the line, one by one (so the very last one boards first);
- then `a` from the front again, and so on.

If the line runs out in the middle of a turn, boarding is over.

**Write the method `rearrange(line, a, b)`.** It must change the `LinkedList` given to it so that it holds the tickets in boarding order. The program around it is written for you and prints the list.
