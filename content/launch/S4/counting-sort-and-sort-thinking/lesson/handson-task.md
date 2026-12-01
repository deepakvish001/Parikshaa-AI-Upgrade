A courier hub in Guwahati loads parcels zone by zone. Each parcel has an id and a delivery zone from 0 to 999. The loaders want the parcels in increasing zone order, and parcels with the **same zone must keep the order in which they arrived**, the input order. **Print the parcels in that order, then the number of different zones that have at least 1 parcel.**

The input is 1 line with n, then n lines, each with an id and a zone, separated by 1 space. 1 ≤ n ≤ 10^4, a zone is an integer from 0 to 999, and an id is 1 to 10 lowercase letters or digits; 2 parcels can have the same id. Print n lines, each with an id and its zone, and then 1 line with the number of zones used.

For the 6 parcels `tv7 302`, `fan2 110`, `mug9 302`, `bat1 45`, `pen4 110`, `box3 302`, print `bat1 45`, `fan2 110`, `pen4 110`, `tv7 302`, `mug9 302`, `box3 302` on 6 lines, then `3`: zones 45, 110 and 302 are used, and inside zone 302 the parcels stay in arrival order.

Use a stable counting sort: count the parcels in each zone, turn the counts into start places with prefix sums, then go through the parcels **left to right** and put parcel i at `start[zone[i]]++`. The number of zones used is the number of zones with a count above 0. The starter reads the input; replace the line that prints only the count. A library `stable_sort` would also pass here, but write the counting sort: it is O(n + 1000).
