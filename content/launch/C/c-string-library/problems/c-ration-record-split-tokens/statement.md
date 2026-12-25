The mess manager types each day's ration purchase as one long record. **Entries** are separated by `;`. Inside an entry, **fields** are separated by commas or spaces. Extra separators mean nothing: `rice,, 5 40` has three fields.

A good entry has exactly three fields: item, quantity and rate. Its amount is quantity times rate. An entry with one, two, four or more fields is bad. An entry with no fields at all is ignored.

**Write `void read_record(char *line, struct Summary *s)`.** It fills `good` and `bad` with the two counts, `total` with the sum of the amounts of the good entries, and `top` with the item of the largest amount (the earlier entry on a tie). With no good entry, `top` is `-`. You may change the characters of `line`. The rest of the program is written for you.
