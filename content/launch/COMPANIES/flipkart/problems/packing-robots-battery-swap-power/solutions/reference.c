#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Robot i: a[i] minutes a parcel, rests r[i] after every k[i] parcels. Return the smallest minutes. */
static int big_first(const void* x, const void* y) {
    long long p = *(const long long*)x, q = *(const long long*)y;
    return (q > p) - (q < p);
}
long long fastest_finish(int n, int s, long long m, const long long* a, const long long* k, const long long* r) {
    long long low = 1, high = m * a[0] + (m - 1) / k[0] * r[0];
    long long* made = malloc(n * sizeof *made);
    while (low < high) {
        long long mid = low + (high - low) / 2;
        for (int i = 0; i < n; i++) {
            long long block = k[i] * a[i] + r[i];
            long long part = mid % block / a[i];
            long long count = mid / block * k[i] + (part < k[i] ? part : k[i]);
            made[i] = count < m ? count : m;
        }
        qsort(made, n, sizeof *made, big_first);
        long long total = 0;
        for (int i = 0; i < s; i++) total += made[i];
        if (total >= m) high = mid;
        else low = mid + 1;
    }
    free(made);
    return low;
}

int main(void) {
    int n, s;
    long long m;
    if (scanf("%d %d %lld", &n, &s, &m) != 3) return 0;
    long long* a = malloc(n * sizeof *a);
    long long* k = malloc(n * sizeof *k);
    long long* r = malloc(n * sizeof *r);
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &a[i], &k[i], &r[i]);
    printf("%lld\n", fastest_finish(n, s, m, a, k, r));
    free(a);
    free(k);
    free(r);
    return 0;
}
