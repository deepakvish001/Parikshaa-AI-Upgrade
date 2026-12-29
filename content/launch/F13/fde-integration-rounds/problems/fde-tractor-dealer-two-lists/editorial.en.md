## The idea

Two lists that differ do not tell you **who** has changed something. Is the showroom's number new, or the workshop's? Even a time on the record does not help, for a new village makes the whole record "newer", its old phone too. That is how the 300 old numbers came back. What helps is a **third value: how it was when both agreed**. Whoever differs from it has changed the field.

## Step by step

**1. One field, three values.** With `a` for the showroom, `b` for the workshop and `base`:

| | Meaning |
|---|---|
| `a === b` | They agree, whatever the base says |
| `a === base` | Only the workshop has changed it |
| `b === base` | Only the showroom has |
| none of these | Both have: now the customer's rule for this field is needed |

The first line must be the first. After a refused or lost answer both sides may be right already, and then there is nothing to write.

**2. Collect, then write once a record.** The comparison only fills `toShowroom` and `toWorkshop`. A farmer with a new phone and a new village then costs one call.

**3. The base moves after the write.** `change` throws when it is refused, so the lines behind it run only on success. If it failed, the old base stays, and the next sync finds the same difference. **No list of failed writes is needed: the difference is the list.**

**4. A conflict leaves the base alone.** If you put the showroom's name into the base "for now", the workshop looks like the only one that has changed it, and the next sync overwrites the showroom without asking anybody.

**5. New ones.** Look for the same phone first, for the farmer who went to both counters this week. A pair made in this way has an empty base, so every difference goes to the rules, as it should. Save the memory right after each `add`.

**6. One sync at a time.** Two at once both see a farmer without a pair, and both add him. A promise in front of the sync is enough for one process.

## Common mistakes

- To copy the whole record when one field has changed: the other side's new village is gone.
- To take the phone as the key for ever. It is the very field that changes. It is used once, to find the pair; from then on the ids count.
- To log conflicts and solve none. A list that nobody can empty is soon not read.

## What to say at the end

If our process dies between `add` and `save`, the farmer is there without a pair. The next sync finds him by his phone, so nobody is doubled. And I would run the first sync only **on paper**: show the customer what would be written, before a single record changes.

[[code-tabs]]
