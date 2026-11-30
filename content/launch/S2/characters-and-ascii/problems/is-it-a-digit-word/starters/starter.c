#include <stdio.h>
#include <string.h>

/* Return 1 if c is one of '0'..'9', else 0. */
int is_digit_char(char c) {
    /* TODO: your code here */
    return 0;
}

/* Return 1 if c is a letter, small or capital, else 0. */
int is_letter_char(char c) {
    /* TODO: your code here */
    return 0;
}

/* Return "DIGITS", "LETTERS" or "MIXED" for the word w. */
const char *kind_of(const char *w) {
    /* TODO: your code here */
    return "";
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char w[64];
    while (t--) {
        scanf("%63s", w);
        printf("%s\n", kind_of(w));
    }
    return 0;
}
