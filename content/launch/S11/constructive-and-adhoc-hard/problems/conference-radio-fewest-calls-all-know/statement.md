Make every keeper know all `n` pieces of news with as few calls as possible, and list the calls in order.

- There are `n` lighthouses, numbered `1` to `n`. Each keeper starts with one piece of news nobody else knows.
- One **call** joins **at least 2 and at most `k`** keepers. Every member tells all they know so far, so afterwards all members know everything any of them knew.
- Calls happen one after another.

Any list with the smallest number of calls is accepted.

Write the function `radioCalls(n, k)` (in Python and C: `radio_calls`). **Return the calls; each call is the list of its members.** In C it writes the size of each call into `size` and all members, call after call, into `who`, and returns the number of calls.
