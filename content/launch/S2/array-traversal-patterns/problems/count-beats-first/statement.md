At the Lucknow college fest, a mobile game stall runs a contest. Kabir plays first and sets a score. Then the other players come one by one, and the stall writes down every score in the order they played. Kabir's score is the **first** number in the list.

A player **beats Kabir** only with a score strictly bigger than his. A score equal to Kabir's is a tie, and a tie does not beat him.

**How many players after Kabir beat his score?**

Write the function `countBeatsFirst(a)`. It gets the array `a` of scores, Kabir's score in box 0, and returns how many of the later scores are strictly bigger than `a[0]`. The program around it reads the input and prints the number your function returns.

There is always at least 1 score. If Kabir is the only player, or nobody beats him, the answer is 0.
