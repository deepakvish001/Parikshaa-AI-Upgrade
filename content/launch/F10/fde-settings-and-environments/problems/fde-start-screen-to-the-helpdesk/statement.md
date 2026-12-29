Hide the values of secret settings in every line that a program prints.

Your program prints its settings at the start, and the address it was calling when something fails. A nurse sent a picture of that screen to eleven people for help, with the database password on it twice: as a setting and inside an address.

**Write `hide_secrets(settings, lines)`.** `settings` is a dict from names to texts, `lines` is a list of texts. A setting is **secret** when its name ends with `_password`, `_secret`, `_token` or `_key`. Its value can stand in a line in two forms:

- just as it is;
- as it is written inside a web address: `urllib.parse.quote(value, safe="")`, which turns `gate@7` into `gate%407`.

For each line:

1. **Mark** every letter that belongs to a place where one of these forms stands, for any of the secrets, also when such places overlap.
2. Turn every unbroken run of marked letters into one `***`, however long it is.
3. Leave everything else as it was, the names of the settings too.

A secret with an empty text as value marks nothing. Capital and small letters are different letters.

**Return the new list of lines**, in the same order.
