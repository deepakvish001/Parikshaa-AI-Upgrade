A customs broker files papers from suppliers all over the world. One writes `03/04/2026` for the third of April, another for the fourth of March. One writes `12,500` for twelve thousand five hundred kilograms, another for twelve and a half. The model read the marks correctly, the program guessed what they mean, and the broker paid a fine for a wrong date.

A paper has **one writer**, and the writer has one habit for dates and one for numbers. The dates of a paper decide its date habit together, and the numbers its number habit.

**Write `read_paper(dates, numbers, received)`.** Return a dict with `dates` (each as `YYYY-MM-DD`) and `numbers` (each in **thousandths**, as a whole number), in the order given.

**Dates.** A date has three parts with one `/`, `-` or `.` between them. If the first part has four digits, it is year, month, day in every habit. Otherwise the year is last, with four digits or with two that mean 20xx, and the habit says whether the day or the month comes first. A habit is **possible** when with it every date of the paper is a real date and none is after `received`, the day on which the paper arrived.

**Numbers.** One habit has `.` before the fraction and `,` between groups, the other has `,` before the fraction and `.` between groups. Groups are optional; with them the first has 1 to 3 digits and each further one exactly 3. A fraction is optional and has 1 to 3 digits. A habit is possible when every number of the paper can be read with it.

Give a value where **all possible habits give the same one**, otherwise `None`. If no habit is possible, the whole list is `None`: a person must look at the paper.
