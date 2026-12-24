#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_trips(int n, int W, const int* w, int k, const int* x, const int* y) {
    static long long total[1 << 14];
    static char good[1 << 14];
    static int best[1 << 14];
    int hate[14] = {0};
    for (int i = 0; i < k; i++) {
        hate[x[i] - 1] |= 1 << (y[i] - 1);
        hate[y[i] - 1] |= 1 << (x[i] - 1);
    }
    int size = 1 << n;
    good[0] = 1;
    for (int mask = 1; mask < size; mask++) {
        int i = __builtin_ctz(mask), rest = mask & (mask - 1);
        total[mask] = total[rest] + w[i];
        good[mask] = good[rest] && !(hate[i] & rest) && total[mask] <= W;
    }
    for (int mask = 1; mask < size; mask++) {
        int low = mask & -mask, others = mask ^ low, trips = n;
        for (int sub = others;; sub = (sub - 1) & others) {
            if (good[sub | low] && best[others ^ sub] + 1 < trips) trips = best[others ^ sub] + 1;
            if (sub == 0) break;
        }
        best[mask] = trips;
    }
    return best[size - 1];
}

int main(void) {
    static int w[14], x[100], y[100];
    int n, W, k;
    if (scanf("%d %d %d", &n, &W, &k) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < k; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%d\n", fewest_trips(n, W, w, k, x, y));
    return 0;
}
