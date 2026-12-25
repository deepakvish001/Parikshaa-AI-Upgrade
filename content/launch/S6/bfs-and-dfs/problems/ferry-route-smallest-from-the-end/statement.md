There are `n` islands and `m` two-way ferries. Old Ismail, the lighthouse keeper, wants to go from island `1` to the lighthouse on island `n` with the **fewest rides**.

Many routes may need that fewest number. Ismail picks one by reading the routes **backwards, from the lighthouse**. All routes end with island `n`. He compares the island just before `n` and keeps the routes where it is smallest. Among those, he compares the island before that one, and so on until island `1`.

**Find the route he picks.** Print the islands from `1` to `n`. If island `n` cannot be reached, the answer is `-1`.

Write the function `bookRoute(n, u, v)` (in Python and C: `book_route`). Ferry `i` joins `u[i]` and `v[i]`.
