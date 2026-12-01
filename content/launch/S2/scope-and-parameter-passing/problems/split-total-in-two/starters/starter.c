#include <stdio.h>

static long long a[50000];

/* Write the best k (1 <= k < n) into *best_k and its difference
   |sum(a[0..k-1]) - sum(a[k..n-1])| into *best_diff. On a tie, keep the smallest k. */
void best_split(const long long *a, int n, int *best_k, long long *best_diff) {
    /* TODO: your code here */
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
