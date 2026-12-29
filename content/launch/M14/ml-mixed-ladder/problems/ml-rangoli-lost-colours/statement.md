Guess the colour of dots in a rangoli drawn around a **peg**, as rings or as petals (slices from the peg).

**Write `lost_colours(known, colours, asked, peg)`.** `known` `(n, 2)`: places of dots that kept their colour; `colours` their `n` whole numbers; `asked` `(m, 2)`; `peg` `(2,)`. Each rangoli is either **rings**, one inside the other, or **petals**; which one is not recorded. A colour can return many times. At least one known dot is in every ring or petal, and dots close to a border between colours are not asked.

**Return `m` whole numbers**, a colour for every asked dot.

You need not be right every time: in each test file, over all cases together, at least **92 of every 100** colours must be true. The known dots are enough to find every true colour. Colouring each dot like the closest known dot is not enough.
