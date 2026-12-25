#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is +w or -w. Returns the largest sum that the moves can reach. */
long long best_reading(int n, int k, int m, const long long* a) {
    int g = k, h = m;
    while (h) {
        int t = g % h;
        g = h;
        h = t;
    }
    long long total = 0, keep = 0, turn = 0;
    for (int r = 0; r < g; r++) {
        int negatives = 0;
        long long small = llabs(a[r]);
        for (int i = r; i < n; i += g) {
            long long w = llabs(a[i]);
            total += w;
            if (w < small) small = w;
            if (a[i] < 0) negatives++;
        }
        if (negatives % 2 == 1) keep += 2 * small;
        else turn += 2 * small;
    }
    return total - (keep < turn ? keep : turn);
}

int main(void) {
    int n, k, m;
    if (scanf("%d %d %d", &n, &k, &m) != 3) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", best_reading(n, k, m, a));
    free(a);
    return 0;
}
