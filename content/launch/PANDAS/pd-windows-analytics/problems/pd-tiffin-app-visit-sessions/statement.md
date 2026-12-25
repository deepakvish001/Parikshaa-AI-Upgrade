A tiffin app records what its users do. A row says that user `user`, at minute `minute`, did `action`, which is `view`, `cart` or `pay`. The rows are **not sorted by time**. Events of one user in the **same minute** happened in the order of their rows.

The events of one user, in time order, are cut into **visits**. A new visit starts at the user's first event, and also

- when **more than** `gap` minutes passed since the user's previous event (exactly `gap` minutes stays in the same visit), and
- at the event right after a `pay`, however soon it comes.

The **length** of a visit is the minute of its last event minus the minute of its first one. A visit is **paid** if it has a `pay`.

**Write `visit_summary(df, gap)`.** `df` has the columns `user`, `minute`, `action`. Return a DataFrame with one row per user, **users in alphabetical order**, with the columns `user`, `visits` (number of visits), `paid` (number of paid visits) and `longest` (the largest length of a visit).
