## Problem

**Number the messages of one chat, hand them to every device in order, and say for each message how far it has come.**

```text
Input              Output
15                 a1 1
2                  a1 1
asha a1 a2         a1 2
ravi r1 r2         r1 3
send a1 k1 chalo   r2: 1=chalo 2=jaldi
send a1 k1 chalo   1 sent
send a1 k2 jaldi   r2: 3=ruko
send r1 k1 ruko    1 delivered
sync r2 0          a2: 3=ruko
mark 1             3 sent
sync r2 2          1 read
mark 1
sync a2 2
mark 3
read r2 1
mark 1
```

`r2` gets messages 1 and 2, but message 1 stays sent. When `r2` syncs from 2 it has told us that both are saved, and message 1 is delivered. `a2` belongs to the sender's own person, so its sync changes nothing for `asha`'s messages.

## Understand The Problem

- A repeated `send` is normal: the first answer was lost. It must get the same number.
- The number in `sync` is a question and an acknowledgement in one.
- Ticks speak about the other person, on any one of the devices.

> **Note:** The server never learns that an answer was lost. It only sees the device ask again from the old place.

## Coming Up With The Solution

### Example 1: an answer lost on the bus

Messages 1 to 4 wait, `batch` is 2. `t` asks from 0 and gets 1 and 2, but the line breaks. It asks from 0 again and gets 1 and 2 once more. Then it asks from 2, so 1 and 2 are delivered, and it gets 3 and 4.

**Why this example?** Had the server gone on from its own count, `t` would have received 3 and 4 and never seen 1 and 2.

### Brute force

Keep sets of devices and readers on each message. One `sync` then touches every message below it, up to 3000 a call.

### Optimal

Keep one list, where the place is the number. For each device keep saved up to and read up to, and change them only with `max`. Repeats are found by the pair of device and key. A mark compares the message's number with the largest numbers of the other person's devices. The answer of `sync` starts at the number the device gave.

## Writing The Solution

Make one `Chat`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for send and read, O(batch) for sync, O(devices) for mark, O(messages not read) for unread and the extra space is O(messages + devices).

Common mistake: Setting the second tick when the message is handed out. In tests the network never fails, so all looks fine; on the bus the sender sees two ticks for a message nobody has.

**Believe only what the other side says it has saved.**
