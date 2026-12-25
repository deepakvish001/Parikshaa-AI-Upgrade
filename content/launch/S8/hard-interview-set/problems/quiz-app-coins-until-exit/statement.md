A quiz app has `n` screens numbered from `1`. Screen `i` holds `coin[i]` coins. There are `m` one-way links: link `u v` lets you go from screen `u` to screen `v`.

You start on screen `1`. You may visit a screen and use a link as many times as you like, but the coins of a screen are collected **only on the first visit**. Some screens have a **Finish** button. Your coins are saved only if you press Finish, so your walk must **end on one of those screens**. You may walk through a Finish screen without pressing it.

**Find the most coins you can save.** If no Finish screen can be reached from screen `1`, print `-1`.

Write the function `mostCoins(n, coin, finish, links)` (in Python and C: `most_coins`).
