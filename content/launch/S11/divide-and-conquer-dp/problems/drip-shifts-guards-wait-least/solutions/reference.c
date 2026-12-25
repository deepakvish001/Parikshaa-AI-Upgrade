#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long p[15005], prv[15005], cur[15005];

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

static void solve(int lo, int hi, int a, int b) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, cut = a;
    long long best = -1;
    for (int j = a; j <= b && j < mid; j++) {
        long long value = prv[j] + (p[mid] - p[j]) * (mid - j);
        if (best < 0 || value < best) { best = value; cut = j; }
    }
    cur[mid] = best;
    solve(lo, mid - 1, a, cut);
    solve(mid + 1, hi, cut, b);
}

/* t[0..n-1] are the minutes. Returns the smallest total guard-minutes. */
long long least_guard(int n, int k, int* t) {
    qsort(t, n, sizeof(int), by_value);
    p[0] = 0;
    for (int i = 0; i < n; i++) p[i + 1] = p[i] + t[i];
    for (int i = 0; i <= n; i++) prv[i] = p[i] * i;
    for (int layer = 2; layer <= k; layer++) {
        solve(layer, n, layer - 1, n - 1);
        for (int i = layer; i <= n; i++) prv[i] = cur[i];
    }
    return prv[n];
}

int main(void) {
    int n, k;
    static int t[15005];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    printf("%lld\n", least_guard(n, k, t));
    return 0;
}
