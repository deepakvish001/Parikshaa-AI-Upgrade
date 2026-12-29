Bind `n` books in the order that takes the smallest total time.

- Books are bound one at a time. Book `i` takes `take[i]` minutes from scratch.
- Binding a book makes a template, and every template is kept.
- When starting book `i`, you may use **one** template of any book bound earlier.
- Using the template of book `j` saves `save[j][i]` minutes on book `i`.
- The order is free.

**Return the smallest total time to bind all books.**

Write the function `fastestBinding(n, take, save)` (in Python and C: `fastest_binding`).
