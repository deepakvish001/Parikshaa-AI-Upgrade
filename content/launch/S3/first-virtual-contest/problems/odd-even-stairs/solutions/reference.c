#include <stdio.h>
#include <stdlib.h>

/* YES iff k <= n <= 3k and n - k is even; long long because 3k can pass 2^31 - 1. */
int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 4 + 1);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        long long n, k;
        if (scanf("%lld %lld", &n, &k) != 2) return 0;
        long long extra = n - k;
        int ok = extra >= 0 && extra % 2 == 0 && extra / 2 <= k;
        pos += sprintf(out + pos, "%s\n", ok ? "YES" : "NO");
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
