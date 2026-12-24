You are building the search box of a phone's dialler. It receives two kinds of events:

- `C name`: the user called `name`. A new name is added to the contacts with its first call.
- `F prefix`: the user typed `prefix`. Suggest one contact whose name starts with it.

**For every `F`, report the matching contact with the most calls so far.** If several have the same number of calls, report the one that comes first in dictionary order. If none matches, report `-`.

Write the function `contactSearch(ops)` (in Python: `contact_search`) that returns the suggestions in order. In C, write `contact_event` to handle one event.
