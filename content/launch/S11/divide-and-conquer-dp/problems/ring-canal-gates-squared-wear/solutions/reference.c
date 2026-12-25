#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int N, K, base_, firstAt, prvLen;
static long long answer_;
static long long pre[20005], prv[10005], cur[10005];
static int pk[10005];
static int picks[11][10005], from_[11];

static void layer(int lo, int hi, int a, int b) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, cut = a;
    long long best = -1;
    for (int j = a; j <= b && j < mid; j++) {
        long long value = prv[j - base_] + (pre[mid] - pre[j]) * (pre[mid] - pre[j]);
        if (best < 0 || value < best) { best = value; cut = j; }
    }
cur[mid - firstAt] = best;
    pk[mid - firstAt] = cut;
    layer(lo, mid - 1, a, cut);
    layer(mid + 1, hi, cut, b);
}

static void solve(int start, const int* low, const int* high, int* cuts) {
    prv[0] = 0;
    prvLen = 1;
    base_ = start;
    for (int gate = 1; gate <= K; gate++) {
        int first = start + gate, last = start + N - K + gate;
        if (low[gate] > first) first = low[gate];
        if (high[gate] < last) last = high[gate];
        if (gate == K) first = last = start + N;
        firstAt = first;
        layer(first, last, base_, base_ + prvLen - 1);
        prvLen = last - first + 1;
        memcpy(picks[gate], pk, prvLen * sizeof(int));
        memcpy(prv, cur, prvLen * sizeof(long long));
        from_[gate] = first;
        base_ = first;
    }
    if (prv[0] < answer_) answer_ = prv[0];
    int at = start + N;
    cuts[0] = start;
    cuts[K] = at;
    for (int gate = K; gate > 1; gate--) {
        at = picks[gate][at - from_[gate]];
        cuts[gate - 1] = at;
    }
}

static void between(int s, int t, const int* low, const int* high) {
    if (t - s < 2) return;
    int mid = (s + t) / 2, cuts[13];
    solve(mid, low, high, cuts);
    between(s, mid, low, cuts);
    between(mid, t, cuts, high);
}

/* c[0..n-1] is the water of each field around the ring. Returns the least total wear. */
long long least_wear(int n, int k, const int* c) {
    N = n;
    K = k;
    pre[0] = 0;
    for (int i = 0; i < 2 * n; i++) pre[i + 1] = pre[i] + c[i % n];
    answer_ = 4000000000000000000LL;
    int none[11], all[11], zero[11], other[11];
    for (int i = 0; i <= k; i++) { none[i] = 0; all[i] = 2 * n; }
    solve(0, none, all, zero);
    if (k > 1) {
        solve(zero[1], none, all, other);
        between(0, zero[1], zero, other);
    }
    return answer_;
}

int main(void) {
    int n, k;
    static int c[10005];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", least_wear(n, k, c));
    return 0;
}
