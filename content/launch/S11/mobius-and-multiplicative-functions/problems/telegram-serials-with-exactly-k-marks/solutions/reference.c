#include <stdio.h>
#include <stdlib.h>
#include <math.h>

long long count_marked(long long n, int K) {
    int r = (int)sqrtl((long double)n);
    char* omega = (char*)calloc(r + 1, 1);
    char* used = (char*)calloc(r + 1, 1);
    for (int p = 2; p <= r; p++) {
        if (omega[p]) continue;
        for (int m = p; m <= r; m += p) omega[m]++;
        for (long long m = (long long)p * p; m <= r; m += (long long)p * p) used[m] = 1;
    }
    long long sums[21] = {0};
    for (int m = 1; m <= r; m++)
        if (!used[m]) sums[(int)omega[m]] += n / ((long long)m * m);
    long long total = 0;
    for (int w = K; w <= 20; w++) {
        long long c = 1;
        for (int i = 1; i <= K; i++) c = c * (w - K + i) / i;
        total += ((w - K) % 2 ? -c : c) * sums[w];
    }
    free(omega);
    free(used);
    return total;
}

int main(void) {
    long long n;
    int K;
    if (scanf("%lld %d", &n, &K) != 2) return 0;
    printf("%lld\n", count_marked(n, K));
    return 0;
}
