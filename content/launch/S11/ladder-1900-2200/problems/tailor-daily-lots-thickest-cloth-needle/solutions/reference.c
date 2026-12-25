#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long low_[1 << 18], add_[1 << 18];
static long long smaller(long long a, long long b) { return a < b ? a : b; }
static void change(int x, int l, int r, int lo, int hi, long long v) {
    if (hi < l || r < lo) return;
    if (lo <= l && r <= hi) {
        low_[x] += v;
        add_[x] += v;
        return;
    }
    int m = (l + r) / 2;
    change(2 * x, l, m, lo, hi, v);
    change(2 * x + 1, m + 1, r, lo, hi, v);
    low_[x] = smaller(low_[2 * x], low_[2 * x + 1]) + add_[x];
}
static void put(int x, int l, int r, int at, long long v) {
    if (l == r) {
        low_[x] = v;
        return;
    }
    int m = (l + r) / 2;
    if (at <= m) put(2 * x, l, m, at, v - add_[x]);
    else put(2 * x + 1, m + 1, r, at, v - add_[x]);
    low_[x] = smaller(low_[2 * x], low_[2 * x + 1]) + add_[x];
}
static long long ask(int x, int l, int r, int lo, int hi) {
    if (hi < l || r < lo) return 2000000000000000000LL;
    if (lo <= l && r <= hi) return low_[x];
    int m = (l + r) / 2;
    return smaller(ask(2 * x, l, m, lo, hi), ask(2 * x + 1, m + 1, r, lo, hi)) + add_[x];
}
long long min_charge(int n, int L, int R, const int* a) {
    long long huge = 1000000000000000000LL;
    for (int i = 0; i < (1 << 18); i++) {
        low_[i] = huge;
        add_[i] = 0;
    }
    long long* dp = (long long*)malloc((n + 1) * sizeof(long long));
    int* st = (int*)malloc((n + 1) * sizeof(int));
    int top = 0;
    for (int i = 0; i <= n; i++) dp[i] = huge;
    dp[0] = 0;
    for (int i = 1; i <= n; i++) {
        int v = a[i - 1];
        while (top > 0 && a[st[top - 1] - 1] <= v) {
            int k = st[--top];
            change(1, 0, n, top == 0 ? 0 : st[top - 1], k - 1, v - a[k - 1]);
        }
        st[top++] = i;
        int j = i - L;
        if (j >= 0 && dp[j] < huge) {
            int lo = 0, hi = top - 1;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (st[mid] > j) hi = mid;
                else lo = mid + 1;
            }
            put(1, 0, n, j, dp[j] + a[st[lo] - 1]);
        }
        if (i >= L) {
            int from = i - R > 0 ? i - R : 0;
            long long value = ask(1, 0, n, from, i - L);
            if (value < huge / 2) dp[i] = value;
        }
    }
    long long answer = dp[n] < huge ? dp[n] : -1;
    free(dp);
    free(st);
    return answer;
}

int main(void) {
    int n, L, R;
    if (scanf("%d %d %d", &n, &L, &R) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", min_charge(n, L, R, a));
    free(a);
    return 0;
}
