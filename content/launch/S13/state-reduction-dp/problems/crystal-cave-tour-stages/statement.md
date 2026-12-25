A straight cave path is `n` metres long, and its walls show up to 12 kinds of crystals, numbered `0` to `11`. The number `crystal[i]` tells which kinds are seen at metre `i`: it is the sum of `2^c` over all kinds `c` seen there. So `crystal[i] = 5` means kinds `0` and `2`, and `crystal[i] = 0` means a bare wall.

A guide cuts the path into **stages**. Each stage is one or more metres in a row, and every metre belongs to exactly one stage. The **number of a stage** is the sum of `2^c` over all kinds `c` seen on at least one metre of the stage. The guide promises that the tour never gets poorer: **on the way in, the number of a stage must never be smaller than the number of the stage before it.** Equal numbers are fine.

At the end of every stage the visitors drink tea. If a stage ends at metre `i`, the tea stall there earns `sale[i]`. The last stage ends at metre `n`. **Find the largest total that the tea stalls can earn.** One single stage is always allowed, so a tour always exists.

Write the function `bestTour(n, crystal, sale)` (in Python and C: `best_tour`) that returns this total.
