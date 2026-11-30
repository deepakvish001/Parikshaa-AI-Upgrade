#include <stdio.h>
#include <string.h>

/* Return the longer of a and b. If they have the same length,
   return the one that comes first in dictionary order. */
const char *longer_word(const char *a, const char *b) {
    /* TODO: your code here */
    return "";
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
