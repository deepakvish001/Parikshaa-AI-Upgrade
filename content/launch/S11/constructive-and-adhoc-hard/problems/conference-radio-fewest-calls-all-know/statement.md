There are `n` lighthouses, numbered `1` to `n`. Each keeper has seen one piece of weather news that nobody else knows.

The radio can join **at least 2 and at most `k`** keepers in one **call**. In a call, every member tells all the news they know so far, so at the end all members know everything that any of them knew.

Calls happen one after another. **Make every keeper know all `n` pieces of news with as few calls as possible, and list the calls in order.**

Any list with the smallest number of calls is accepted.

Write the function `radioCalls(n, k)` (in Python and C: `radio_calls`) that returns the calls. Each call is the list of its members. In C it writes the size of each call into `size` and all members, call after call, into `who`, and returns the number of calls.
