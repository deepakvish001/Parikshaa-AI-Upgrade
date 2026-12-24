`n` village tanks are joined by `n - 1` canal bank roads that form a tree. Tank `i` has `bal[i]`: a positive number means that many litres **extra**, a negative number that many litres **short**. Tank `1` stands next to the river headworks, which can supply or take away any amount of water at tank `1`.

A tanker moves water along one road at a time. One **loaded trip** carries at most `cap` litres along one road of length `w` metres and costs `w` metres. Driving empty costs nothing. Water may be left in any tank on the way and picked up later.

**Every tank other than tank `1` must end with balance exactly `0`. Find the fewest loaded metres.**

Write the function `tankerMetres(n, cap, bal, u, v, w)` (in Python and C: `tanker_metres`) that returns this number.
