#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* p, const void* q) {
    long long x = *(const long long*)p, y = *(const long long*)q;
    return (x > y) - (x < y);
}

static long long value_of(const long long* c, int i, long long t, long long m) {
    long long v = i % 2 == 0 ? c[i] - t : c[i] + t;
    return (v % m + m) % m;
}

/* Returns the n counts of turns (fewest in total) in a malloc'd array, or NULL if impossible. */
long long* screw_turns(int n, long long m, const long long* a) {
    long long* c = (long long*)malloc(n * sizeof(long long));
    c[0] = (m - a[0]) % m;
    for (int i = 1; i < n; i++) c[i] = ((-a[i] - c[i - 1]) % m + m) % m;
    long long t = 0;
    if (n % 2 == 0) {
        if (c[n - 1] != 0) {
            free(c);
            return NULL;
        }
        long long* up = (long long*)malloc(n * sizeof(long long));
        long long* down = (long long*)malloc(n * sizeof(long long));
        int ups = 0, downs = 0;
        for (int i = 0; i < n; i += 2) up[ups++] = c[i];
        for (int i = 1; i < n; i += 2)
            if (c[i]) down[downs++] = m - c[i];
        qsort(up, ups, sizeof(long long), by_value);
        qsort(down, downs, sizeof(long long), by_value);
        int best = 0, p = 0;
        for (int j = 0; j < downs; j++) {
            while (p < ups && up[p] < down[j]) p++;
            if (p - j - 1 < best) {
                best = p - j - 1;
                t = down[j];
            }
        }
        free(up);
        free(down);
    } else {
        long long best_sum = -1;
        for (int k = 0; k < 2; k++) {
            long long v = c[n - 1] + k * m;
            if (v % 2) continue;
            long long sum = 0;
            for (int i = 0; i < n; i++) sum += value_of(c, i, v / 2, m);
            if (best_sum < 0 || sum < best_sum) {
                best_sum = sum;
                t = v / 2;
            }
        }
        if (best_sum < 0) {
            free(c);
            return NULL;
        }
    }
    long long* x = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) x[i] = value_of(c, i, t, m);
    free(c);
    return x;
}

int main(void) {
    int cases;
    if (scanf("%d", &cases) != 1) return 0;
    while (cases--) {
        int n;
        long long m;
        if (scanf("%d %lld", &n, &m) != 2) return 0;
        long long* a = (long long*)malloc(n * sizeof(long long));
        for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
        long long* x = screw_turns(n, m, a);
        if (x == NULL) {
            puts("-1");
        } else {
            for (int i = 0; i < n; i++) printf("%s%lld", i ? " " : "", x[i]);
            putchar('\n');
            free(x);
        }
        free(a);
    }
    return 0;
}
