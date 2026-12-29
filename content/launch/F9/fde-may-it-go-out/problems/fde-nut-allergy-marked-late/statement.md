A customer writes to a food delivery in Vadodara: "There were nuts in it, my son is allergic!" Version 2 of the complaint sorter reads the message and marks it as `late`. Harshal at the desk sees it by chance. He wants a red button, and he asks the right thing at once: "When we stop version 2, what happens to the complaints it still has?" You have one evening as a list of events and work out what such a button must do.

**Write `evening(events, limit)`.** Every complaint is with one version, `"new"` or `"old"`, and either **waits** for its answer or has a `kind`. The events come in order:

- `{"do": "came", "id": "M-1", "to": "new"}`: a new complaint, given to that version. It waits.
- `{"do": "sorted", "id": "M-1", "by": "new", "kind": "late"}`: an answer arrives. It counts only if the complaint is not closed, is waiting, and is with **that** version. Otherwise ignore it: answers can be late.
- `{"do": "closed", "id": "M-1"}`: the desk is done with it. Nothing changes a closed complaint any more.
- `{"do": "danger", "id": "M-1"}`: the desk reports a dangerous mistake. It counts only if the complaint has a `kind` that came from the new version; the complaint may be closed. Each complaint counts **once**.

As soon as `limit` **different** complaints have counted, version 2 is stopped, right at that event and for the rest of the evening:

1. Every complaint that is with the new version and not closed, waiting or not, is given to the old version and waits again, without a kind.
2. Closed ones stay as they are. But those with a kind from the new version must be looked at by a person.
3. From now on every complaint that comes goes to the old version, whatever `to` says. Further `danger` events change nothing.

Return a dict: `stopped_at` (the number of the event that stopped it, counting from 1, or `None`), `given_again` (IDs of rule 1) and `to_check` (IDs of rule 2), both in the order in which the complaints came, and `open`: for each complaint not closed at the end `[version, kind]`, with `None` for the kind while it waits.
