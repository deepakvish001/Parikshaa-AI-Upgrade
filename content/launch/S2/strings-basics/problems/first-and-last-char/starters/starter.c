#include <stdio.h>
#include <string.h>

/* Return the first character of the word s. */
char first_char(const char *s) {
    /* TODO: your code here */
    return '?';
}

/* Return the last character of the word s. */
char last_char(const char *s) {
    /* TODO: your code here */
    return '?';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char s[64];
    while (t--) {
        scanf("%63s", s);
        int n = (int)strlen(s);
        printf("%c %c %d\n", first_char(s), last_char(s), n);
    }
    return 0;
}
