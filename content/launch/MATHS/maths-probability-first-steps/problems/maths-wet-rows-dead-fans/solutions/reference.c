#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long gcd_of(long long x, long long y) {
    return y == 0 ? x : gcd_of(y, x % y);
}

/* Writes p and q: the probability that a random bench is good. */
void good_bench(int R, int C, const int* wet, int m, const int* dead, int k, long long* p, long long* q) {
    char* bad_row = (char*)calloc(R + 1, 1);
    char* bad_column = (char*)calloc(C + 1, 1);
    int a = 0, b = 0;
    for (int i = 0; i < m; i++) {
        if (!bad_row[wet[i]]) a++;
        bad_row[wet[i]] = 1;
    }
    for (int i = 0; i < k; i++) {
        if (!bad_column[dead[i]]) b++;
        bad_column[dead[i]] = 1;
    }
    long long good = (long long)(R - a) * (C - b);
    long long total = (long long)R * C;
    long long g = gcd_of(good, total);
    *p = good / g;
    *q = total / g;
    free(bad_row);
    free(bad_column);
}

int main(void) {
    int R, C, m, k;
    if (scanf("%d %d %d %d", &R, &C, &m, &k) != 4) return 0;
    int* wet = (int*)malloc((m + 1) * sizeof(int));
    int* dead = (int*)malloc((k + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &wet[i]);
    for (int i = 0; i < k; i++) scanf("%d", &dead[i]);
    long long p, q;
    good_bench(R, C, wet, m, dead, k, &p, &q);
    printf("%lld %lld\n", p, q);
    free(wet);
    free(dead);
    return 0;
}
