**A site where patients book video visits with doctors serves three groups of people: decide regions, servers, CDN and where each group is sent, so that every group is served in time within the budget.** Write `plan(need)`. It returns a design, or `None` when no design holds every need.

Region `0` is north and `1` is south. A design has seven whole numbers:

- `home` (0 or 1): the region of the main database;
- `cdn` (0 or 1): 1 to rent a CDN;
- `north`, `south` (0 to 100): servers in each region;
- `group_1`, `group_2`, `group_3` (0 or 1): the region this whole group is sent to.

`need["groups"]` has a dict for each group: `visits` a second at the peak, `limit_ms`, and the time of one round trip in ms to the regions (`north`, `south`) and to the CDN (`edge`). **In a design `north` and `south` are servers; in a group they are round trips.**

**Load.** A visit makes `calls` requests to its group's region, and `files` more when there is no CDN. The `busy` of a region is its requests a second divided by (its servers × `server_rps`). A region without requests has `busy` 0, even with 0 servers. A region with requests and 0 servers is overloaded.

**Time of a visit** is the sum of:

- `file_trips` round trips: to the CDN if there is one, else to the group's region;
- `call_trips` round trips to the group's region;
- `work_ms / (1 - busy)`, with the `busy` of the group's region. At `busy` 1 or more, the group is not served and its need fails;
- when the group's region is not `home`: `home_trips * between_ms`, because a booking is written in the main database.

Nothing is rounded. **The needs:**

- `group_1`, `group_2`, `group_3`: the group's time is at most its `limit_ms`;
- `busy`: each region's `busy` is at most 70%;
- `cost`: at most `budget`. It is `server_price` for each server, `region_price` for each region that has servers or is `home`, and `cdn_price` if there is a CDN.

**Any design that holds is right.** You may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.server_rps`. Each of `need.groups` is a `Group`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- Java and C++: the `sent` of a `Design` holds `group_1`, `group_2` and `group_3`, in this order.
- JavaScript: `need` is an object. Return `{ home, cdn, north, south, group_1, group_2, group_3 }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
