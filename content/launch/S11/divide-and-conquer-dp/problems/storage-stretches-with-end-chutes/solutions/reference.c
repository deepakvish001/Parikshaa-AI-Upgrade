#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long total_[4005], moment_[4005], dp_[4005], fresh_[4005];

static void solve(int side, int lo, int hi, int first, int last) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, pick = first;
    long long end = mid - 1, best = 1LL << 62;
    for (int p = first; p <= (end < last ? (int)end : last); p++) {
        long long grain = total_[mid] - total_[p], turn = moment_[mid] - moment_[p];
        long long value = dp_[p] + (side == 0 ? turn - p * grain : end * grain - turn);
        if (value < best) { best = value; pick = p; }
    }
    if (best < fresh_[mid]) fresh_[mid] = best;
    solve(side, lo, mid - 1, first, pick);
    solve(side, mid + 1, hi, pick, last);
}

/* w[0..n-1]. Return the smallest total cost with exactly k sections. */
long long least_moving(int n, int k, const long long* w) {
    for (int i = 0; i < n; i++) {
        total_[i + 1] = total_[i] + w[i];
        moment_[i + 1] = moment_[i] + w[i] * i;
    }
    for (int i = 0; i <= n; i++) dp_[i] = 1000000000000000000LL;
    dp_[0] = 0;
    for (int layer = 1; layer <= k; layer++) {
        for (int i = 0; i <= n; i++) fresh_[i] = 1000000000000000000LL;
        for (int side = 0; side < 2; side++) solve(side, layer, n, layer - 1, n - 1);
        for (int i = 0; i <= n; i++) dp_[i] = fresh_[i];
    }
    return dp_[n];
}

int main(void) {
    int n, k;
    static long long w[4005];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    printf("%lld\n", least_moving(n, k, w));
    return 0;
}
