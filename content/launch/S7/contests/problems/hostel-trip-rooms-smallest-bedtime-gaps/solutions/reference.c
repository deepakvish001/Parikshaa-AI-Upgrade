#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the sleeping time of the student at place i. Returns the smallest total, or -1. */
long long trip_rooms(int n, const long long* a) {
    long long far = 1LL << 60;
    long long* best = (long long*)malloc((n + 1) * sizeof(long long));
    best[0] = 0;
    best[1] = far;
    for (int i = 2; i <= n; i++) {
        long long x = a[i - 1], y = a[i - 2];
        best[i] = best[i - 2] + llabs(x - y);
        if (i >= 3) {
            long long z = a[i - 3];
            long long hi = x > y ? x : y, lo = x < y ? x : y;
            if (z > hi) hi = z;
            if (z < lo) lo = z;
            if (best[i - 3] + hi - lo < best[i]) best[i] = best[i - 3] + hi - lo;
        }
    }
    long long answer = best[n] < far ? best[n] : -1;
    free(best);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", trip_rooms(n, a));
    free(a);
    return 0;
}
