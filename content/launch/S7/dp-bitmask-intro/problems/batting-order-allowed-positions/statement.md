Coach Rao has `n` players and `n` batting positions, numbered `1` to `n`. Every player gets exactly one position, and every position exactly one player. Each player has told the coach at which positions he is willing to bat.

**Count the batting orders in which every player bats at a position he is willing to take.** Two orders are different if some player has a different position. Print the count modulo `1000000007`.

Write the function `countOrders(n, can)` (in Python and C: `count_orders`). `can[i][j]` is the character `1` if player `i` is willing to bat at position `j`.
