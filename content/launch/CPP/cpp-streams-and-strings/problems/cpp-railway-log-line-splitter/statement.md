The station master keeps one line for every train, such as `12951,New Delhi,5 0 -2`: the train number, the station, and then the delays in minutes noted during the day. A negative delay means the train was early.

**Write the function `Entry parseLine(const string& line)`** for `struct Entry { string train; string station; int count; int total; };`. It returns the first field, the second field, how many delays the third field holds, and their sum.

The station may hold several words. The delays are separated by one or more spaces. The third field may be empty, and then `count` and `total` are `0`. `main` reads the lines and prints every entry, then the total of all delays.
