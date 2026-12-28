A hostel in Kota has typed its old registers into three number columns: day, month and year of joining. Some clerks wrote the month first, some wrote only two digits of the year, and some dates never existed. Every row must become one number: the days passed since 1 January 1900.

For each row, do this:

1. **Year.** If `year` is from 0 to 99, it has two digits: add 2000 when it is **at most** `pivot`, otherwise add 1900. Any other year stays as it is. The final year must be from 1900 to 2099.
2. **As typed.** If day and month make a real date in that year, take it.
3. **Turned round.** If not, but the date is real after day and month change places, take that one. The row is then **swapped**.
4. If neither is real, the row is **hopeless**.

A date is real when the month is from 1 to 12 and the day is from 1 to the length of that month. February has 29 days in a leap year and 28 otherwise. A year is a leap year when 4 divides it, except that a year divided by 100 must also be divided by 400: 2000 is one, 1900 is not.

The answer for a row is

$$\text{days} = \text{number of days from 1 January 1900 to the date}$$

so 1 January 1900 is 0 and 2 January 1900 is 1. A hopeless row gets -1.

**Write `fix_dates(day, month, year, pivot)`.** The first three are 1-D integer arrays of the same length. Return two arrays of that length: `days` (integers) and `swapped` (`True` or `False`). Do not change the inputs.

The tables are long. The program writes the rows of a case `copies` times one under the other and calls your function **once** on the long arrays, up to a million rows; a loop over the rows is too slow.
