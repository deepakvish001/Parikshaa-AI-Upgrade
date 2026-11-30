#include <stdio.h>

int main(void) {
    char c;
    if (scanf(" %c", &c) != 1) return 0;
    if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {   /* one of the 5 vowels */
        printf("VOWEL\n");
    } else {
        printf("CONSONANT\n");
    }
    return 0;
}
