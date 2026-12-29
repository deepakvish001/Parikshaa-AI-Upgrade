Decide whether logged times were before a cutoff on the gateway's clock, although each machine has its own clock.

A stock broker takes orders until 09:08:00 by its **gateway's** clock. One order was refused as too late, but the exchange link's log says 09:07:59.900. Who is right? You can trust only one thing: **no message arrives before it was sent.** Its time on the way is unknown and can be 0.

**Write `judge_times(messages, asked, cutoff)`.** All times are whole milliseconds since midnight.

- `messages`: `{"from": "gateway", "to": "link", "sent": 1000, "got": 990}`. `sent` is on the sender's clock, `got` on the receiver's. One of the two is always the gateway.
- `asked`: `{"machine": "link", "at": 1005}`, a time on that machine's clock.
- `cutoff`: a time on the gateway's clock.

A machine's **offset** is what its clock shows minus what the gateway's shows at the same moment: a whole number, perhaps negative. The gateway's own is 0.

Each message from the gateway to a machine gives a **highest** possible offset, each message back a **lowest** one. All must hold together. Above, the offset of `link` is at most -10.

**Return a dict:**

- `offsets`: for each machine in `messages`, except the gateway, `[lowest, highest]`, with `None` for a side no message limits.
- `verdicts`: for each record of `asked`, in order:
  - `"before"`: before `cutoff` on the gateway's clock, **whatever** the offset within its limits;
  - `"not before"`: at `cutoff` or later, whatever the offset within its limits;
  - `"cannot say"`: both are possible, or the machine is in no message;
  - `"clock changed"`: the lowest offset is greater than the highest, so somebody set this clock.
