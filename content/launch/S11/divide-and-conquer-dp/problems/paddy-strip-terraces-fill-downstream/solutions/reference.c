#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long reach_[4005], ground_[4005], dp_[4005], fresh_[4005];
static const long long* h_;
static int table_[13][4005];

static long long soil(int p, int end) {
    int level = 31 - __builtin_clz(end - p);
    int a = table_[level][p], b = table_[level][end - (1 << level)];
    int top = h_[a] >= h_[b] ? a : b;
    return reach_[p] - reach_[top] + h_[top] * (end - top) - (ground_[end] - ground_[p]);
}

static void solve(int lo, int hi, int first, int last) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, pick = first;
    long long best = 1LL << 62;
    for (int p = first; p <= (mid - 1 < last ? mid - 1 : last); p++) {
        long long value = dp_[p] + soil(p, mid);
        if (value < best) { best = value; pick = p; }
    }
    fresh_[mid] = best;
    solve(lo, mid - 1, first, pick);
    solve(mid + 1, hi, pick, last);
}

/* h[0..n-1]. Return the smallest total soil with exactly k sections. */
long long least_soil(int n, int k, const long long* h) {
    static int stack[4005];
    int size = 0;
    h_ = h;
    reach_[n] = 0;
    for (int i = n - 1; i >= 0; i--) {
        while (size > 0 && h[stack[size - 1]] < h[i]) size--;
        int nxt = size == 0 ? n : stack[size - 1];
        reach_[i] = h[i] * (nxt - i) + reach_[nxt];
        stack[size++] = i;
    }
    for (int i = 0; i < n; i++) ground_[i + 1] = ground_[i] + h[i];
    for (int i = 0; i < n; i++) table_[0][i] = i;
    for (int level = 1, width = 1; 2 * width <= n; level++, width *= 2) {
        for (int i = 0; i + 2 * width <= n; i++) {
            int a = table_[level - 1][i], b = table_[level - 1][i + width];
            table_[level][i] = h[a] >= h[b] ? a : b;
        }
    }
    for (int i = 0; i <= n; i++) dp_[i] = 1000000000000000000LL;
    dp_[0] = 0;
    for (int layer = 1; layer <= k; layer++) {
        for (int i = 0; i <= n; i++) fresh_[i] = 1000000000000000000LL;
        solve(layer, n, layer - 1, n - 1);
        for (int i = 0; i <= n; i++) dp_[i] = fresh_[i];
    }
    return dp_[n];
}

int main(void) {
    int n, k;
    static long long h[4005];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    printf("%lld\n", least_soil(n, k, h));
    return 0;
}
