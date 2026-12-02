#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    long long *Ls = malloc(sizeof(long long) * t), *Rs = malloc(sizeof(long long) * t);
    long long maxR = 1;
    for (int i = 0; i < t; i++) {
        scanf("%lld %lld", &Ls[i], &Rs[i]);
        if (Rs[i] > maxR) maxR = Rs[i];
    }
    /* Base primes up to the exact integer square root of max R. */
    long long top = (long long)sqrtl((long double)maxR);
    while (top * top > maxR) top--;
    while ((top + 1) * (top + 1) <= maxR) top++;
    char *base = malloc(top + 1);
    memset(base, 1, top + 1);
    long long *primes = malloc(sizeof(long long) * (top + 1));
    int np = 0;
    for (long long p = 2; p <= top; p++) {
        if (!base[p]) continue;
        primes[np++] = p;
        for (long long m = p * p; m <= top; m += p) base[m] = 0;
    }
    char *seg = malloc(1000001);
    for (int i = 0; i < t; i++) {
        long long L = Ls[i], R = Rs[i];
        long long size = R - L + 1;
        memset(seg, 1, size);
        for (int j = 0; j < np; j++) {
            long long p = primes[j];
            if (p * p > R) break;
            long long first = (L + p - 1) / p * p;
            long long start = p * p > first ? p * p : first;
            for (long long m = start; m <= R; m += p) seg[m - L] = 0;
        }
        if (L == 1) seg[0] = 0;
        long long cnt = 0;
        for (long long k = 0; k < size; k++) cnt += seg[k];
        printf("%lld\n", cnt);
    }
    free(Ls); free(Rs); free(base); free(primes); free(seg);
    return 0;
}
