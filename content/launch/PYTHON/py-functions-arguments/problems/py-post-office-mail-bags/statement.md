Put a letter in a mail bag, which is a Python list of letter numbers.

**Write the function `add_letter(letter, bag)`.**

- If the caller gives a `bag`, put `letter` at the end of **that very list** and return it, even if the list is empty.
- If the caller gives no `bag`, return a **new** list that holds only `letter`. A later call without a bag must again start with a new list.

The program around it keeps the bags, numbered `1, 2, 3, ...` as they are made, and prints what is in them.
