A language model has `b` **slots**. Time runs in steps 1, 2, 3, … In one step every request that sits in a slot gets **one** token. Request i needs `need[i]` tokens and then leaves its slot. It arrives at the end of step `arrive[i]`, so it can get its first token in step `arrive[i] + 1` or later. Requests wait in the order of the input, and `arrive` never falls.

There are two ways to fill the slots before a step:

- **One group at a time** (static): new requests enter only when **all** slots are empty. Then the first waiting requests enter together, as many as have arrived, at most `b`. If nobody waits, the server idles until somebody comes. Slots that become free inside a group stay empty until its last request is done.
- **Slot by slot** (continuous): before every step each free slot takes the next waiting request that has arrived.

A slot is **used** in a step when it gives a token. For each way:

$$\text{use} = \frac{\text{all tokens}}{b \cdot \text{last step in which a token is made}}$$

**Write `two_ways(arrive, need, b)`.** Return `(group_end, group_use, slot_end, slot_use)`: for each way an array with the step in which every request gets its last token, and the use. Idle steps before the last token count in the use.

The program around your function reads the cases and prints the results.
