Read a bank file, in which every field has a fixed place on the line, into one dict for each payout.

A dairy cooperative pays its members through a bank. The bank's answer says which payout went through and which came back:

```
H20261114 SOUTH BRANCH
D00417001ASHA DEVI 00125000 OK
D00417009BHOLA     00098050-OK
D51200344MEENA K
T0003
```

**Write `read_answer(text, layout)`.** `layout` lists the name, first position, last position and kind of each field. **Positions count from 1, and the last one belongs to the field:** `["status", 29, 30, "text"]` is the 29th and the 30th character.

- Only a line that begins with `D` is a payout, not the head `H` or the tail `T`.
- Kind `text`: cut the spaces at both ends, change nothing else. Zeros in front stay.
- Kind `paise`: a whole number with zeros in front. A minus stands **behind** the digits: `00098050-` is `-98050`. A field with only spaces is `None`.
- A line may end early. What is not there counts as spaces.
- A line ends with `\n` or `\r\n`; neither is part of a field.

**Return a list with one dict for each payout, from field name to value, in the order of the file.**
