The counter of a post office writes one command per line. The fields are separated by `;`. Spaces at the start and end of a field do not count. Empty fields are fields too. The three commands are:

- `POST;name;pin;grams`
- `HOLD;pin;days`
- `CANCEL;pin`

**Write `int parse_command(char *line, struct Command *cmd)`.** You may change `line`. Check in this order and return the first code that applies:

1. the first field is not exactly `POST`, `HOLD` or `CANCEL`
2. the number of fields is wrong for that command
3. bad name: it must have 1 to 15 characters, only letters and spaces
4. bad pin: exactly 6 digits, the first not `0`
5. bad number: digits only, leading zeros allowed; grams from 1 to 35000, days from 1 to 30

If all is fine, fill `cmd` and return `0`: `kind` is 1 for `POST`, 2 for `HOLD`, 3 for `CANCEL`; `name` is used by `POST`; `number` holds the grams or days. The structure and `main` are written for you.
