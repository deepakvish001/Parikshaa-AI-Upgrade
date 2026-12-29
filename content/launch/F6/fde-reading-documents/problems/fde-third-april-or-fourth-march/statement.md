Turn the dates and numbers of one paper into one clear form, and give `None` where their meaning stays open.

A customs broker gets papers from all over the world. `03/04/2026` is the third of April for one supplier, the fourth of March for another. `12,500` can be twelve and a half.

A paper has **one writer**, with one habit for its dates and one for its numbers.

**Write `read_paper(dates, numbers, received)`.** `received` is the day on which the paper arrived.

**Dates.** A date has three parts with one `/`, `-` or `.` between them.

- If the first part has four digits, it is always year, month, day.
- Otherwise the year is last, with four digits or with two that mean 20xx. The habit says whether the day or the month comes first.
- A habit is **possible** when with it every date of the paper is a real date and none is after `received`.

**Numbers.** One habit has `.` before the fraction and `,` between groups, the other has `,` before the fraction and `.` between groups.

- Groups are optional; with them the first has 1 to 3 digits and each further one exactly 3.
- A fraction is optional and has 1 to 3 digits.
- A habit is possible when every number of the paper can be read with it.

Give a value where **all possible habits give the same one**, otherwise `None`. If no habit is possible, the whole list is `None`.

**Return** a dict with `dates` (each as `YYYY-MM-DD`) and `numbers` (each in **thousandths**, as a whole number), in the order given.
