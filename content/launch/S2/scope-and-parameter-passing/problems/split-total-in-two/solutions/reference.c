#include <stdio.h>

static long long a[50000];

long long abs_value(long long x) { return x < 0 ? -x : x; }

/* Two answers through pointers: the best k and its difference. */
void best_split(const long long *a, int n, int *best_k, long long *best_diff) {
    long long total = 0;
    for (int i = 0; i < n; i++) total += a[i];
    long long left = 0;
    *best_k = 1;
    *best_diff = 0;
    for (int k = 1; k < n; k++) {
        left += a[k - 1];
        long long gap = abs_value(left - (total - left));
        if (k == 1 || gap < *best_diff) {
            *best_k = k;
            *best_diff = gap;
        }
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    int best_k = 0;
    long long best_diff = 0;
    best_split(a, n, &best_k, &best_diff);
    printf("%d %lld\n", best_k, best_diff);
    return 0;
}
