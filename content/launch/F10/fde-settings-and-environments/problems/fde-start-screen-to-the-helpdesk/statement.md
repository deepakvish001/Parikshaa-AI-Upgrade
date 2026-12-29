When your program starts, it prints its settings, and when something fails, it prints the address it was calling. Sister Rosamma at the hospital in Karaikudi did just what a good customer does: she took a picture of the screen and sent it to eleven people for help. The password of the patients' database was on it, twice: once as a setting, and once inside an address.

From now on every line goes through your function before it is printed.

**Write `hide_secrets(settings, lines)`.** `settings` is a dict from names to texts, `lines` is a list of texts. A setting is **secret** when its name ends with `_password`, `_secret`, `_token` or `_key`. The value of a secret can stand in a line in two forms:

- just as it is;
- as it is written inside a web address: `urllib.parse.quote(value, safe="")`, which turns `gate@7` into `gate%407`.

In each line, **mark** every letter that belongs to a place where one of these forms stands, for any of the secrets, also when such places overlap. Then every unbroken run of marked letters becomes one `***`, however long it is. Everything else stays as it was, the names of the settings too.

A secret whose value is the empty text stands nowhere: nothing is marked for it. Capital and small letters are different letters. Return the new list of lines, in the same order.
