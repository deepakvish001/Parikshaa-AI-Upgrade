There are `m` kinds of hook points, numbered `0` to `m - 1`. An attachment is a number `x`: bit `j` is `1` when it **needs** hook point `j`. A tractor is a number `y` of the points it **has**. An attachment **fits** when the tractor has every point it needs.

The shed starts empty. Process `q` events in order:

- `+ x`: an attachment needing `x` is added. The shed may hold many equal ones.
- `- x`: **one** attachment needing `x` is taken away. There is at least one.
- `? y`: **count the attachments now in the shed that fit tractor `y`.**

Write the function `shedQueries(m, events)` (in Python and C: `shed_queries`) that returns the answers of the `?` events in order.
