#include <stdio.h>
#include <stdlib.h>

/* Fix a cheapest item m; its partner is the cheapest item from another stall. */
static long long a[50005];
static int c[50005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 24 + 1);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        for (int i = 0; i < n; i++) if (scanf("%lld", &a[i]) != 1) return 0;
        for (int i = 0; i < n; i++) if (scanf("%d", &c[i]) != 1) return 0;
        int m = 0;
        for (int i = 1; i < n; i++)
            if (a[i] < a[m]) m = i;
        long long best = -1;
        for (int i = 0; i < n; i++)
            if (c[i] != c[m] && (best == -1 || a[i] < best)) best = a[i];
        if (best == -1) pos += sprintf(out + pos, "-1\n");
        else pos += sprintf(out + pos, "%lld\n", a[m] + best);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
