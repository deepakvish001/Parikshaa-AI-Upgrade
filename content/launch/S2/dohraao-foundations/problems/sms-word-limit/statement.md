An old phone in a village panchayat office in Rajasthan sends messages as **SMS parts**. One part holds at most **160 characters**. A long message is cut into several parts, and the phone never breaks a word: a word that does not fit goes to the start of the next part.

The phone fills the parts **greedily**: it puts the words in order into the current part, with **one space** between two words, as long as the part stays at most 160 characters. When the next word (with its joining space) would make the part longer than 160, that word starts a **new part**. A space between two parts is not sent, so it is not counted.

A part of **exactly 160** characters is allowed.

**For each message, print how many SMS parts it needs.**

Each message is one whole line. Read it as a line: its words are separated by **single spaces**, and the line does not start or end with a space. A word is any group of characters with no space inside, and no word is longer than 160 characters.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
