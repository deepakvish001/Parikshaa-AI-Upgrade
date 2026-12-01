#include <stdio.h>
#include <stdlib.h>

/* Each batch: here first, then the current direction nearest first, then the other way.
   The distance needs 64 bits. */
static int cmp(const void *a, const void *b) {
    long long x = *(const long long *)a, y = *(const long long *)b;
    return (x > y) - (x < y);
}

int main(void) {
    long long pos;
    int b;
    if (scanf("%lld %d", &pos, &b) != 2) return 0;
    int direction = 1;
    long long dist = 0;
    long long *levels = malloc(sizeof(long long) * 80001);
    long long *order = malloc(sizeof(long long) * 80001);
    char *out = malloc(80001 * 12 + 32);
    size_t len = 0;
    char *trail = malloc(80001 * 12 + 32);
    size_t tl = 0;
    for (int i = 0; i < b; i++) {
        int k;
        if (scanf("%d", &k) != 1) return 0;
        for (int j = 0; j < k; j++) if (scanf("%lld", &levels[j]) != 1) return 0;
        qsort(levels, k, sizeof(long long), cmp);
        int u = 0;
        for (int j = 0; j < k; j++) if (u == 0 || levels[j] != levels[u - 1]) levels[u++] = levels[j];
        int m = 0;
        for (int j = 0; j < u; j++) if (levels[j] == pos) order[m++] = pos;
        for (int pass = 0; pass < 2; pass++) {
            int up = (pass == 0) == (direction == 1);
            if (up) {
                for (int j = 0; j < u; j++) if (levels[j] > pos) order[m++] = levels[j];
            } else {
                for (int j = u - 1; j >= 0; j--) if (levels[j] < pos) order[m++] = levels[j];
            }
        }
        for (int j = 0; j < m; j++) {
            long long v = order[j];
            if ((v - pos) * direction < 0) direction = -direction;
            dist += v > pos ? v - pos : pos - v;
            pos = v;
            tl += sprintf(trail + tl, tl ? " %lld" : "%lld", v);
        }
    }
    len = sprintf(out, "%lld\n", dist);
    fwrite(out, 1, len, stdout);
    fwrite(trail, 1, tl, stdout);
    fputc('\n', stdout);
    return 0;
}
