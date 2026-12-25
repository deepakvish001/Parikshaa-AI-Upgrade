#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* clashes holds m pairs of job numbers from 1. Returns the fewest shifts. */
int fewest_shifts(int n, const int* hours, int limit, int m, const int* clashes) {
    static int total[1 << 14], best[1 << 14];
    static char ok[1 << 14];
    int bad[14] = {0};
    int size = 1 << n;
    for (int i = 0; i < m; i++) {
        int x = clashes[2 * i] - 1, y = clashes[2 * i + 1] - 1;
        bad[x] |= 1 << y;
        bad[y] |= 1 << x;
    }
    ok[0] = 1;
    for (int mask = 1; mask < size; mask++) {
        int low = 0;
        while (!(mask >> low & 1)) low++;
        int rest = mask & (mask - 1);
        total[mask] = total[rest] + hours[low];
        ok[mask] = ok[rest] && total[mask] <= limit && !(bad[low] & rest);
    }
    for (int mask = 1; mask < size; mask++) {
        int low = mask & -mask, others = mask ^ low, least = n;
        for (int sub = others;; sub = (sub - 1) & others) {
            if (ok[sub | low] && best[others ^ sub] < least) least = best[others ^ sub];
            if (!sub) break;
        }
        best[mask] = least + 1;
    }
    return best[size - 1];
}

int main(void) {
    int n, limit, m, hours[14], clashes[200];
    if (scanf("%d %d %d", &n, &limit, &m) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &hours[i]);
    for (int i = 0; i < 2 * m; i++) scanf("%d", &clashes[i]);
    printf("%d\n", fewest_shifts(n, hours, limit, m, clashes));
    return 0;
}
