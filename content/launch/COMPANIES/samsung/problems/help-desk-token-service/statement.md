A college help desk gives out tokens. Each token has a number `id`, belongs to a student `u` and has a priority `p`. Build the class `Desk` that runs these commands:

- `ADD id u p`: a new waiting token. Print `OK`, or `DUPLICATE` if a token `id` is waiting now.
- `CANCEL id`: remove the waiting token. Print `OK`, or `MISSING` if no token `id` is waiting.
- `BOOST id d`: add `d` (it may be negative or 0) to its priority. Print the new priority, or `MISSING`. A boosted token **joins the back** of its new priority.
- `SERVE`: remove the token with the highest priority; among equal priorities, the one that has stood longest at that priority. Print its `id`, or `EMPTY`.
- `LEAVE u`: student `u` goes home, so all of their waiting tokens are removed. Print how many were removed.

A token stands at its priority from its `ADD` or its latest `BOOST`. After a token is served or removed, its `id` may be added again.

**Print the answer of every command, one per line.** The starter reads the commands and calls your class.
