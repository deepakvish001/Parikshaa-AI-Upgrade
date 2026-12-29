List the owners of unclaimed things. Each record is a tuple `(name, cls, days)`: the owner's name, the class as **text** such as `"9"` or `"10"`, and the number of days the thing has waited.

**Write the function `notice(records, limit)`** that **returns the names** whose thing has waited `limit` days **or more**, ordered like this:
- smaller class number first;
- in one class, more days first;
- same class and same days: names in **reverse** alphabetical order (`z` before `a`).

Return a list of names. The program prints them, or `none` if the list is empty.
