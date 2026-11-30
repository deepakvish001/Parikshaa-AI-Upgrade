#include <stdio.h>
#include <string.h>

/* s is pairs of a small letter and a number of 1 or 2 digits, like "r3g12".
   Write into r the long word: each letter written as many times as its number says. */
void expand_word(const char *s, char *r) {
    /* TODO: your code here */
    r[0] = '\0';
}

int main(void) {
    static char s[8192], r[2048];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        if (scanf("%8191s", s) != 1) break;
        expand_word(s, r);
        printf("%s\n", r);
    }
    return 0;
}
