#include <stdio.h>
#include <stdlib.h>

/* How many pieces of length x the coils give, stopping as soon as there are k. */
static long long pieces_up_to(const long long *L, int n, long long x, long long k) {
    long long cnt = 0;
    for (int i = 0; i < n; i++) {
        cnt += L[i] / x;
        if (cnt >= k) return cnt;
    }
    return cnt;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *L = malloc(sizeof(long long) * (size_t)n);
    long long longest = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &L[i]);
        if (L[i] > longest) longest = L[i];
    }
    /* "last true": the largest x with pieces_up_to(x) >= k */
    long long lo = 1, hi = longest, ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (pieces_up_to(L, n, mid, k) >= k) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    printf("%lld\n", ans);
    free(L);
    return 0;
}
