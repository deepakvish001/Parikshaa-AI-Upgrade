#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int enough(long long t, int n, const long long* x, const long long* w) {
    long long left = 0, here = x[0];
    for (int j = 0; j < n; j++) {
        long long room = w[j] * t - left;
        if (room < 0) return 0;
        long long used = room < here ? room : here;
        left = here - used;
        here = 0;
        if (j + 1 < n) here = room - used < x[j + 1] ? x[j + 1] - (room - used) : 0;
    }
    return left == 0;
}

long long least_minutes(int n, const long long* x, const long long* w) {
    long long lo = 0, hi = 0;
    for (int i = 0; i < n; i++) hi += x[i];
    if (!enough(hi, n, x, w)) return -1;
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (enough(mid, n, x, w)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

static long long xs[50005], ws[50005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &xs[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &ws[i]);
    printf("%lld\n", least_minutes(n, xs, ws));
    return 0;
}
