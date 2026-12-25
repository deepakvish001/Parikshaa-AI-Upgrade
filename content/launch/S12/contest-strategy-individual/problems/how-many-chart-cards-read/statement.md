In an island puzzle race your boat has a pile of `n` chart cards and `T` minutes. The cards can only be read from the top. Card `i` takes `read[i]` minutes to read and `solve[i]` minutes to solve.

You first choose `k` and **read exactly the top `k` cards**, one after another. Only then do you start solving. You may solve any of the cards you read, in any order, one at a time. A card counts if it is finished by minute `T`. Its penalty is the minute at which you finish it, counted from the very start.

**Choose `k` and the solving plan to solve the most cards. Among those, make the total penalty smallest. Among those, choose the smallest `k`.** Print the cards solved, the penalty and `k`.

Write the function `planReading(T, read, solve)` (in Python and C: `plan_reading`).
