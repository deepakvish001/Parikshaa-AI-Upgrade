A film is shot as a list of `L` takes. Each take is done by one of `m` crews, and all takes of one crew look the same.

Some pairs of crews **share equipment**. In the edit room, two **neighbouring** takes can be swapped when their two crews are different and do not share equipment. Such a swap gives the **same film**. Swaps can be repeated any number of times.

**Count the different films of exactly `L` takes**, modulo `1000000007`. Two lists are the same film when swaps can turn one into the other.

Write the function `countFilms(m, length, shared)` (in Python and C: `count_films`).
