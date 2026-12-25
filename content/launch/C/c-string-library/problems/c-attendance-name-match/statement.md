A film set keeps a call register with `n` names. Through the day the assistant calls out `q` names, and each time wants to know where that name stands.

**Write `void match_name(char names[][21], int n, const char *called, int *before, int *same, int *after)`.** It stores in `*before` how many register names come before `called` in dictionary order, in `*same` how many are exactly `called`, and in `*after` how many come after it.

Dictionary order here is the order of `strcmp`: letters are compared by their character codes, so every capital letter comes before every small letter, and `Ram` comes before `Ramu`. The reading and printing are written for you.
