#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a has n values around a ring. Returns the smallest number of minutes. */
long long min_minutes(int n, int k, const long long* a) {
    if (n == 1) return a[0];
    long long busy = k < n / 2 ? k : n / 2;
    long long best = 0, total = 0;
    for (int i = 0; i < n; i++) {
        long long pair_sum = a[i] + a[(i + 1) % n];
        if (pair_sum > best) best = pair_sum;
        total += a[i];
    }
    long long share = (total + busy - 1) / busy;
    return share > best ? share : best;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", min_minutes(n, k, a));
    free(a);
    return 0;
}
