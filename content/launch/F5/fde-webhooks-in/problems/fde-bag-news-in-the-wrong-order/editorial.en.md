## The idea

The order in which events reach us is an accident of the network. The order that counts is the lab's, and the lab writes it into `seq`. The tempting repair is "drop every event that is older than the last one". It mends `status` and loses the blood group, because here an event is not the whole bag, only **what changed**. The late event 1 may hold a field that nobody has told us since.

So keep the events themselves, and work out the bag from them in the lab's order.

## Step by step

**1. Keep by `seq`.** For each bag there is a `Map` from `seq` to `changes`. A repeat finds its number taken and changes nothing.

**2. Lay them on each other in order.**

```js
const seqs = [...events.keys()].sort((a, b) => a - b);
const fields = Object.assign({}, ...seqs.map((seq) => events.get(seq)));
```

A later object overwrites the fields it has and leaves the others alone. That is exactly the rule in the statement, and a `null` overwrites too.

**3. Look for the holes.** Go from 1 to the highest number and note what is not there. An empty `missing` means that the picture is complete; otherwise support knows what to ask for.

A second good way is to keep for each field its value and the `seq` that set it, and to write only if the new `seq` is higher.

## Common mistakes

- `sort()` without a function compares numbers as text: 10 comes before 9.
- `value ?? old` or `if (value)`: a bag that was taken out of its fridge stays in it on the screen.
- Ordering by the time of arrival, or by the clocks of two machines.
- If the sender gives no number at all, do not guess. Take the event as a hint that something changed and ask their API for the bag as it is now.

## The whole solution

[[code-tabs]]
