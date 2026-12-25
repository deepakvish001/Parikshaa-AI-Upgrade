#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_key(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

/* p[i], t[i], s[i]: patrol, tent and school of scout i. Returns the number of pairs. */
long long watch_pairs(int n, const int* p, const int* t, const int* s) {
    long long total = 0;
    long long* key = (long long*)malloc(n * sizeof(long long));
    for (int mask = 0; mask < 8; mask++) {
        for (int i = 0; i < n; i++) {
            long long a = (mask & 1) ? p[i] : 0;
            long long b = (mask & 2) ? t[i] : 0;
            long long c = (mask & 4) ? s[i] : 0;
            key[i] = (a << 40) | (b << 20) | c;
        }
        qsort(key, n, sizeof(long long), by_key);
        long long same = 0, run = 0;
        for (int i = 0; i < n; i++) {
            run = (i > 0 && key[i] == key[i - 1]) ? run + 1 : 0;
            same += run;
        }
        int odd = (mask ^ (mask >> 1) ^ (mask >> 2)) & 1;
        total += odd ? -same : same;
    }
    free(key);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    int* t = (int*)malloc(n * sizeof(int));
    int* s = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &p[i], &t[i], &s[i]);
    printf("%lld\n", watch_pairs(n, p, t, s));
    free(p);
    free(t);
    free(s);
    return 0;
}
