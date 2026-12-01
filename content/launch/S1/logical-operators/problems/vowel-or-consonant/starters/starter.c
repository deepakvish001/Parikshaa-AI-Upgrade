#include <stdio.h>

int main(void) {
    char c;
    if (scanf(" %c", &c) != 1) return 0;   /* the letter on the tile is already read */

    /* yahan likho: if c is 'a' or 'e' or 'i' or 'o' or 'u', print VOWEL; else print CONSONANT */

    return 0;
}
