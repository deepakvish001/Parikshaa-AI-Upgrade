The dunes of a desert stand in one endless row from west to east. An explorer starts on dune `0`. Each night she walks to the next dune, either one step east or one step west. After `n` nights she must stand on dune `d`. A negative `d` lies to the west of dune `0`.

Her diary is the list of all dunes she stood on, in order, with the start. The museum pays by how many **different** dunes the diary names: a diary with exactly `k` different dunes brings `g_k` gold coins.

**Add up the gold of all possible diaries, and give the sum modulo `1000000007`.** Two diaries are different if they differ on some night.

Write the function `diaryGold(n, d, gold)` (in Python and C: `diary_gold`) that returns this sum.
