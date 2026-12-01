#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char line[800005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    getchar();   /* the newline after n */
    for (int t = 0; t < n; t++) {
        if (!fgets(line, sizeof(line), stdin)) break;   /* the whole slip line, spaces included */
        long long ans = 0;
        /* TODO: skip the leading spaces, read an optional sign and the digits, clamp to 32 bits */
        printf("%lld\n", ans);
    }
    return 0;
}
