#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    static char s[800005];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long k;
        scanf("%lld %800000s", &k, s);
        /* TODO: write s in a snake over k rows, read the rows from top to bottom, print the result */
        puts("");
    }
    return 0;
}
