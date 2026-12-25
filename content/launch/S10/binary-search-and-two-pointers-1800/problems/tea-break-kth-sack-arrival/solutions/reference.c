#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long arrived(long long t, long long a, long long s, long long r) {
    long long cycle = s * a + r;
    long long part = t % cycle / a;
    return t / cycle * s + (part < s ? part : s);
}
/* a, s, r hold n numbers. Writes the minute and the porter (counted from 1). */
void kth_sack(int n, long long k, const int* a, const int* s, const int* r, long long* minute, int* porter) {
    long long lo = 1, hi = -1;
    for (int i = 0; i < n; i++) {
        long long alone = k * a[i] + (k - 1) / s[i] * r[i];
        if (hi < 0 || alone < hi) hi = alone;
    }
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        long long total = 0;
        for (int i = 0; i < n && total < k; i++) total += arrived(mid, a[i], s[i], r[i]);
        if (total >= k) hi = mid;
        else lo = mid + 1;
    }
    long long need = k;
    for (int i = 0; i < n; i++) need -= arrived(lo - 1, a[i], s[i], r[i]);
    *minute = lo;
    *porter = 0;
    for (int i = 0; i < n; i++) {
        if (arrived(lo, a[i], s[i], r[i]) > arrived(lo - 1, a[i], s[i], r[i])) {
            need--;
            if (need == 0) {
                *porter = i + 1;
                return;
            }
        }
    }
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* s = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &a[i], &s[i], &r[i]);
    long long minute;
    int porter;
    kth_sack(n, k, a, s, r, &minute, &porter);
    printf("%lld %d\n", minute, porter);
    return 0;
}
