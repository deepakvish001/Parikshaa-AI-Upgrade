#include <stdio.h>
#include <limits.h>

static long long a[100000], b[100000];
static int n;
static long long k;

static int can_pack(long long x) {
    long long need = 0;
    for (int i = 0; i < n; i++) {
        long long want = a[i] * x;
        if (want > b[i]) {
            need += want - b[i];
            if (need > k) return 0;
        }
    }
    return 1;
}

int main(void) {
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &b[i]);
    long long lo = LLONG_MAX, hi = LLONG_MAX;
    for (int i = 0; i < n; i++) {
        if (b[i] / a[i] < lo) lo = b[i] / a[i];
        if ((b[i] + k) / a[i] < hi) hi = (b[i] + k) / a[i];
    }
    long long ans = lo;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (can_pack(mid)) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    printf("%lld\n", ans);
    return 0;
}
