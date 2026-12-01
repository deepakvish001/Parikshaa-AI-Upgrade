#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char num[100005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 4 + 16);
    size_t olen = 0;
    while (t--) {
        int k;
        /* up to 10^5 digits: read the number as text */
        if (scanf("%100004s %d", num, &k) != 2) break;
        long long s = 0;
        for (size_t i = 0; num[i]; i++) s += num[i] - '0';
        int r = (int)(s % k);
        int steps = r < k - r ? r : k - r;
        olen += sprintf(out + olen, "%d\n", steps);
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
