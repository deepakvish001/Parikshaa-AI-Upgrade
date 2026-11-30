#include <stdio.h>
#include <string.h>

/* The longer word wins. On equal length, the one that comes first in dictionary order wins. */
const char *longer_word(const char *a, const char *b) {
    size_t la = strlen(a), lb = strlen(b);
    if (la != lb) return la > lb ? a : b;
    if (strcmp(a, b) < 0) return a;
    return b;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char a[64], b[64];
    while (t--) {
        scanf("%63s %63s", a, b);
        puts(longer_word(a, b));
    }
    return 0;
}
