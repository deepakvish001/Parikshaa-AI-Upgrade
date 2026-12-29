Village offices call the helpline with a letter in the hand: "What does PEN 14 of 2026 say?" The search treats the number as ordinary words and shows PEN/41/26 or PEN/14/25, which look alike and say something else. A wrong circular is worse than none. Numbers must be found **exactly**, before any other search.

A circular's clean number is `PEN/14/26`: a short name of the office, the serial number, two digits of the year. People write it in many ways. In a text a number is, in this order:

1. one of the short names in `offices`, in capital or small letters;
2. one or more separators: spaces, `/`, `-` or `.`;
3. the serial number, 1 to 4 digits; zeros in front mean nothing;
4. one or more separators;
5. the year as two digits (`26`), or as four digits that begin with `20` (`2026`).

There must be no letter and no digit directly before the short name or directly after the year.

**Write `by_number(question, circulars, offices)`.** Each circular is a dict with `number` (always clean) and `text`. Return a dict with four lists:

- `asked`: the numbers in the question, clean, in order of first appearance, each once;
- `own`: the asked numbers that are the `number` of a circular, in the order of `asked`;
- `mentions`: the numbers of the **other** circulars whose `text` holds at least one asked number, in the order of `circulars`;
- `unknown`: the asked numbers that are not in `own`, in the order of `asked`.

Never offer a number that is only similar. The program around your function reads the cases and prints your dict.
