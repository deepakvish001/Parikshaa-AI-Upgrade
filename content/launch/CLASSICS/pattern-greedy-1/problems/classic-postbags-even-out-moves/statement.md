In a village post office, `n` bags hang in a row on the wall. Bag `i` holds `load[i]` letters. The postmaster wants every bag to hold the **same number** of letters.

Work happens in **moves**. In one move you pick any bags you like, any number of them. Each picked bag passes **exactly one letter** to a neighbouring bag, the one on its left or the one on its right. All passes of a move happen at the same moment, so a bag can pass only a letter it already held when the move began. A bag at an end has only one neighbour.

**Find the fewest moves that make all bags equal. If it can never be done, the answer is `-1`.**

Write the function `fewestMoves(load)` (in Python and C: `fewest_moves`) that returns this number.
