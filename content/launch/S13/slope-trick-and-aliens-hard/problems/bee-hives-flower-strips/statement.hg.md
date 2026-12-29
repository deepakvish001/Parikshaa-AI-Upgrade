**Har padosi hive pair ko limit me laane ka sabse kam kharcha batao, ya `-1`.** `n` hives ek line me, hive `i` me `now[i]` frames.

Saari `n - 1` pattiyon ke liye, hive `i` aur `i + 1` me `x` aur `y` frames hon to `low[i] ≤ x + y ≤ high[i]`.

Kisi hive me ek frame daalne ya nikaalne ka 1 rupaya. Frames store se aate aur store jaate hain, to total badal sakta hai. Hive me `0` ya zyada frames.

`frameMoves(n, now, low, high)` likho (Python aur C me: `frame_moves`) jo ye number lautaye.
