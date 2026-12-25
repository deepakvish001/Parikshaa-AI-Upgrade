Farida binds `n` different books, one at a time. Book `i` takes `take[i]` minutes from scratch. While binding a book she makes a cardboard template, and keeps every template. When she starts book `i`, she may use **one** template of any book bound earlier, not only the last one. Using the template of book `j` saves `save[j][i]` minutes on book `i`.

**The order is up to her. Find the smallest total time to bind all the books.**

Write the function `fastestBinding(n, take, save)` (in Python and C: `fastest_binding`).
