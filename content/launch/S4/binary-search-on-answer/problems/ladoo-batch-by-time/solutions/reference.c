#include <stdio.h>
#include <stdlib.h>

/* Batches finished by minute T, stopping as soon as there are P. */
static long long batches_up_to(const long long *t, int n, long long T, long long P) {
    long long got = 0;
    for (int i = 0; i < n; i++) {
        got += T / t[i];
        if (got >= P) return got;
    }
    return got;
}

int main(void) {
    int n;
    long long P;
    if (scanf("%d %lld", &n, &P) != 2) return 0;
    long long *t = malloc(sizeof(long long) * (size_t)n);
    long long fastest = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &t[i]);
        if (i == 0 || t[i] < fastest) fastest = t[i];
    }
    /* "first true": the smallest T with batches_up_to(T) >= P */
    long long lo = 1, hi = fastest * P, ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (batches_up_to(t, n, mid, P) >= P) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    printf("%lld\n", ans);
    free(t);
    return 0;
}
