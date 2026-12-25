The desk of a railway yard gets questions as lines of JSON and replies in JSON. **Write the function `answer(query)`**. The key `op` says what is asked; the reply repeats `op` and adds:

- `yard`: `tiles` square tiles are laid as the biggest full square. Give `side` and the tiles `left`.
- `stack`: `bags` mail bags are stacked with 1 in the top row, 2 in the next, and so on. Give the number of full `rows` and the bags `left`.
- `floor`: a `length` by `width` floor is covered with equal square tiles, as large as possible. Give the tile `side` and the number of `tiles`.
- `team`: from `guards` and `porters` a team of `size` people is picked, every team equally likely. Give `chance`, the probability that it has **at least** `need` guards, as `p/q` in lowest terms (`0/1` and `1/1` included). If there are fewer people than `size`, `chance` is `null`.

The reply has its keys in sorted order and no spaces.
