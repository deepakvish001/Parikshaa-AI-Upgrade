In the school assembly each long bench is written down as a String, one character a seat. A letter is the house of the student sitting there, and `-` is an empty seat.

**Write `static String longestStretch(String seats)`.** A stretch is a group of neighbouring seats with the **same letter**. Return the longest stretch itself, as a part of `seats` (for example `BBB`). If two stretches are equally long, return the one further left. Empty seats never form a stretch, and they break one. If the whole bench is empty, return `none`. A small and a capital letter are different houses.

The program reads several benches and prints your answer for each.
