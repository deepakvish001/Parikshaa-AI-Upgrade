With each set of wedding cards the printer also makes sheets of name stickers for the envelopes. At night a program turns the day's guest names into sheets.

**What the customer saw.** "Till Diwali it ran each night. Now it starts, the machine becomes slow, and after twenty minutes there is one word on the screen: `Killed`. Not one sheet is printed. A small day still works." The night's file has two million names now, and the machine is a small one.

**`print_names(reader, press, page)` should** work like this:

- `reader.read()` brings the next part of the file: a list of rows, or **an empty list when the file is at its end**. Parts are not all equally long, and a short part does not mean the end.
- A row is a dict with `order` and `name`. All rows of one order stand together, but an order may go on over several parts. A `name` that is empty or a single space is a **blank row**: it is not printed.
- `press.sheet(order, names)` prints one sheet: 1 to `page` names of **one** order. Print the names in their order. Every sheet of an order is full, only its last one may have fewer.
- Return a dict with `sheets`, the number of sheets printed, and `blank`, the number of blank rows.
- **Limit:** a row that was read and not yet printed is in the machine's memory (blank rows do not count). At no time may there be more than `room` of them. `room` is `page` plus the longest part of the file.

A small file comes out right. **Repair `print_names` so that it keeps the limit.** The program around it plays the file and the press and counts the rows in memory. When there are too many, it prints `stopped` and the reason.
