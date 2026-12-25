#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long size, rate;
} Pair;

static int by_ratio(const void* p, const void* q) {
    const Pair *x = (const Pair*)p, *y = (const Pair*)q;
    long long l = x->size * y->rate, r = y->size * x->rate;
    return (l > r) - (l < r);
}

static Pair* sorted_pairs(int n, const long long* size, const long long* rate) {
    Pair* list = (Pair*)malloc(n * sizeof(Pair));
    for (int i = 0; i < n; i++) {
        list[i].size = size[i];
        list[i].rate = rate[i];
    }
    qsort(list, n, sizeof(Pair), by_ratio);
    return list;
}

/* Jar i holds a[i] grams and has width t[i]; powder j has b[j] grams and fineness s[j]. */
long long least_minutes(int n, const long long* a, const long long* t, int m, const long long* b, const long long* s) {
    Pair* jars = sorted_pairs(n, a, t);
    Pair* powders = sorted_pairs(m, b, s);
    long long spare = 0, fine = 0;
    for (int i = 0; i < n; i++) spare += a[i];
    for (int j = 0; j < m; j++) {
        spare -= b[j];
        fine += s[j];
    }
    if (spare < 0) return -1;
    long long k = 1, held = 0, width = 0, done = 0;
    int j = 0;
    for (int i = n - 1; i >= 0; i--) {
        held += jars[i].size;
        width += jars[i].rate;
        long long need = held - spare;
        if (need <= 0) continue;
        while ((need - done) * powders[j].rate > fine * powders[j].size) {
            done += powders[j].size;
            fine -= powders[j].rate;
            j++;
        }
        long long part = fine * width;
        long long least = (need - done + part - 1) / part;
        if (least > k) k = least;
    }
    free(jars);
    free(powders);
    return k;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* t = (long long*)malloc(n * sizeof(long long));
    long long* b = (long long*)malloc(m * sizeof(long long));
    long long* s = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &a[i], &t[i]);
    for (int j = 0; j < m; j++) scanf("%lld %lld", &b[j], &s[j]);
    printf("%lld\n", least_minutes(n, a, t, m, b, s));
    return 0;
}
