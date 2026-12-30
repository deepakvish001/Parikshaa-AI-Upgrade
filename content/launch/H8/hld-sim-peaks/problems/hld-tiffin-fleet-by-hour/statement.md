**Plan how many servers a tiffin ordering app rents in each hour of the day.** Write `plan(need)`. It returns a list of 24 whole numbers, or `None` when no plan holds every need.

We call your list `fleet`: `fleet[h]` is the number of servers rented in hour `h`, from 0 to 23. **Every day is the same**, so the hour before hour 0 is hour 23.

`need` is a dict:

- `orders`: 24 numbers, the requests a second in each hour;
- `server_rps`: the requests a second that one server can take;
- `delay`: a new server is paid from its first hour, but loads menus for `delay` hours before it takes requests;
- `most_new`, `most`, `price`, `budget`: see below.

The simulator works like this for each hour `h`:

1. **Ready servers.** `ready[h]` is the smallest fleet among hour `h` and the `delay` hours before it. These hours go back past midnight: with `delay` 2, `ready[0]` is the smallest of `fleet[22]`, `fleet[23]` and `fleet[0]`.
2. **Load.** The ready servers share `orders[h]` equally.
3. **Bill.** All `fleet[h]` servers are paid: `fleet[h] * price`.

A plan holds when all four are true:

- `load`: in every hour, `orders[h]` is at most 70% of `ready[h] * server_rps`;
- `starts`: in every hour, `fleet[h] - fleet[h - 1]` is at most `most_new`, also from hour 23 to hour 0. Any number may be given back in an hour;
- `most`: no hour has more than `most` servers;
- `cost`: the bill of the 24 hours is at most `budget`.

Each number of the list is from 1 to 500. **Any plan that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`, where `design` is `fleet`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.server_rps`. Return a `long[]` (Java) or a `vector<long long>` (C++) of 24 numbers, or `null` (Java) or `nullopt` (C++) when no plan holds.
- JavaScript: `need` is an object. Return an array of 24 numbers or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
