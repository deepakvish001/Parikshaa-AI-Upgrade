In the boys' hostel at Kanpur, Ravi still uses his grandfather's keypad phone. Its screen is cracked, so he types every SMS blind and only reads it at the end. The phone has three special keys:

- `_` types a **space**. (We write spaces as `_`.)
- `<` is **backspace**: it deletes the last character of the message, a letter or a space. On an empty message nothing happens.
- `^` deletes the **last word**: first it deletes every space at the end of the message, then every letter at the end, back to the previous space or to the start. That previous space **stays**. On an empty message nothing happens.

Every other key is a small letter from `a` to `z`, and it is typed at the end of the message.

You get `t` key strings, one per SMS. **For each one, print the message Ravi ends up with, with spaces still written as `_`.** If nothing is left, print `EMPTY`.

For example, `aaj_mess__^canteen_chaloo<` works like this. After `aaj_mess__` the `^` deletes the two spaces and then `mess`, leaving `aaj_`. Then `canteen_chaloo` is typed, and `<` deletes the last `o`. The message is `aaj_canteen_chalo`.

Write a function `typeMessage(keys)` (in Python and C: `type_message`) that returns the final message. One `^` may delete a lot, but the whole call must run in `O(len(keys))` time: a string of 800000 keys must not take `800000²` steps.
