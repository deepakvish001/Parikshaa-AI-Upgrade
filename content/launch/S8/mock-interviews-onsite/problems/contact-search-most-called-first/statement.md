**For every `F` event, report the contact with the most calls so far whose name starts with the typed prefix.** There are two kinds of events:

- `C name`: the user called `name`. A new name is added to the contacts with its first call.
- `F prefix`: the user typed `prefix`.

If several matching contacts have the same number of calls, report the one that comes first in dictionary order. If none matches, report `-`.

Write the function `contactSearch(ops)` (in Python: `contact_search`) that returns the suggestions in order. In C, write `contact_event` to handle one event.
