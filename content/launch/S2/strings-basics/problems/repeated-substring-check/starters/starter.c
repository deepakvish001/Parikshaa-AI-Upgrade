#include <stdio.h>
#include <string.h>

static char s[2005];

/* Return the smallest p such that p divides strlen(w) and w is its first p characters
   written again and again (for example "abab" -> 2, "abc" -> 3). */
int smallest_block(const char *w) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%2004s", s);
        printf("%d\n", smallest_block(s));
    }
    return 0;
}
