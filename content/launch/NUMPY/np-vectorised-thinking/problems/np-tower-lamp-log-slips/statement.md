A signal tower notes the colour of its lamp once a second: `0` means dark, `1` to `9` is a colour. The clerk copies the log onto paper slips.

One **run** is a stretch of equal readings next to each other, as long as it can be. Dark runs are not written. A lit run goes on slips of at most `k` seconds: full slips of `k` first, then one slip with what is left over, if anything.

**Write `slips(a, k)`.** `a` is a NumPy array of readings. Return two integer arrays: the colour of every slip and its length in seconds, in time order. Work with whole arrays.
