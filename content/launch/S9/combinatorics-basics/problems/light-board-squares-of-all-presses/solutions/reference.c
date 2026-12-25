#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long power_mod(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % 1000000007)
        if (e & 1) r = r * b % 1000000007;
    return r;
}

long long sum_squares(int n, const int* x) {
    const long long M = 1000000007;
    int used = 0;
    int always[30], without[30];
    for (int b = 0; b < 30; b++) {
        always[b] = (1 << 30) - 1;
        without[b] = 0;
    }
    for (int i = 0; i < n; i++) {
        int v = x[i];
        used |= v;
        for (int b = 0; b < 30; b++) {
            if (v >> b & 1) always[b] &= v;
            else without[b] |= v;
        }
    }
    long long half = power_mod(2, n - 1), quarter = n >= 2 ? power_mod(2, n - 2) : 0, total = 0;
    for (int b = 0; b < 30; b++)
        for (int c = 0; c < 30; c++) {
            if (!(used >> b & 1) || !(used >> c & 1)) continue;
            int twins = (always[b] >> c & 1) && !(without[b] >> c & 1);
            long long sets = twins ? half : quarter;
            total = (total + (1LL << (b + c)) % M * sets) % M;
        }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &x[i]);
    printf("%lld\n", sum_squares(n, x));
    free(x);
    return 0;
}
