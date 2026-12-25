The final is over, and `m` metro trains leave the stadium station one after another. Train `j` has `s_j` free seats, and nobody may stand.

`n` groups of friends come to the platform. Group `i` has `d_i` people and arrives just before train `a_i`, so its people can use the trains `a_i, a_i + 1, ..., m`. The guards let **at most** `w_i` people of group `i` into any one train. A group may split over many trains, and some of its people may stay behind.

**Find the largest number of people that can leave by these trains.**

Write the function `mostPassengers(m, seats, groups)` (in Python and C: `most_passengers`) that returns this number.
