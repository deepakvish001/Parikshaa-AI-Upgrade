A staffing agency's payroll sends a worker an SMS for **every field that somebody writes**: "Your bank account was changed". Our nightly job wrote all fields of all workers. At two in the morning 3,000 people got eight messages each, and called the agency.

Write only what changed. **Write `changes(saved, tonight)`:**

- `saved` is what payroll has: a dict from a worker's code to a record (a dict of fields);
- `tonight` is the list of records from our side. Each has `code`, and any of the other fields.

Return a list of dicts `{"code": ..., "set": {...}}` in the order of `tonight`. In `set` stand only the fields whose value is different, with tonight's value:

- a field that is **not in** tonight's record is not our business: leave it out;
- a field that is there with the value `null` (`None`) was emptied on purpose: send it, if payroll has something there;
- a field that payroll's record does not have counts as `None` on their side;
- `skills` is a list without repeats, or `None`. Its **order means nothing**: the same skills in another order are not a change;
- a worker whom payroll does not know counts as an empty record.

`code` itself never stands in `set`. A worker with nothing to send is left out of the list.
