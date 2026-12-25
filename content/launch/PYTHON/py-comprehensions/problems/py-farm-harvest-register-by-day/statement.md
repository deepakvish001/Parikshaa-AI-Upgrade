A farm keeps one row per field. The row holds the kilograms picked from that field on day 1, day 2, and so on. A field stops when its crop is over, so **rows can have different lengths**, and a row can be empty.

**Write `by_day(rows)`.** `rows` is a list of lists of whole numbers. Return a new list with one list per day: the list for day `d` holds the day `d` value of every field that has one, in the order of the rows. The number of days is the length of the longest row. A `0` is a real value and must stay. Do not change `rows`.

The program around your function is written for you. It calls `by_day` twice and checks that `rows` is unchanged.
