A post office reads the tag on every mailbag. A tag is **urgent** when it **begins** with one of the urgent prefixes. It is **fragile** when it **ends** with one of the fragile suffixes. Capital and small letters are different.

**Write the function `sort_tags(tags, prefixes, suffixes)`.** `tags`, `prefixes` and `suffixes` are lists of strings. Return a list with one word for each tag, in order: `BOTH` if it is urgent and fragile, `URGENT` if only urgent, `FRAGILE` if only fragile, and `PLAIN` otherwise. Either list of endings may be empty, and then nothing matches it.
