#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long best_[160005], add_[160005];

static void shift_(int node, long long x) {
    best_[node] += x;
    add_[node] += x;
}

static void change_(int node, int lo, int hi, int l, int r, long long x, int put) {
    if (l <= lo && hi <= r) {
        if (put) best_[node] = x;
        else shift_(node, x);
        return;
    }
    int mid = (lo + hi) / 2;
    if (add_[node]) {
        shift_(2 * node, add_[node]);
        shift_(2 * node + 1, add_[node]);
        add_[node] = 0;
    }
    if (l <= mid) change_(2 * node, lo, mid, l, r, x, put);
    if (r > mid) change_(2 * node + 1, mid + 1, hi, l, r, x, put);
    best_[node] = best_[2 * node] > best_[2 * node + 1] ? best_[2 * node] : best_[2 * node + 1];
}

static long long top_(int node, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) return best_[node];
    int mid = (lo + hi) / 2;
    long long res = -(1LL << 60);
    if (l <= mid) res = top_(2 * node, lo, mid, l, r);
    if (r > mid) {
        long long other = top_(2 * node + 1, mid + 1, hi, l, r);
        if (other > res) res = other;
    }
    return res + add_[node];
}

/* meter[0..n-1] are the slips in order. Returns the largest total. */
long long best_score(int n, int limit, long long fee, const int* meter) {
    static int last[40005], before[40005];
    static long long dp[40005];
    for (int i = 0; i < 4 * n; i++) best_[i] = -(1LL << 60);
    for (int i = 1; i <= n; i++) {
        int m = meter[i - 1], near = last[m], far = before[m];
        change_(1, 0, n - 1, i - 1, i - 1, dp[i - 1], 1);
        change_(1, 0, n - 1, near, i - 1, 1, 0);
        if (near) change_(1, 0, n - 1, far, near - 1, -1, 0);
        dp[i] = top_(1, 0, n - 1, i > limit ? i - limit : 0, i - 1) - fee;
        before[m] = near;
        last[m] = i;
    }
    return dp[n];
}

int main(void) {
    static int meter[40005];
    int n, limit;
    long long fee;
    if (scanf("%d %d %lld", &n, &limit, &fee) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &meter[i]);
    printf("%lld\n", best_score(n, limit, fee, meter));
    return 0;
}
