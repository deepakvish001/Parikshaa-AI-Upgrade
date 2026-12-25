Ek gaon ke mele ke maidan mein `m` khaane ke stalls aur `n` paani ke nal hain. Stall `i` `stalls[i] = (x, y)` par hai aur nal `j` `taps[j] = (x, y)` par. Nal `j` ke saath `reach[j]` lambai ka pipe hai: wo stall ko tabhi paani de sakta hai jab dono ke beech ki seedhi doori **zyada se zyada** `reach[j]` ho.

**Function `nearest_tap(stalls, taps, reach)` likho jo do arrays `(index, dist2)` lautaye**, shape `(m,)` aur dtype integer. Har stall ke liye `index[i]` wo nal hai jo **pahunchne wale nalon mein** sabse paas ho, aur `dist2[i]` us tak ki doori ka **square**. Aise do nal barabar doori par hon to chhota index lo (nal 0 se gine jaate hain). Koi nal stall tak na pahunche to dono values `-1` hain.

`stalls` ki shape `(m, 2)`, `taps` ki `(n, 2)` aur `reach` ki `(n,)` hai. Teeno ka dtype `int32` hai. Doori ka square `2 * 10^10` tak ja sakta hai. Inputs ko mat badlo.
