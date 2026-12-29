**Starting on screen `1`, find the most coins you can save.** If no Finish screen can be reached from screen `1`, print `-1`.

- There are `n` screens numbered from `1`. Screen `i` holds `coin[i]` coins.
- There are `m` one-way links: link `u v` lets you go from screen `u` to screen `v`.
- You may visit a screen and use a link as often as you like, but the coins of a screen are collected **only on the first visit**.
- Some screens have a **Finish** button. Coins are saved only if you press it, so your walk must **end on one of those screens**.
- You may walk through a Finish screen without pressing it.

Write the function `mostCoins(n, coin, finish, links)` (in Python and C: `most_coins`).
