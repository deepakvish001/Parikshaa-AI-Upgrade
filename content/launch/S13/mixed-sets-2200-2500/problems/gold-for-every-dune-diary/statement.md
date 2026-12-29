**Add up the gold of all possible diaries, modulo `1000000007`.** Dunes stand in an endless row. An explorer starts on dune `0` and each night walks one step east or west. After `n` nights she must be on dune `d`; a negative `d` is west of dune `0`.

A diary is the list of all dunes she stood on, in order, start included. A diary with exactly `k` **different** dunes brings `g_k` gold coins. Two diaries are different if they differ on some night.

Write `diaryGold(n, d, gold)` (in Python and C: `diary_gold`) that returns this sum.
