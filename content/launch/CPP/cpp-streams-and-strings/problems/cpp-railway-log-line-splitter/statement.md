Write `Entry parseLine(const string& line)` for `struct Entry { string train; string station; int count; int total; };`. A line looks like `12951,New Delhi,5 0 -2`: train number, station, then delays in minutes (negative means early).

Return the first field, the second field, how many delays the third field holds, and their sum.

The station may hold several words. Delays are separated by one or more spaces. The third field may be empty, and then `count` and `total` are `0`.

`main` reads the lines and prints every entry, then the total of all delays.
