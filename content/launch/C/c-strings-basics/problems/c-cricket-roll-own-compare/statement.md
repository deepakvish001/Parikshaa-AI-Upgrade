A cricket club keeps its roll in dictionary order. Names are typed with capitals in random places, so capital and small letters must count as the same.

**Write `int compareNames(const char *a, const char *b, int *same)`.** Return `-1` if `a` comes before `b`, `1` if it comes after, and `0` if the two are the same name. Also set `*same` to the number of characters at the start that match, ignoring case.

The first position where the names differ decides the order. If one name ends while everything so far matched, the shorter name comes first.
