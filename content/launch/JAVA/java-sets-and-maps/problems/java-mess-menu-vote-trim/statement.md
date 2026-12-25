The mess committee collects votes for dishes. Now and then it **trims the menu**: every dish with too few votes is thrown out and forgotten.

**Write the class `MessPoll`** with five methods:

- `int vote(String dish)` gives one vote to `dish` and returns its votes now.
- `int votes(String dish)` returns its votes, `0` if it is not on the list.
- `String top()` returns the dish with the most votes. On a tie return the name that comes first in dictionary order. With no dish return `none`.
- `int drop(int min)` removes every dish with **fewer than** `min` votes and returns how many it removed.
- `int dishes()` returns how many dishes are on the list.

The program around the class is written for you.
