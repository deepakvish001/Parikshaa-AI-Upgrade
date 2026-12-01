It is sports day at the Kendriya Vidyalaya in Jabalpur. Coach Rathore has the roll list of class 9 in front of him, with the stamina points of every student: `s[1], ..., s[n]`, in roll-list order.

He wants to send one relay squad. To keep the paperwork simple, the squad must be **students with consecutive roll numbers**: some `l..r` with `l ≤ r`. A squad runs only as fast as its weakest member allows, but every member adds to the team's endurance. So the coach rates a squad like this:

**strength = (the smallest stamina in the squad) · (the sum of the stamina of everyone in the squad)**

**Print the largest strength of any squad of consecutive students.**

Write the function `bestStrength(s)` (in Python and C: `best_strength`) that returns this number. A squad can have a single student, and several students may share the smallest stamina. Trying every pair `l, r` is too slow for `10^5` students. The strength can reach `10^17`, so use 64-bit integers.
