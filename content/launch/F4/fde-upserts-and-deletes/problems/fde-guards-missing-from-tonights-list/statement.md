**Write `run_night(book, night, few, percent)`**: update the book of guards from tonight's full list, but **hold** the removals at a site where too many names are missing.

A security agency sends the list, and a guard who is not in it loses his gate pass. Once their export stopped early, and hundreds of guards stood outside.

- `book["workers"]`: a dict from a guard's code to his site.
- `book["held"]`: a dict from a site to the codes held there last night, only for sites that have some.
- `night`: `list`, a dict from code to site, and `approved`, the sites for which the agency said yes to **last night's held names**.

A guard is **missing** when he is in the book and nowhere in tonight's list. He counts at his site in the book. A guard listed at another site has only moved.

For each site:

1. If it is approved, remove the missing guards who were held there last night. A held guard who is in the list again stays.
2. Take all other missing guards; at a site that is not approved these include the ones held last night. Remove them if they are at most `few`, or at most `percent` per cent of all guards the book had at this site before tonight. Otherwise hold all of them.

Change `book` itself:

- New guards and moves are always written, also at a site with held names.
- Held guards stay in `book["workers"]`.
- `book["held"]` ends with tonight's held names only.

**Return the list of the removed codes**, in any order.
