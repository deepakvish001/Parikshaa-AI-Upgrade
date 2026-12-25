A painter makes festival banners. Capital letters, small letters, digits and all other signs have different prices, so for each banner word he counts the four kinds.

**Write the function `void count_banner(const char *word, int *upper, int *lower, int *digit, int *other)`.** It stores in `*upper` the number of capital letters of `word`, in `*lower` the number of small letters, in `*digit` the number of digits `0` to `9`, and in `*other` the number of all remaining characters.

The four variables **may still hold the counts of the last word**. The program around the function is written for you: it reads each word with `scanf` and `%s`, calls your function and prints the four numbers. The header `ctype.h` gives `isupper`, `islower` and `isdigit`.
