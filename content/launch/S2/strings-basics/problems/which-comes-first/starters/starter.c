#include <stdio.h>
#include <string.h>

/* Return the word that comes first in dictionary order (by character codes),
   or "EQUAL" if a and b are the same text. */
const char *first_in_order(const char *a, const char *b) {
    /* TODO: your code here */
    return "EQUAL";
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char a[40], b[40];
    while (t--) {
        scanf("%39s %39s", a, b);
        puts(first_in_order(a, b));
    }
    return 0;
}
