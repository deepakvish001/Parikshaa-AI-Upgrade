#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

static uint64_t reach[1000000 / 64 + 2];

int best_width(int g, int n, const int* a, const int* b) {
    int base = 0, top = 0;
    reach[0] = 1;
    for (int i = 0; i < n; i++) {
        base += a[i] < b[i] ? a[i] : b[i];
        int s = abs(a[i] - b[i]), q = s / 64, r = s % 64;
        top += s;
        for (int w = top / 64; w >= q; w--) {
            uint64_t v = reach[w - q] << r;
            if (r > 0 && w > q) v |= reach[w - q - 1] >> (64 - r);
            reach[w] |= v;
        }
    }
    int want = g - base;
    if (want <= 0) return base;
    for (int d = 0;; d++) {
        int low = want - d, high = want + d;
        if (low >= 0 && low <= top && (reach[low / 64] >> (low % 64) & 1)) return base + low;
        if (high <= top && (reach[high / 64] >> (high % 64) & 1)) return base + high;
    }
}

int main(void) {
    static int a[1000], b[1000];
    int n, g;
    if (scanf("%d %d", &n, &g) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", best_width(g, n, a, b));
    return 0;
}
