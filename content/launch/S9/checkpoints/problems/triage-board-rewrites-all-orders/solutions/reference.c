#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 1000000007LL
static int by_value(const void* x, const void* y) {
    int p = *(const int*)x, q = *(const int*)y;
    return (p > q) - (p < q);
}

/* Returns the rewrites added over all n! orders, modulo 1000000007. s may be reordered. */
long long total_rewrites(int n, int* s) {
    qsort(s, n, sizeof(int), by_value);
    long long* inverse = (long long*)calloc(n + 2, sizeof(long long));
    inverse[1] = 1;
    for (int i = 2; i <= n; i++) inverse[i] = (M - (M / i) * inverse[M % i] % M) % M;
    long long factorial = 1;
    for (int i = 2; i <= n; i++) factorial = factorial * i % M;
    long long total = 0;
    int first = 0;
    for (int i = 0; i < n; i++) {
        if (i == 0 || s[i] != s[i - 1]) first = i;
        total = (total + factorial * inverse[n - first]) % M;
    }
    free(inverse);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* s = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    printf("%lld\n", total_rewrites(n, s));
    free(s);
    return 0;
}
