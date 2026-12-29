**Find the largest number of people that can leave by `m` trains.** Trains leave one after another, and train `j` has `s_j` free seats. Nobody may stand.

There are `n` groups. Group `i` has `d_i` people and arrives just before train `a_i`, so they can use trains `a_i, a_i + 1, ..., m`. **At most** `w_i` people of group `i` may board any one train. A group may split over many trains, and some may stay behind.

Write `mostPassengers(m, seats, groups)` (in Python and C: `most_passengers`) that returns this number.
