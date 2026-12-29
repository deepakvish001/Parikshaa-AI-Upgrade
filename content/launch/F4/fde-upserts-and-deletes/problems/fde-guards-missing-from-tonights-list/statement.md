A security agency sends us one full list of its guards every night. A guard who is not in it loses his gate pass at once. On a Tuesday their export stopped after the first pages. We removed 340 guards, and in the morning they stood outside an airport that had nobody at the gates.

From now on, too many missing names at one site are **held** until somebody at the agency has looked at them. **Write `run_night(book, night, few, percent)`.** `book` is yours to change:

- `book["workers"]`: a dict from a guard's code to his site;
- `book["held"]`: a dict from a site to the list of codes held there last night, only for sites that have some.

`night` has `list`, tonight's list as a dict from code to site, and `approved`, the sites for which the agency said yes today after reading **last night's held names**.

A guard is **missing** when he is in the book and nowhere in tonight's list. He counts at the site where the book has him. A guard who is in the list with another site has only moved. Now, for each site:

1. If the site is approved, the missing guards who were held there last night are removed. The yes was for these names only: a held guard who is in the list again stays.
2. Take the other missing guards of the site. If there are at most `few` of them, or if they are at most `percent` per cent of all guards whom the book had at this site before tonight, they are removed. Otherwise all of them are held, and none is removed.

New guards and moves in tonight's list are always written into the book, also at a site with held names. Held guards stay in `book["workers"]`. `book["held"]` afterwards has tonight's held names only. Return the list of the removed codes, in any order.
