A library writes a slip for every returned book: the `member`, the `book` and the number of `days` the book was kept. The first `14` days are free. Every day after that costs `3` rupees.

**Write the record `Slip`** with the components `String member`, `String book` and `int days`, in this order, and a method `int fine()` that returns the fine of the slip.

The program around the record is written for you. By mistake the same slip is sometimes entered twice: **a slip with the same three values as an earlier one is a copy**. For each slip the program prints `member`, `book` and the fine, or the word `copy` if the slip is a copy. At the end it prints the total fine of all slips that are not copies.
