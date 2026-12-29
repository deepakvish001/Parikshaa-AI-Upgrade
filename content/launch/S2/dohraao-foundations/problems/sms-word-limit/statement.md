**For each message, print how many SMS parts it needs.**

One part holds at most **160 characters**, and a word is never broken. Parts are filled **greedily**: words go in order into the current part, with **one space** between two words, while the part stays at most 160 characters. When the next word (with its joining space) would pass 160, it starts a **new part**. A space between two parts is not sent or counted. A part of **exactly 160** is allowed.

Each message is one whole line: words separated by **single spaces**, no space at the start or end, and no word longer than 160 characters.

The starter gives only the skeleton: you write the reading, solving and printing.
