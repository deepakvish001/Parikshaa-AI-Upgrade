The parents' group of a school in Jaipur has a chat bot that saves every message to a notice board. Messages arrive in a mess: people press the space bar many times, and some type in **CAPITALS** to look important.

Before a message is saved, the bot cleans it:

- every **run of spaces** between two words becomes **one space**;
- every **capital letter** becomes a small letter;
- **digits and punctuation** stay exactly as they are.

A word here is any group of characters with no space inside, so `9AM!` and `Raju's` are words too.

**Print the cleaned message.**

The input is one whole line. It may have several spaces in a row inside it, but it does not start or end with a space.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
