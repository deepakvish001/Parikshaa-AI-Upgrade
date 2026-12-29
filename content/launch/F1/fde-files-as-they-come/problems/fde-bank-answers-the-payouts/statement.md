On pay day the dairy cooperative sends its bank a file with the payouts to its members. The next morning the bank sends an answer: which payout went through and which came back. There are no commas and no header in it. Every field has its place on the line, filled up with spaces or zeros:

```
H20261114 SOUTH BRANCH
D00417001ASHA DEVI 00125000 OK
D00417009BHOLA     00098050-OK
D51200344MEENA K
T0003
```

The bank's paper gives the layout: for each field its name, its first and its last position, and its kind. **Positions count from 1, and the last one belongs to the field.** One position is one character. For example `["status", 29, 30, "text"]` is the 29th and the 30th character.

**Write `read_answer(text, layout)`.** Return one dict for each payout, from field name to value, in the order of the file.

- Only a line that begins with `D` is a payout. The head `H` and the tail `T` are not.
- Kind `text`: cut the spaces at both ends and change nothing else. An account number is a text: its zeros in front matter.
- Kind `paise`: a whole number with zeros in front. A minus stands **behind** the digits: `00098050-` is `-98050`, money that came back. If the field has only spaces, the value is `None`.
- Some mail program cut the spaces at the end of the lines, so a line may end early. What is not there counts as spaces.

A line may end with `\n` or with `\r\n`; neither is part of a field.
