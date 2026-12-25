#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up(int a, int b) { return b > a ? b - a : 0; }

/* h[0..n-1] are the heights of the markers. Returns the smallest total climb. */
long long min_climb(int n, const int* h) {
    long long total = 0, best = 0;
    for (int i = 0; i + 1 < n; i++) total += up(h[i], h[i + 1]);
    for (int i = 0; i < n; i++) {
        long long before = 0, after = 0;
        if (i > 0) before += up(h[i - 1], h[i]);
        if (i < n - 1) before += up(h[i], h[i + 1]);
        if (i > 0 && i < n - 1) after = up(h[i - 1], h[i + 1]);
        if (before - after > best) best = before - after;
    }
    return total - best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%lld\n", min_climb(n, h));
    free(h);
    return 0;
}
