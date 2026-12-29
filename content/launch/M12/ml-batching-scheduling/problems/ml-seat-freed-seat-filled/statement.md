Simulate **static** and **continuous** batching and compare how well each uses the `b` slots.

Time runs in steps 1, 2, 3, … Each step every request in a slot gets **one** token; request i needs `need[i]`, then leaves. It arrives at the end of step `arrive[i]`, so its first token is in step `arrive[i] + 1` or later. Requests wait in input order; `arrive` never falls.

Filling the slots before a step:

- **Static** (group): new requests enter only when **all** slots are empty: the waiting ones that have arrived, at most `b`. If nobody waits, the server idles. A slot freed inside a group stays empty until the group's last request is done.
- **Continuous** (slot by slot): each free slot takes the next waiting request that has arrived.

A slot is **used** in a step when it gives a token. For each way:

$$\text{use} = \frac{\text{all tokens}}{b \cdot \text{last step in which a token is made}}$$

**Write `two_ways(arrive, need, b)`.** Return `(group_end, group_use, slot_end, slot_use)`: each way's finishing step per request, and its use. Idle steps before the last token count.
