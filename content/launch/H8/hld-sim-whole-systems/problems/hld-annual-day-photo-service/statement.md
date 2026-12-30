**Design a photo service for school annual days: how many resizers, how many sizes of each photo, and how many days in the hot store and on the CDN.** Write `plan(need)`. It returns `{"resizers": r, "sizes": k, "hot_days": h, "cdn_days": c}`, or `None` when no design holds every need.

**Queue.** `uploads` has the photos of each hour. Hour by hour: the hour's photos join the queue, each as `k` copies to make; then all resizers together make up to `r * copies_hour` copies. The rest waits for the next hour.

**Sizes.** `table[k - 1]` is `[store_kb, view_kb]`: with `k` sizes, one photo takes `store_kb` in the store and one view sends `view_kb`. More sizes fit more phones, so a view gets smaller.

**Views.** `views[d]` is the number of views on day `d`, in **thousands**; days count from 0 and there are `D` of them. On days `d < c` the CDN answers `cdn_percent` % of the views. All other views go to the store: to the hot store on days `d < h`, to the cold store on later days.

**Price**, in paise, is the sum of:

- `r * resizer_price`;
- GB of all photos × (`h * hot_price + (D - h) * cold_price`), as every photo is kept for all `D` days;
- GB sent by the CDN × `cdn_price`;
- GB sent by the cold store × `fetch_price`.

1 GB is 1,000,000 KB. Nothing is rounded. If `h` or `c` is above `D`, it counts as `D`.

A design holds when all four are true:

- `queue`: after every hour, at most `wait_hours * r * copies_hour` copies wait;
- `origin`: on every day the store, hot or cold, sends at most `origin_gb` GB;
- `fast`: over all days together, at least `fast_percent` % of the views are answered by the CDN or the hot store (with no views at all this holds);
- `cost`: the price is at most `budget`.

Ranges: `resizers` 1 to 300, `sizes` 1 to 4, `hot_days` and `cdn_days` 0 to 14, whole numbers. **Any design that holds is right.** You may call `simulate(need, design)` and `report(need, design)`, which stand below your function.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.copies_hour`. `uploads` and `views` hold numbers, and `table` has rows of two numbers. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ resizers, sizes, hot_days, cdn_days }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`, and in a `Design` `hot_days` is `hotDays` and `cdn_days` is `cdnDays`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
