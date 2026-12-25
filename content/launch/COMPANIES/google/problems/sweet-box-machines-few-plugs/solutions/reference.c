#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int larger_first(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x < y) - (x > y);
}

/* machine i is (t[i], b[i], r[i]). Returns the smallest number of minutes. */
long long min_minutes(int n, int k, long long total, const long long* t, const long long* b, const long long* r) {
    long long* counts = (long long*)malloc(n * sizeof(long long));
    long long low = 0, high = total * t[0] + total / b[0] * r[0];
    while (low < high) {
        long long mid = (low + high) / 2;
        for (int i = 0; i < n; i++) {
            long long round = b[i] * t[i] + r[i];
            long long rest = mid % round / t[i];
            long long boxes = mid / round * b[i] + (rest < b[i] ? rest : b[i]);
            counts[i] = boxes < total ? boxes : total;
        }
        qsort(counts, n, sizeof(long long), larger_first);
        long long got = 0;
        for (int i = 0; i < k; i++) got += counts[i];
        if (got >= total) high = mid;
        else low = mid + 1;
    }
    free(counts);
    return low;
}

int main(void) {
    int n, k;
    long long total;
    if (scanf("%d %d %lld", &n, &k, &total) != 3) return 0;
    long long* t = (long long*)malloc(n * sizeof(long long));
    long long* b = (long long*)malloc(n * sizeof(long long));
    long long* r = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &t[i], &b[i], &r[i]);
    printf("%lld\n", min_minutes(n, k, total, t, b, r));
    free(t);
    free(b);
    free(r);
    return 0;
}
