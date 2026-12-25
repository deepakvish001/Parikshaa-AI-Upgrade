#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void fill_row(const long long* base, const long long* load, const long long* cart, long long room, long long* fresh, int lo, int hi, int first, int last) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, pick = first;
    long long best = 1LL << 62;
    for (int p = first; p <= (mid < last ? mid : last); p++) {
        long long over = load[mid] - load[p] - room;
        long long value = base[p] + (over > 0 ? over * over : 0);
        if (value < best) { best = value; pick = p; }
    }
    fresh[mid] = best + cart[mid];
    fill_row(base, load, cart, room, fresh, lo, mid - 1, first, pick);
    fill_row(base, load, cart, room, fresh, mid + 1, hi, pick, last);
}

/* farms x[0..n-1], w[0..n-1]; godowns g[0..m-1], c[0..m-1]. Return the smallest total cost. */
long long least_cost(int n, int m, const long long* x, const long long* w, const long long* g, const long long* c) {
    static long long load[3005], cart[3005], base[3005], dp[3005], fresh[3005];
    for (int i = 0; i < n; i++) load[i + 1] = load[i] + w[i];
    for (int i = 0; i <= n; i++) dp[i] = 1000000000000000000LL;
    dp[0] = 0;
    for (int k = 0; k < m; k++) {
        for (int i = 0; i < n; i++) cart[i + 1] = cart[i] + w[i] * llabs(x[i] - g[k]);
        for (int p = 0; p <= n; p++) base[p] = dp[p] - cart[p];
        fill_row(base, load, cart, c[k], fresh, 0, n, 0, n);
        for (int p = 0; p <= n; p++) dp[p] = fresh[p];
    }
    return dp[n];
}

int main(void) {
    int n, m;
    static long long x[3005], w[3005], g[25], c[25];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &w[i]);
    for (int i = 0; i < m; i++) scanf("%lld %lld", &g[i], &c[i]);
    printf("%lld\n", least_cost(n, m, x, w, g, c));
    return 0;
}
