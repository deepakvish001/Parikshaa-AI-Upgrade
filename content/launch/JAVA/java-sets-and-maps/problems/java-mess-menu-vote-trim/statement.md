Write the class `MessPoll`, which collects votes for mess dishes and can trim the menu.

- `int vote(String dish)`: give one vote and return its votes now.
- `int votes(String dish)`: its votes, `0` if not on the list.
- `String top()`: the dish with the most votes; on a tie the name first in dictionary order; `none` with no dish.
- `int drop(int min)`: remove every dish with **fewer than** `min` votes (it is forgotten) and return how many.
- `int dishes()`: how many dishes are on the list.
