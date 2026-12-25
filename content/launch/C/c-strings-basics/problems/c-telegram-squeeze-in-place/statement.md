An old post office charges for every character of a telegram, spaces too. The clerk removes the spaces that carry no meaning.

**Write `int squeeze(char *s)`.** Change the string `s` itself:

- remove all spaces at the start and at the end;
- turn every other run of spaces into one space;
- remove that space too if the next character is `.`, `,` or `?`.

No other character changes and the order stays. End the new string properly and return its length. A telegram can be very long, so do the work in one pass over it.
