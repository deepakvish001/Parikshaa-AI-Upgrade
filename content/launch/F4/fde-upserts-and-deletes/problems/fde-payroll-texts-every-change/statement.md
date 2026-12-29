**Write `changes(saved, tonight)`**: compare tonight's records with payroll's, and return only the fields that changed.

A staffing agency's payroll sends an SMS for **every field that somebody writes**. Our job wrote all fields of all workers, and 3,000 people got eight messages each at night.

- `saved`: what payroll has, a dict from a worker's code to a record (a dict of fields).
- `tonight`: a list of our records. Each has `code`, and any of the other fields.

Rules:

- A field that is **not in** tonight's record is left out.
- A field with the value `null` (`None`) was emptied on purpose: send it, if payroll has something there.
- A field that payroll's record does not have counts as `None` there.
- `skills` is a list without repeats, or `None`. Its **order means nothing**: the same skills in another order are not a change.
- A worker whom payroll does not know counts as an empty record.

**Return a list of dicts** `{"code": ..., "set": {...}}` in the order of `tonight`. `set` has only the changed fields, with tonight's value, and never `code`. Leave out a worker with nothing to send.
