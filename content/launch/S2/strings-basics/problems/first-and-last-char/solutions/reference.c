#include <stdio.h>
#include <string.h>

/* The first character is always at index 0. */
char first_char(const char *s) {
    return s[0];
}

/* The last character is at index length - 1, not length. */
char last_char(const char *s) {
    int n = (int)strlen(s);
    return s[n - 1];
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
