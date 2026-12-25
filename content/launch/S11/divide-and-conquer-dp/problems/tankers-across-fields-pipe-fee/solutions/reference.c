#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long old_[4005], now_[4005], gain[4005];
static int sz;

static void solve(int lo, int hi, int a, int b) {
    if (lo > hi) return;
    int x = (lo + hi) / 2, pick = a;
    long long top = -(1LL << 62);
    int from = a > x - sz ? a : x - sz;
    for (int y = from; y <= b && y < x; y++) {
        long long value = old_[y] + gain[x - y];
        if (value > top) { top = value; pick = y; }
    }
    if (top > now_[x]) now_[x] = top;
    solve(lo, x - 1, a, pick);
    solve(x + 1, hi, pick, b);
}

/* Field i costs fee[i] once; its blocks are loads[j], rate[j] for j in start[i] .. start[i+1]-1. */
long long best_earning(int m, int W, const long long* fee, const int* start, const int* loads, const int* rate) {
    for (int x = 0; x <= W; x++) old_[x] = 0;
    for (int i = 0; i < m; i++) {
        sz = 0;
        gain[0] = -fee[i];
        for (int j = start[i]; j < start[i + 1]; j++)
            for (int c = 0; c < loads[j]; c++) { sz++; gain[sz] = gain[sz - 1] + rate[j]; }
        for (int x = 0; x <= W; x++) now_[x] = old_[x];
        solve(1, W, 0, W - 1);
        for (int x = 0; x <= W; x++) old_[x] = now_[x];
    }
    return old_[W];
}

int main(void) {
    int m, W;
    static long long fee[64];
    static int start[64], loads[10005], rate[10005];
    if (scanf("%d %d", &m, &W) != 2) return 0;
    for (int i = 0; i < m; i++) {
        int s;
        scanf("%lld %d", &fee[i], &s);
        start[i + 1] = start[i] + s;
        for (int j = start[i]; j < start[i + 1]; j++) scanf("%d %d", &loads[j], &rate[j]);
    }
    printf("%lld\n", best_earning(m, W, fee, start, loads, rate));
    return 0;
}
