#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BIG (1LL << 17)

static long long totalv[50005], growv[50005];

void solve_fee(int n, const int* p, const int* a, long long fee, long long* value, long long* runs) {
    long long cost = fee * BIG + 1;
    for (int v = 0; v <= n; v++) {
        totalv[v] = 0;
        growv[v] = -cost;
    }
    for (int v = n; v >= 1; v--) {
        long long below = totalv[v];
        long long start = a[v] * BIG + below + growv[v];
        long long best = start > below ? start : below;
        int up = p[v];
        totalv[up] += best;
        if (start - best > growv[up]) growv[up] = start - best;
    }
    long long score = totalv[0];
    *runs = ((-score) % BIG + BIG) % BIG;
    *value = (score + *runs) / BIG;
}

/* p and a are indexed from 1; p[i] is for i = 2..n. Returns the best profit. */
long long best_rounds(int n, int k, const int* p, const int* a) {
    long long low = -100000000, high = 100000000, value, runs;
    while (low < high) {
        long long mid = low + (high - low) / 2;
        solve_fee(n, p, a, mid, &value, &runs);
        if (runs <= k) high = mid;
        else low = mid + 1;
    }
    solve_fee(n, p, a, low, &value, &runs);
    return value + low * k;
}

int main(void) {
    int n, k;
    static int a[50005], p[50005];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    printf("%lld\n", best_rounds(n, k, p, a));
    return 0;
}
