**Choose the cheapest server contracts for a board that shows crop prices to farmers.** Write `mix(need)`. It returns `{"full": f, "market": m}`, or `None` when no design holds every need.

`need` is a dict. Its `kinds` lists the kinds of day in the season, as `[days, wanted]`: so many days are of this kind, and `wanted` has 24 numbers, the servers the board needs in each hour of such a day. One kind may be the ordinary days, another the few busy **harvest days**.

There are 3 ways to have a server:

- **Full contract**, `full` of them: runs in all 24 hours of every day.
- **Market contract**, `market` of them: runs every day in the market hours `h` with `open <= h < close`, and in no other hour.
- **By the hour**: whatever is still missing in an hour is rented by itself, just for that hour.

The simulator goes through every hour of each kind of day:

1. `running` is `full`, plus `market` if it is a market hour.
2. `extra` is `wanted - running`, or 0 if that is negative.

Then it makes the bill of the season. `D` is the number of all days together:

- `D * full * full_price + D * market * market_price`: both prices are for a day, and are paid whether the server is busy or not;
- plus `extra * hour_price` for every hour of every day.

A design holds when all three are true:

- `never_short`: in every hour of every kind of day, `extra` is at most `spare`, since the provider has no more servers free by the hour;
- `deposit`: `full * full_deposit + market * market_deposit` is at most `cash`;
- `cost`: the bill of the season is at most `budget`.

Ranges: `full` and `market` 0 to 300, whole numbers. That makes 90,601 mixes, too many to play the season for each. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.hour_price`. Each of `need.kinds` is a `Kind` with `days` and `wanted`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object, and `need.kinds` has rows `[days, wanted]`. Return `{ full, market }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
