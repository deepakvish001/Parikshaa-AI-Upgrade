Replay one evening of events for two complaint sorters. Stop version 2 after too many dangerous mistakes, and give its open complaints to the old version.

A customer of a food delivery wrote of nuts in the food and an allergic son. Version 2 marked it as `late`. Harshal at the desk wants a red button that also takes care of the complaints version 2 still has.

**Write `evening(events, limit)`.** Every complaint is with one version, `"new"` or `"old"`. It either **waits** for its answer or has a `kind`. The events come in order:

- `{"do": "came", "id": "M-1", "to": "new"}`: a new complaint goes to that version and waits.
- `{"do": "sorted", "id": "M-1", "by": "new", "kind": "late"}`: an answer arrives. It counts only if the complaint is not closed, is waiting, and is with **that** version. Otherwise ignore it: answers can be late.
- `{"do": "closed", "id": "M-1"}`: the desk is done. Nothing changes a closed complaint any more.
- `{"do": "danger", "id": "M-1"}`: the desk reports a dangerous mistake. It counts only if the complaint has a `kind` that came from the new version. It may be closed. Each complaint counts **once**.

As soon as `limit` **different** complaints have counted, version 2 is stopped for the rest of the evening, and at that event:

1. Every complaint that is with the new version and not closed, waiting or not, goes to the old version. It waits again, without a kind.
2. Closed complaints stay as they are. Those with a kind from the new version must be checked by a person.
3. From now on every new complaint goes to the old version, whatever `to` says. Further `danger` events change nothing.

**Return a dict** with:

- `stopped_at`: the number of the event that stopped it, counting from 1, or `None`;
- `given_again` and `to_check`: the IDs of rule 1 and of rule 2, both in the order in which the complaints came;
- `open`: a dict from the ID of each complaint not closed at the end to `[version, kind]`, with `None` for the kind while it waits.
