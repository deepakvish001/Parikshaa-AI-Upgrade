Every rangoli in the village fair is drawn on a floor round one **peg**. Some artists draw **rings**, one inside the other. Others cut the circle into **petals**, slices that start at the peg. A colour can come back many times. Nobody wrote down which rangoli is which.

Wind took the colour off most dots. A few dots still have theirs.

**Write `lost_colours(known, colours, asked, peg)`.** `known` has shape `(n, 2)`, the places of the dots that kept their colour; `colours` has their `n` whole numbers; `asked` has shape `(m, 2)`; `peg` has shape `(2,)`. Return `m` whole numbers, a colour for every asked dot.

You do not have to be right every time. In each test file, over all its cases together, at least **88 of every 100** of your colours must be the same as on the answer sheet. The sheet was made by a careful program that sees only what you see, so it has a few mistakes of its own. Colouring each dot like the closest known dot on the floor is not enough.

The program around your function reads the cases and prints the colours.
