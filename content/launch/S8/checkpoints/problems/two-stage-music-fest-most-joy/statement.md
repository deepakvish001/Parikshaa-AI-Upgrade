A music festival has two stages, `1` and `2`. There are `n` shows. Each show has a stage, a start minute, an end minute and a **joy** score: how much Kabir wants to see it.

Kabir watches only whole shows, one at a time. After a show ends, he can watch another show on the **same** stage if it starts at that minute or later. To watch a show on the **other** stage, it must start at least `w` minutes after the first one ends, because he has to walk across.

**Find the largest total joy Kabir can get.** He may start on either stage.

Write the function `bestJoy(shows, w)` (in Python and C: `best_joy`) that returns that total.
