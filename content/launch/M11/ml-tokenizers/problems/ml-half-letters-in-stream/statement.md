A letter sorting office has a screen that shows an address while a language model writes it. The model sends one **token** at a time. A token is a short row of bytes (numbers from 0 to 255), and it may end in the middle of a letter: a Hindi letter takes 3 bytes, an emoji 4.

After every token the screen must show all letters that are now certain, and hold back only bytes that may still become a letter. Text once shown cannot be taken back.

A **whole letter** is one of these rows of bytes (this is UTF-8):

| first byte | next bytes |
|---|---|
| 0 to 127 | none |
| 194 to 223 | one from 128 to 191 |
| 224 to 239 | two from 128 to 191; after 224 the first of them is at least 160, after 237 at most 159 |
| 240 to 244 | three from 128 to 191; after 240 the first of them is at least 144, after 244 at most 143 |

Bytes can be broken. Read the stream from its first byte:

- if a whole letter starts here, show it and go on after it;
- if the bytes that have come so far are only the beginning of some whole letter, **hold** them and wait;
- otherwise this **one** byte is broken: show the sign with code point 65533 for it and go on with the very next byte.

When the stream ends, nothing more can come, so every byte still held is broken and gives one sign each.

**Write the class `LetterWindow`** with two methods. `push(piece)` takes the `bytes` of one token and returns the string to add to the screen now, which may be empty. `close()` is called once at the end and returns the last string. A token may have no bytes at all.

The program around your class makes a new window for each case and prints what every call returned.
