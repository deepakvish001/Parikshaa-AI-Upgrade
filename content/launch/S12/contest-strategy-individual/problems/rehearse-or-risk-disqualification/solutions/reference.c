#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}

static int at_most(const int* a, int n, long long x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] <= x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

long long safe_score(int m, int k, int n, const int* bold, const int* sure) {
    int* up = (int*)malloc(n * sizeof(int));
    int* low = (int*)malloc(n * sizeof(int));
    long long* pre = (long long*)calloc(n + 1, sizeof(long long));
    long long* top = (long long*)calloc(n + 1, sizeof(long long));
    memcpy(up, bold, n * sizeof(int));
    memcpy(low, sure, n * sizeof(int));
    qsort(up, n, sizeof(int), by_value);
    qsort(low, n, sizeof(int), by_value);
    for (int i = 0; i < n; i++) {
        pre[i + 1] = pre[i] + up[i];
        top[i + 1] = top[i] + low[n - 1 - i];
    }
    long long best = 0;
    for (int j = -1; j < n; j++) {
        long long t = j < 0 ? 0 : up[j];
        int i = at_most(up, n, t);
        int c = n - at_most(low, n, t);
        if (c > m) c = m;
        long long value = pre[i] + t * (n - i) - k * t + top[c] - c * t;
        if (value > best) best = value;
    }
    free(up);
    free(low);
    free(pre);
    free(top);
    return best;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* bold = (int*)malloc(n * sizeof(int));
    int* sure = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &bold[i], &sure[i]);
    printf("%lld\n", safe_score(m, k, n, bold, sure));
    return 0;
}
