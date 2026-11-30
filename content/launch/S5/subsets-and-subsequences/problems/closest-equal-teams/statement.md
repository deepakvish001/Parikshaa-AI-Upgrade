On sports day, Bhatia sir runs the tug-of-war. `n` students have come, and `n` is even. Student `i` (counting from 0) has a strength rating `r[i]`.

He splits the students into **two teams of exactly `n / 2` students each**. A team's strength is the sum of its ratings. A fair match needs the two strengths to be as close as possible.

**Print the smallest possible difference `|strength of team A - strength of team B|`, and the number of splits that reach it.**

The teams have no names: putting the same students on the other side gives the **same split**, so it is counted once. Two splits are different when some two students are together in one split and apart in the other, even if the ratings are the same. To count each split once, always put the first student, `r[0]`, in team A.

Write a function `splitTeams(r)` (in Python and C: `split_teams`) that returns both numbers. Place the students one by one with a pick/not-pick recursion: student `i` joins team A or team B. Keep the size of each team, and **prune**: once a team has `n / 2` students, every student left must join the other team, so there is nothing more to choose.
