The script supervisor on a film set checks how often a phrase is spoken in a long line of dialogue. A new copy of the phrase may begin **inside** the previous one: the phrase `ha ha` is found `2` times in `ha ha ha`.

**Write `void hunt(const char *script, const char *phrase, int *count, int *first, int *last)`.** It stores in `*count` the number of places where `phrase` begins in `script`, in `*first` the earliest such place and in `*last` the latest one. Places are counted from `1`. If the phrase is nowhere, all three are `0`.

A match is about characters only: it may begin or end in the middle of a word. The reading and printing are written for you.
