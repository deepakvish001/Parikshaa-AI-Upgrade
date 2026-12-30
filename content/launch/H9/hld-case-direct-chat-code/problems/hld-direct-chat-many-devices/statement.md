**Write a class `Chat`, the server's side of one chat between two people who each use several devices.** Devices lose the network on village buses, so answers get lost and calls come twice.

The program makes one `Chat(devices, batch)`. `devices` is a dict from each of the two names to the list of that person's devices. No device belongs to both.

- `send(device, key, text)`: the device sends a message. Give it the next number of the chat, 1, 2, 3 and so on, and return the number. `key` is chosen by the device. If the **same device** has sent the **same key** before, it is a repeat: store nothing and return the number given the first time. Another device may use the same key for another message.
- `sync(device, saved)`: the device says that it has saved all messages with numbers up to `saved`, and asks for more. Return the next messages after `saved`, smallest number first, at most `batch` of them, as a list of pairs `(number, text)`. Every device gets **all** messages of the chat, also those it sent itself.
- `read(device, upto)`: the person has read all messages up to `upto` on this device. The device has then also saved them. Returns nothing.
- `mark(number)`: return the state of this message as its sender sees it.
- `unread(person)`: return how many messages **from the other person** have a number above everything this person has read on any device.

**Marks.** The order is `"sent"`, then `"delivered"`, then `"read"`. `mark` returns the furthest one that is true:

- `"read"`: the other person has read it on at least one device.
- `"delivered"`: at least one device of the **other person** has said that it saved it. Having been returned by `sync` is not enough.
- `"sent"`: otherwise.

**Late calls.** `saved` or `upto` may be smaller than what the same device said before. Nothing that was saved or read becomes undone. But `sync` always answers from the `saved` of **this** call, because the last answer may have been lost.

Only a `read` call makes messages read; sending a message does not make earlier ones read. `saved` and `upto` are never above the last number given out.

**In Java, C++ and JavaScript.**

- `devices` is a `Map<String, List<String>>` in Java, a `map<string, vector<string>>` in C++ and a `Map` from a name to an array in JavaScript.
- Java and C++: `sync` returns a list of `Message`, each with `number` and `text`.
- JavaScript: `sync` returns an array of objects `{ number, text }`.
