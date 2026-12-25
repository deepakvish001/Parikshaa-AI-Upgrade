#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* h[i] is the bundles of row i (0-based). trips[j] is {l, r, v} with 1-based l, r. Return k or -1. */
int fewest_trips(int n, const long long* h, int q, int (*trips)[3]) {
    long long* diff = (long long*)calloc(n + 1, sizeof(long long));
    long long cur = 0;
    int k = 0;
    for (int i = 0; i < n; i++) {
        cur += diff[i];
        while (cur < h[i]) {
            if (k == q) {
                free(diff);
                return -1;
            }
            int l = trips[k][0], r = trips[k][1], v = trips[k][2];
            k++;
            if (r > i) {
                diff[l - 1 > i ? l - 1 : i] += v;
                diff[r] -= v;
                if (l - 1 <= i) cur += v;
            }
        }
    }
    free(diff);
    return k;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* h = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    int (*trips)[3] = malloc(q * sizeof *trips);
    for (int j = 0; j < q; j++) scanf("%d %d %d", &trips[j][0], &trips[j][1], &trips[j][2]);
    printf("%d\n", fewest_trips(n, h, q, trips));
    free(h);
    free(trips);
    return 0;
}
