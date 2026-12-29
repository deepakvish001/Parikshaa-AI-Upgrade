**Function `nearest_tap(stalls, taps, reach)` likho jo do arrays `(index, dist2)` lautaye**, shape `(m,)` aur dtype integer. Har stall ke liye `index[i]` wo nal hai jo **pahunchne wale nalon me** sabse paas ho, aur `dist2[i]` us tak ki doori ka **square**.

- Stall `i` `stalls[i] = (x, y)` par hai aur nal `j` `taps[j] = (x, y)` par.
- Nal `j` stall tak tabhi pahunchta hai jab seedhi doori **zyada se zyada** `reach[j]` ho.
- Aise do nal barabar doori par hon to chhota index lo (0 se). Koi nal na pahunche to dono values `-1`.

`stalls` ki shape `(m, 2)`, `taps` ki `(n, 2)` aur `reach` ki `(n,)` hai, sab `int32`. Doori ka square `2 * 10^10` tak ja sakta hai. Inputs ko mat badlo.
