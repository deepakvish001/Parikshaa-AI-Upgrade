#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long low[100005], high[100005];
static int widths[100005];

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

long long best_earning(int n, long long U, long long D, const int* h, const long long* w) {
    for (int i = 0; i < n; i++) widths[i] = h[i];
    qsort(widths, n, sizeof(int), by_value);
    int m = 0;
    for (int i = 0; i < n; i++) if (m == 0 || widths[m - 1] != widths[i]) widths[m++] = widths[i];
    for (int i = 1; i <= m; i++) low[i] = high[i] = -(1LL << 60);
    long long answer = 0;
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = m - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (widths[mid] < h[i]) lo = mid + 1;
            else hi = mid;
        }
        int p = lo + 1;
        long long narrower = -(1LL << 60), wider = -(1LL << 60);
        for (int k = p; k > 0; k -= k & -k) if (low[k] > narrower) narrower = low[k];
        for (int k = m + 1 - p; k > 0; k -= k & -k) if (high[k] > wider) wider = high[k];
        narrower -= U * h[i];
        wider += D * h[i];
        long long extra = narrower > wider ? narrower : wider;
        long long best = w[i] + (extra > 0 ? extra : 0);
        if (best > answer) answer = best;
        for (int k = p; k <= m; k += k & -k) if (low[k] < best + U * h[i]) low[k] = best + U * h[i];
        for (int k = m + 1 - p; k <= m; k += k & -k) if (high[k] < best - D * h[i]) high[k] = best - D * h[i];
    }
    return answer;
}

int main(void) {
    static int h[100005];
    static long long w[100005];
    int n;
    long long U, D;
    if (scanf("%d %lld %lld", &n, &U, &D) != 3) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &h[i]) != 1) return 0;
    for (int i = 0; i < n; i++) if (scanf("%lld", &w[i]) != 1) return 0;
    printf("%lld\n", best_earning(n, U, D, h, w));
    return 0;
}
