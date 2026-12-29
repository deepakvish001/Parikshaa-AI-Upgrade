Find the longest stretch of one letter in a bench written as a String.

**Write `static String longestStretch(String seats)`.** Each character of `seats` is one seat: a letter is the house of the student sitting there, and `-` is an empty seat.

- A stretch is a group of neighbouring seats with the **same letter**. A small and a capital letter are different houses.
- Empty seats never form a stretch, and they break one.
- Return the longest stretch itself, as a part of `seats` (for example `BBB`). If two are equally long, return the one further left.
- If the whole bench is empty, return `none`.

The program reads several benches and prints your answer for each.
