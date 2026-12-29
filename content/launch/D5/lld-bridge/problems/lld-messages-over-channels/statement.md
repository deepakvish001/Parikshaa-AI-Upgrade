**Write three kinds of messages and two channels for a housing society**, so that any message can go over any channel.

Three interfaces are given: `Wire` with `put(line)`, `Channel` with `send(to, text)`, and `Message` with `send(to, text)` and `waiting(to)`. Both `send` methods return true or false.

Channels put lines on the wire and return true:

- `SmsChannel(wire)`: cuts the text into parts of 16 characters (the last may be shorter) and puts `sms to [part]` for each, in order.
- `MailChannel(wire)`: puts one line `mail to n [text]`, where `n` is the number of characters in the text.

Messages are built with a channel:

- `PlainMessage(channel)`: gives the text to the channel once and returns its answer.
- `UrgentMessage(channel, tries)`: gives `URGENT text` to the channel until it answers true, at most `tries` times. Returns whether it worked.
- `DigestMessage(channel, size)`: keeps the texts of each person apart. While fewer than `size` texts wait for `to`, the new one included, it sends nothing and returns true. Otherwise it gives all texts waiting for `to`, oldest first, joined by ` / `, to the channel once and returns the answer. On true they are no longer waiting. On false **they all stay**, and the next text for `to` tries again.

`waiting(to)` returns how many texts wait for a person. It is `0` in `Message`; only the digest changes it.

The program has a third channel, `RadioChannel`, which fails at times.
