Find the most money you can earn by cooking plates in `M` minutes, when each dish needs a one-time setup.

There is one stove and `n` dishes. Before the first plate of dish `i` you spend `setup[i]` minutes on its masala paste. After that, **every plate** of it takes `cook[i]` minutes and earns `pay[i]` rupees.

The paste is made once for a dish, however many plates follow. A dish that is not cooked needs no paste. Any number of plates of any dish can be sold, and only whole plates count.

**Return the most money you can earn in `M` minutes.**

Write the function `bestEarning(n, M, setup, cook, pay)` (in Python and C: `best_earning`) that returns it.
