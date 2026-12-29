A stock broker accepts orders for the opening price until 09:08:00 by the clock of its **gateway**. One client is angry: his order was refused as too late, but the log of the exchange link says 09:07:59.900. The broker asks you who is right. The trouble: each machine has its own clock, and in the logs some answers arrive before their question was sent.

You cannot trust the clocks, but you can trust one thing: **no message arrives before it was sent.** How long it was on the way is unknown; it can also be 0.

All times are whole milliseconds since midnight. The **offset** of a machine is what its clock shows minus what the gateway's clock shows at the same moment. It is a whole number, and may be negative. The gateway's own offset is 0.

- `messages`: records `{"from": "gateway", "to": "link", "sent": 1000, "got": 990}`. `sent` was read on the sender's clock, `got` on the receiver's. The gateway is always one of the two.
- `asked`: records `{"machine": "link", "at": 1005}`, a time read on that machine's clock.
- `cutoff`: a time on the gateway's clock.

Each message from the gateway to a machine gives a **highest** possible offset, each message from the machine to the gateway a **lowest** one. All messages must hold together. For the example above, the offset of `link` is at most -10.

**Write `judge_times(messages, asked, cutoff)`.** Return a dict:

- `offsets`: for each machine in `messages`, except the gateway, `[lowest, highest]`; `None` for a side about which no message tells anything.
- `verdicts`: for each record of `asked`, in order:
  - `"before"` if the moment was before `cutoff` on the gateway's clock, **whatever** the offset is within its limits;
  - `"not before"` if it was at `cutoff` or later, whatever the offset is within its limits;
  - `"cannot say"` if both are possible, or if the machine stands in no message;
  - `"clock changed"` if the machine's lowest offset is greater than its highest. Then no single offset fits: somebody set this clock during the morning.
