#include <stdio.h>
#include <string.h>

/* strcmp works in dictionary order by character codes: negative if a comes first,
   0 if equal, positive if b comes first. Returns the word to print. */
const char *first_in_order(const char *a, const char *b) {
    int c = strcmp(a, b);
    if (c < 0) return a;
    if (c > 0) return b;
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
