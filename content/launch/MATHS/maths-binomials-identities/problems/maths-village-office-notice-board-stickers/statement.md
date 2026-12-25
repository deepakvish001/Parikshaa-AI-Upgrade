The panchayat office has a square **notice board** cut into `n × n` small cells. Before the gram sabha the clerk pastes exactly `m` red stickers on it, at most one in a cell.

The board has no top side. A **wooden** board (`g = 0`) can be turned by 90, 180 or 270 degrees, but it cannot be flipped. A **glass** board (`g = 1`) can be turned and also flipped over, so its mirror images count too. Two sticker patterns are the **same** if one of these moves maps one onto the other.

**Count the different patterns, modulo `1000000007`.** There are `t` questions.

Write the function `boardPatterns(queries)` (in Python and C: `board_patterns`) that returns one answer for each question `(n, m, g)`.
