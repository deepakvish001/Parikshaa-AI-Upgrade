The Leh cycling club runs a time trial on a road of `D` km. The riders do not start together. They leave the start line **one by one, in the order of the list, `g` seconds apart**: rider 1 at second 0, rider 2 at second `g`, rider 3 at second `2g`, and so on.

Every rider keeps a **constant pace** for the whole road: rider `k` takes `p_k` seconds for each km. So rider `k` reaches the finish at second `(k − 1) · g + D · p_k`.

An **overtake** happens when a rider who started later passes a rider who started earlier, somewhere on the road. Two riders who reach the finish line at the **same second** have not overtaken each other: the later one only caught up on the line.

The club secretary, Tsering, wants the number for the club notice board. **Print the total number of overtakes during the race.**

For example, with `D = 10` km, a gap of `g = 60` seconds and paces `200 180 195 170`, the riders finish at seconds 2000, 1860, 2070 and 1880. Rider 2 passes rider 1, and rider 4 passes riders 1 and 3. That is 3 overtakes. Rider 4 is faster than rider 2 too, but starts 120 seconds later and gains only 100 on the road.

There can be up to `10^5` riders, so the answer can be about `5 · 10^9`. Use a 64-bit number for it (`long long` in C++ and C, `long` in Java). Checking every pair of riders is too slow. Write a recursive function `sortCount(f, lo, hi)` (in Python and C: `sort_count`) that takes the finish times `f` of riders `lo` to `hi − 1` (counting from 0), returns the number of overtakes among those riders only, and leaves their finish times sorted.
