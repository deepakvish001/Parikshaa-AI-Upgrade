#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int n;
static long long h;
static long long *d;

/* Hundredths of an hour from the start to the last station at speed s; stops early once it passes h. */
static long long trip(long long s) {
    long long hours = 0;
    for (int i = 0; i + 1 < n; i++) {
        hours += (d[i] + s - 1) / s;
        if (100 * hours > h) return h + 1;
    }
    return 100 * hours + (100 * d[n - 1] + s - 1) / s;
}

int main(void) {
    char hs[64];
    if (scanf("%d %63s", &n, hs) != 2) return 0;
    char *dot = strchr(hs, '.');
    *dot = '\0';
    h = atoll(hs) * 100 + atoll(dot + 1);
    d = malloc(sizeof(long long) * (size_t)n);
    long long mx = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &d[i]);
        if (d[i] > mx) mx = d[i];
    }
    long long lo = 1, hi = 100 * mx, ans = -1;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (trip(mid) <= h) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    printf("%lld\n", ans);
    free(d);
    return 0;
}
