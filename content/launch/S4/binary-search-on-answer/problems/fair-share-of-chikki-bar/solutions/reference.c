#include <stdio.h>
#include <stdlib.h>

static int n;
static long long need;
static long long *s;

/* Greedy parts with sweetness at least x; stops early once it has need parts. */
static long long parts(long long x) {
    long long cnt = 0, cur = 0;
    for (int i = 0; i < n; i++) {
        cur += s[i];
        if (cur >= x) {
            cnt++;
            cur = 0;
            if (cnt == need) return cnt;
        }
    }
    return cnt;
}

int main(void) {
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    s = malloc(sizeof(long long) * (size_t)n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &s[i]);
        total += s[i];
    }
    need = k + 1;
    long long lo = 1, hi = total / need, ans = 1;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (parts(mid) >= need) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    printf("%lld\n", ans);
    free(s);
    return 0;
}
