Repair `print_names`, which prints guest names from a file onto sticker sheets, so that it keeps few rows in memory.

**What the customer saw.** "Till Diwali it ran each night. Now the machine becomes slow, and after twenty minutes the screen says `Killed`. Not one sheet is printed. A small day still works." The night's file now has two million names, and the machine is small.

**`print_names(reader, press, page)` should** work like this:

- `reader.read()` brings the next part of the file: a list of rows, or **an empty list when the file is at its end**. Parts differ in length, and a short part does not mean the end.
- A row is a dict with `order` and `name`. All rows of one order stand together, but may go on over several parts. A `name` that is empty or a single space is a **blank row**: it is not printed.
- `press.sheet(order, names)` prints one sheet: 1 to `page` names of **one** order, in their order. Every sheet of an order is full, only its last one may have fewer.
- **Limit:** a row that was read and not yet printed is in memory (blank rows do not count). At no time may there be more than `room` of them. `room` is `page` plus the longest part of the file.

**Return a dict** with `sheets`, the number of sheets printed, and `blank`, the number of blank rows.

The program around it plays the file and the press and counts the rows in memory. When there are too many, it prints `stopped` and the reason.
