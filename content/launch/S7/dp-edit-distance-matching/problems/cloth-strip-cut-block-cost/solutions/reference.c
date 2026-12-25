#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long cheapest_remake(const char* a, const char* b, long long c, long long o, long long e) {
    int n = strlen(a), m = strlen(b);
    const long long inf = 1000000000000000000LL;
    static long long row[1005], cut[1005];
    for (int j = 0; j <= m; j++) {
        row[j] = j ? o + j * e : 0;
        cut[j] = inf;
    }
    for (int i = 1; i <= n; i++) {
        long long diag = row[0], stitch = inf;
        row[0] = o + i * e;
        for (int j = 1; j <= m; j++) {
            long long down = cut[j] + e, opened = row[j] + o + e;
            cut[j] = down < opened ? down : opened;
            opened = row[j - 1] + o + e;
            stitch += e;
            if (opened < stitch) stitch = opened;
            long long best = diag + (a[i - 1] == b[j - 1] ? 0 : c);
            diag = row[j];
            if (cut[j] < best) best = cut[j];
            if (stitch < best) best = stitch;
            row[j] = best;
        }
    }
    return row[m];
}

static char first[1005], second[1005];

int main(void) {
    long long c, o, e;
    if (scanf("%1004s %1004s %lld %lld %lld", first, second, &c, &o, &e) != 5) return 0;
    printf("%lld\n", cheapest_remake(first, second, c, o, e));
    return 0;
}
